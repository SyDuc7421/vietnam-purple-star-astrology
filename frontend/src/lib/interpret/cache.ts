// Cache luận giải (SPEC §7.6, §9). Có DATABASE_URL → Postgres; không có → bộ nhớ (dev).
import { createHash } from "node:crypto";
import postgres from "postgres";
import { PROMPT_VERSION } from "./prompt";
import type { InterpretContext, SectionOutput, UserContext } from "./types";

export function cacheKey(ctx: InterpretContext, model: string, user: UserContext) {
  const parts = [ctx.chart_hash, ctx.section, ctx.versions.rules, ctx.versions.kb, PROMPT_VERSION, model, JSON.stringify(user)];
  return createHash("sha256").update(parts.join("\n")).digest("hex");
}

type Store = {
  get(key: string): Promise<SectionOutput | null>;
  set(key: string, section: string, payload: SectionOutput, versions: object): Promise<void>;
};

function memoryStore(limit = 500): Store {
  const map = new Map<string, SectionOutput>();
  return {
    async get(key) {
      return map.get(key) ?? null;
    },
    async set(key, _section, payload) {
      if (map.size >= limit) map.delete(map.keys().next().value!);
      map.set(key, payload);
    },
  };
}

function postgresStore(url: string): Store {
  const sql = postgres(url, { max: 5, onnotice: () => {} });
  // Một bảng duy nhất ở MVP (SPEC §9); tạo khi dùng lần đầu, không cần migration riêng
  const ready = sql`
    create table if not exists interpretation_cache (
      key text primary key,
      section text not null,
      payload jsonb not null,
      versions jsonb not null,
      created_at timestamptz not null default now(),
      hit_count integer not null default 0
    )`.then(() => undefined);
  return {
    async get(key) {
      await ready;
      const rows = await sql<{ payload: SectionOutput }[]>`
        update interpretation_cache set hit_count = hit_count + 1 where key = ${key} returning payload`;
      return rows[0]?.payload ?? null;
    },
    async set(key, section, payload, versions) {
      await ready;
      await sql`
        insert into interpretation_cache (key, section, payload, versions)
        values (${key}, ${section}, ${sql.json(payload)}, ${sql.json(versions as never)})
        on conflict (key) do nothing`;
    },
  };
}

let store: Store | null = null;
export function cacheStore(): Store {
  store ??= process.env.DATABASE_URL ? postgresStore(process.env.DATABASE_URL) : memoryStore();
  return store;
}

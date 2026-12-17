// Luận giải một section (SPEC §7): cache → LLM → validator (thử lại tối đa 2 lần) → fallback.
import { cacheKey, cacheStore } from "./cache";
import { fallbackOutput } from "./fallback";
import { complete, llmConfig, type Message } from "./llm";
import { buildUserPrompt, OUTPUT_SCHEMA, retryPrompt, SYSTEM_PROMPT } from "./prompt";
import type { VerseEntry, InterpretContext, InterpretEvent, OutputSource, SectionOutput, UserContext } from "./types";
import { normalizeTerms, repairKbKeys, repairText, validateOutput } from "./validate";

const MAX_RETRIES = 2;

export type Deps = {
  model: string | null; // null = không có key → fallback
  // timeoutMs: thời gian còn lại của ngân sách section
  generate: (messages: Message[], timeoutMs: number) => Promise<string>;
  // Tổng thời gian cho mọi lần gọi model của một section, kể cả thử lại (trước đây mỗi lần gọi 300 giây, ba lần là 15 phút)
  budgetMs: number;
  cache: ReturnType<typeof cacheStore>;
  allowCall: () => boolean;
};

export function defaultDeps(allowCall: () => boolean): Deps {
  const cfg = llmConfig();
  return {
    model: cfg?.model ?? null,
    generate: (messages, timeoutMs) => complete(cfg!, messages, OUTPUT_SCHEMA, "luan_giai", timeoutMs),
    // Bài luận dài, không giới hạn số đoạn; 180 giây từng hết giờ ở lá dài khi API chậm (eval6, eval18)
    budgetMs: Number(process.env.OPENAI_TIMEOUT_MS) || 300_000,
    cache: cacheStore(),
    allowCall,
  };
}

// Nguyên văn câu phú luôn lấy từ KB theo verse_id, model chỉ viết lời giải
const verseEntries = (ctx: InterpretContext, out: SectionOutput): VerseEntry[] =>
  (out.co_thu ?? []).flatMap((n) => {
    const v = ctx.verses.find((v) => v.id === n.verse_id);
    return v ? [{ id: v.id, text: v.text, source: v.source, explanation: n.explanation }] : [];
  });

function* emit(ctx: InterpretContext, out: SectionOutput, source: OutputSource): Generator<InterpretEvent> {
  for (const [index, paragraph] of out.paragraphs.entries()) yield { event: "paragraph", data: { index, paragraph } };
  yield { event: "section_done", data: { section: ctx.section, summary_one_line: out.summary_one_line, co_thu: verseEntries(ctx, out), source } };
}

function parse(raw: string): SectionOutput | null {
  try {
    const out = JSON.parse(raw) as SectionOutput;
    return Array.isArray(out?.paragraphs) ? out : null;
  } catch {
    return null;
  }
}

export async function* interpretSection(ctx: InterpretContext, user: UserContext, deps: Deps): AsyncGenerator<InterpretEvent> {
  yield { event: "section_start", data: { section: ctx.section } };
  if (!deps.model) return yield* emit(ctx, fallbackOutput(ctx), "fallback");

  const key = cacheKey(ctx, deps.model, user);
  const hit = await deps.cache.get(key).catch(() => null);
  if (hit) return yield* emit(ctx, hit, "cache");

  if (!deps.allowCall()) {
    yield { event: "error", data: { code: "RATE_LIMITED", message: "Bạn đã yêu cầu luận giải quá nhiều lần, vui lòng thử lại sau ít phút." } };
    return;
  }

  const messages: Message[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: buildUserPrompt(ctx, user) },
  ];
  const t0 = Date.now();
  const log = (what: string, attempts: number) =>
    console.info(`[interpret] ${key.slice(0, 12)} ${ctx.section}: ${what}, ${attempts} lần gọi, ${((Date.now() - t0) / 1000).toFixed(1)} giây`);
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    let raw: string;
    try {
      raw = await deps.generate(messages, t0 + deps.budgetMs - Date.now());
    } catch (e) {
      console.warn(`[interpret] ${key.slice(0, 12)} ${ctx.section}: LLM lỗi`, (e as Error).message);
      log("fallback", attempt + 1);
      return yield* emit(ctx, fallbackOutput(ctx), "fallback");
    }
    const parsed = parse(raw);
    // Trường section chỉ là nhãn model chép lại; lấy theo context thay vì bắt lỗi khi model ghi khác
    const out = parsed && repairText(repairKbKeys({ ...parsed, section: ctx.section }, ctx), ctx);
    const errors = out ? validateOutput(out, ctx) : ["output không phải JSON đúng schema"];
    if (out && !errors.length) {
      const normalized = {
        ...out,
        paragraphs: out.paragraphs.map((p) => ({ ...p, heading: normalizeTerms(p.heading, ctx.lexicon), text: normalizeTerms(p.text, ctx.lexicon) })),
        co_thu: out.co_thu.map((n) => ({ ...n, explanation: normalizeTerms(n.explanation, ctx.lexicon) })),
      };
      await deps.cache.set(key, ctx.section, normalized, { ...ctx.versions, model: deps.model }).catch((e) => {
        console.warn(`[interpret] ${key.slice(0, 12)}: không ghi được cache`, (e as Error).message);
      });
      log("ai", attempt + 1);
      return yield* emit(ctx, normalized, "ai");
    }
    // Hết lượt hoặc hết ngân sách thời gian: không thử lại
    if (attempt === MAX_RETRIES || Date.now() >= t0 + deps.budgetMs) {
      console.warn(`[interpret] ${key.slice(0, 12)} ${ctx.section}: validator trượt sau ${attempt + 1} lần`, errors);
      log("fallback", attempt + 1);
      break;
    }
    yield { event: "validating", data: { attempt: attempt + 1, errors } };
    messages.push({ role: "assistant", content: raw }, { role: "user", content: retryPrompt(errors) });
  }
  yield* emit(ctx, fallbackOutput(ctx), "fallback");
}

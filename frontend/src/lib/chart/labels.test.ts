import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PATTERN_LABEL, PATTERN_NOTE_LABEL, MISC_LABEL, PALACE_LABEL, STAR_LABEL, LIFE_STAGE_LABEL, comboTitle } from "./labels";

// Mọi id engine trả về trong golden phải có nhãn tiếng Việt
const GOLDEN = join(__dirname, "../../../../engine/tests/golden");
const charts = readdirSync(GOLDEN)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(GOLDEN, f), "utf-8")));

describe("nhãn cho id của engine", () => {
  it("có golden để kiểm", () => {
    expect(charts.length).toBeGreaterThan(0);
  });

  it("sao, cung, Tràng Sinh, thiên bàn", () => {
    const missing = new Set<string>();
    for (const g of charts) {
      const board = g.expected.center;
      for (const id of [board.nayin, board.cuc, board.yin_yang, board.yin_yang_harmony].filter(Boolean)) if (!MISC_LABEL[id]) missing.add(`misc:${id}`);
      for (const id of [board.life_ruler, board.body_ruler]) if (!STAR_LABEL[id]) missing.add(`star:${id}`);
      for (const p of Object.values<{ name: string; life_stage: string; stars: { id: string }[] }>(g.expected.palaces)) {
        if (!PALACE_LABEL[p.name]) missing.add(`palace:${p.name}`);
        if (!LIFE_STAGE_LABEL[p.life_stage]) missing.add(`ts:${p.life_stage}`);
        for (const s of p.stars) if (!STAR_LABEL[s.id]) missing.add(`star:${s.id}`);
      }
    }
    expect([...missing]).toEqual([]);
  });
});

describe("tên cách cục", () => {
  it("mọi rule của engine có nhãn", () => {
    const dir = join(__dirname, "../../../../engine/src/tuvi_engine/rules");
    const ids = readdirSync(dir)
      .filter((f) => f.endsWith(".yaml"))
      .map((f) => /^id: (\S+)$/m.exec(readFileSync(join(dir, f), "utf-8"))![1]);
    expect(ids.length).toBeGreaterThanOrEqual(30);
    expect(ids.filter((id) => !PATTERN_LABEL[id])).toEqual([]);
  });
});

describe("nhãn khớp glossary (SPEC §7.1: glossary là nguồn của label)", () => {
  it("sao, cung, cách cục, Tràng Sinh", () => {
    const text = readFileSync(join(__dirname, "../../../../kb/glossary.yaml"), "utf-8");
    const terms = [...text.matchAll(/^- id: (\S+)\n {2}kind: (\S+)\n {2}label: (.+)$/gm)].map(([, id, kind, label]) => ({ id, kind, label }));
    expect(terms.length).toBeGreaterThan(100);
    const maps: Record<string, Record<string, string>> = { star: STAR_LABEL, palace: PALACE_LABEL, pattern: PATTERN_LABEL, life_stage: LIFE_STAGE_LABEL };
    const diff = terms.filter((t) => maps[t.kind]?.[t.id] !== t.label).map((t) => `${t.kind}:${t.id} ${maps[t.kind]?.[t.id]} ≠ ${t.label}`);
    expect(diff).toEqual([]);
  });
});

describe("tên tổ hợp sao (kb/combos)", () => {
  const KB_COMBOS = join(__dirname, "../../../../kb/combos");
  const keys = readdirSync(KB_COMBOS).flatMap((star) =>
    readdirSync(join(KB_COMBOS, star))
      .filter((f) => f.endsWith(".md"))
      .map((f) => `combo.${star}_${f.replace(/\.md$/, "")}`)
  );

  it("mọi entry có tên tiếng Việt, không lộ id", () => {
    expect(keys.length).toBeGreaterThan(200);
    for (const key of keys) expect(comboTitle(key), key).not.toMatch(/_/);
  });

  it("nhóm chung không có sao chủ", () => {
    expect(comboTitle("combo.chung_khong_kiep.huynh_de")).toBe("Địa Không, Địa Kiếp");
  });

  it("ghép sao chủ với tổ hợp", () => {
    expect(comboTitle("combo.thai_duong_hinh_ky.phu_mau")).toBe("Thái Dương + Thiên Hình, Hóa Kỵ");
  });
});

describe("nhãn modifier cách cục", () => {
  const RULES = join(__dirname, "../../../../engine/src/tuvi_engine/rules");
  const tails = new Set(
    readdirSync(RULES)
      .filter((f) => f.endsWith(".yaml"))
      .flatMap((f) => [...readFileSync(join(RULES, f), "utf-8").matchAll(/note_key:\s*pattern\.\w+\.(\w+)/g)].map((m) => m[1]))
  );

  it("mọi modifier của rule có nhãn tiếng Việt", () => {
    expect(tails.size).toBeGreaterThan(40);
    expect([...tails].filter((t) => !PATTERN_NOTE_LABEL[t])).toEqual([]);
  });
});

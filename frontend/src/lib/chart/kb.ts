// Key knowledge base cần cho một lá số (SPEC §7.1, cùng quy ước với engine/src/tuvi_engine/kb.py).
import { periodInfo, trineOf } from "./facts";
import type { Branch, Brightness, Chart, RuleMatch, ComboMatch } from "./types";

export type KbEntry = { key: string; version: number; status: string; sources: string[]; body: string };
export type KbMap = Record<string, KbEntry>;

const GROUP: Record<Brightness, string> = { M: "mieu_vuong", V: "mieu_vuong", D: "dac_binh", B: "dac_binh", H: "ham" };

export const brightnessGroup = (b?: Brightness) => (b ? GROUP[b] : null);

// Chính tinh để tra "ý nghĩa sao trong cung"; Vô Chính Diệu thì mượn cung xung chiếu
export function starPalaceKeys(chart: Chart, branch: Branch) {
  const palace = chart.palaces.find((p) => p.branch === branch)!;
  const own = palace.stars.filter((s) => s.kind === "main" && !s.flowing);
  const borrowed = !own.length;
  const source = borrowed ? chart.palaces.find((p) => p.branch === trineOf(branch).opposite)! : palace;
  return source.stars
    .filter((s) => s.kind === "main" && !s.flowing && s.brightness)
    .map((s) => ({ star: s.id, key: `${s.id}.${palace.name}.${brightnessGroup(s.brightness)}`, borrowed }));
}

const TRANSFORMATION_IDS = new Set(["hoa_loc", "hoa_quyen", "hoa_khoa", "hoa_ky"]);

export function kbKeysFor(chart: Chart, matches: RuleMatch[] | null, combos: ComboMatch[] | null = null) {
  const keys = new Set<string>(["period.guide"]);
  for (const p of chart.palaces) {
    keys.add(`palace.${p.name}`);
    keys.add(`decade.${p.name}`);
    for (const { key } of starPalaceKeys(chart, p.branch)) keys.add(key);
    // Tứ Hóa theo cung
    for (const s of p.stars) if (TRANSFORMATION_IDS.has(s.id) && !s.flowing) keys.add(`${s.id}.${p.name}`);
  }
  const minorLimitPalace = chart.palaces.find((p) => p.branch === periodInfo(chart).minorLimit.branch)!;
  keys.add(`minor_limit.${minorLimitPalace.name}`);
  for (const m of matches ?? []) {
    keys.add(m.name_key);
    for (const e of m.effects) keys.add(e.note_key);
  }
  for (const t of combos ?? []) keys.add(t.key);
  return [...keys];
}

// Markdown tối thiểu của KB: đoạn cách nhau bằng dòng trống, **in đậm**
export function parseKbBody(body: string) {
  return body
    .split(/\n\s*\n/)
    .map((para) =>
      para
        .split(/(\*\*[^*]+\*\*)/)
        .filter(Boolean)
        .map((part) => (part.startsWith("**") ? { bold: true, text: part.slice(2, -2) } : { bold: false, text: part }))
    );
}

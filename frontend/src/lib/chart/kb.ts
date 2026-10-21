// Key knowledge base cần cho một lá số (SPEC §7.1, cùng quy ước với engine/src/tuvi_engine/kb.py).
import { tamPhuong } from "./facts";
import type { Branch, Brightness, Chart, RuleMatch } from "./types";

export type KbEntry = { key: string; version: number; status: string; sources: string[]; body: string };
export type KbMap = Record<string, KbEntry>;

const GROUP: Record<Brightness, string> = { M: "mieu_vuong", V: "mieu_vuong", D: "dac_binh", B: "dac_binh", H: "ham" };

export const brightnessGroup = (b?: Brightness) => (b ? GROUP[b] : null);

// Chính tinh để tra "ý nghĩa sao trong cung"; Vô Chính Diệu thì mượn cung xung chiếu
export function starPalaceKeys(chart: Chart, branch: Branch) {
  const palace = chart.palaces.find((p) => p.branch === branch)!;
  const own = palace.stars.filter((s) => s.kind === "chinh" && !s.luu);
  const borrowed = !own.length;
  const source = borrowed ? chart.palaces.find((p) => p.branch === tamPhuong(branch).xung)! : palace;
  return source.stars
    .filter((s) => s.kind === "chinh" && !s.luu && s.brightness)
    .map((s) => ({ star: s.id, key: `${s.id}.${palace.name}.${brightnessGroup(s.brightness)}`, borrowed }));
}

export function kbKeysFor(chart: Chart, matches: RuleMatch[] | null) {
  const keys = new Set<string>();
  for (const p of chart.palaces) {
    keys.add(`cung.${p.name}`);
    for (const { key } of starPalaceKeys(chart, p.branch)) keys.add(key);
  }
  for (const m of matches ?? []) {
    keys.add(m.name_key);
    for (const e of m.effects) keys.add(e.note_key);
  }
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

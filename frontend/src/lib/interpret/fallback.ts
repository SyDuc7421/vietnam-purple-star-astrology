// Bản rule-based khi không gọi được AI hoặc validator trượt sau 2 lần (SPEC §7.5): ghép đoạn KB theo thứ tự ưu tiên.
import type { InterpretContext, SectionOutput } from "./types";

const MAX_PARAGRAPHS = 4;

const plain = (body: string) => body.replace(/\*\*/g, "").replace(/\s*\n\s*/g, " ").trim();

export function fallbackOutput(ctx: InterpretContext): SectionOutput {
  return {
    section: ctx.section,
    paragraphs: ctx.kb.slice(0, MAX_PARAGRAPHS).map(({ key, body }) => {
      const text = plain(body);
      return { text, claims: [{ statement: text.split(/(?<=\.)\s/)[0], fact_ids: [], kb_keys: [key] }] };
    }),
    summary_one_line: "Tóm lược từ tri thức có sẵn, chưa qua luận giải AI.",
  };
}

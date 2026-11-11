// Bản rule-based khi không gọi được AI hoặc validator trượt sau 2 lần (SPEC §7.5): ghép đoạn KB theo thứ tự ưu tiên,
// cổ thư luận dùng gloss soạn sẵn của câu phú. Lưu nguyệt ghép 12 tháng từ fact; hỏi đáp không trả lời được câu hỏi.
import { PALACE_LABEL, STAR_LABEL } from "@/lib/chart/labels";
import type { InterpretContext, Paragraph, SectionOutput } from "./types";

const MAX_PARAGRAPHS = 4;
const MAX_VERSES = 3;

const plain = (body: string) => body.replace(/\*\*/g, "").replace(/\s*\n\s*/g, " ").trim();
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

function kbParagraphs(ctx: InterpretContext): Paragraph[] {
  return ctx.kb.slice(0, MAX_PARAGRAPHS).map(({ key, body }) => {
    const text = plain(body);
    return { heading: "", text, claims: [{ statement: firstSentence(text), fact_ids: [], kb_keys: [key] }] };
  });
}

// Mỗi tháng một dòng: cung tháng rơi vào, chính tinh ở đó, câu đầu của KB cung
function monthParagraphs(ctx: InterpretContext): Paragraph[] {
  const months = ctx.facts.filter((f) => f.type === "luu_nguyet").sort((a, b) => (a.thang as number) - (b.thang as number));
  return months.map((m) => {
    const palace = m.palace as string;
    const chinh = ctx.facts
      .filter((f) => f.type === "star_in_palace" && f.palace === palace && f.kind === "chinh" && !f.luu)
      .map((f) => STAR_LABEL[f.star as string] ?? (f.star as string));
    const cung = ctx.kb.find((e) => e.key === `cung.${palace}`);
    const text = `Tháng ${m.thang} rơi vào cung ${PALACE_LABEL[palace] ?? palace}${chinh.length ? ` (${chinh.join(", ")})` : " (Vô Chính Diệu)"}. ${cung ? firstSentence(plain(cung.body)) : ""}`.trim();
    return { heading: `Tháng ${m.thang}`, text, claims: [{ statement: text, fact_ids: [m.id], kb_keys: cung ? [cung.key] : [] }] };
  });
}

export function fallbackOutput(ctx: InterpretContext): SectionOutput {
  const hoi = ctx.section === "hoi";
  return {
    section: ctx.section,
    paragraphs: ctx.section === "luu_nguyet" ? monthParagraphs(ctx) : kbParagraphs(ctx),
    co_thu: ctx.verses.slice(0, MAX_VERSES).map((v) => ({ verse_id: v.id, explanation: v.gloss })),
    summary_one_line: hoi
      ? "Chưa trả lời được câu hỏi khi không có luận giải AI; dưới đây là tóm lược tri thức về cung Mệnh."
      : "Tóm lược từ tri thức có sẵn, chưa qua luận giải AI.",
  };
}

// Bản rule-based khi không gọi được AI hoặc validator trượt sau 2 lần (SPEC §7.5): ghép đoạn KB theo thứ tự ưu tiên,
// cổ thư luận dùng gloss soạn sẵn của câu phú. Lưu nguyệt ghép 12 tháng từ fact; hỏi đáp không trả lời được câu hỏi.
import { BRIGHTNESS_LABEL, PALACE_LABEL, STAR_LABEL } from "@/lib/chart/labels";
import type { Brightness } from "@/lib/chart/types";
import type { InterpretContext, Paragraph, SectionOutput } from "./types";

const MAX_PARAGRAPHS = 4;
const MAX_VERSES = 3;

const plain = (body: string) => body.replace(/\*\*/g, "").replace(/\s*\n\s*/g, " ").trim();
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

// Entry star_palace (`<sao>.<cung>.<nhóm>`) ghi nhãn nhóm như "(miếu, vượng)"; đổi thành đắc tính thật của sao trong lá số
function actualBrightness(ctx: InterpretContext, key: string, text: string): string {
  const [star, palace] = key.split(".");
  const fact = ctx.facts.find((f) => f.type === "star_in_palace" && f.star === star && f.palace === palace && !f.flowing);
  const label = BRIGHTNESS_LABEL[fact?.brightness as Brightness]?.name;
  return label ? text.replace(/\((miếu, vượng|đắc, bình|hãm)\)/, `(${label})`) : text;
}

function kbParagraphs(ctx: InterpretContext): Paragraph[] {
  return ctx.kb.slice(0, MAX_PARAGRAPHS).map(({ key, body }) => {
    const text = actualBrightness(ctx, key, plain(body));
    return { heading: "", text, claims: [{ statement: firstSentence(text), fact_ids: [], kb_keys: [key] }] };
  });
}

// Mỗi tháng một dòng: cung tháng rơi vào, chính tinh ở đó, câu đầu của KB cung
function monthParagraphs(ctx: InterpretContext): Paragraph[] {
  const months = ctx.facts.filter((f) => f.type === "monthly").sort((a, b) => (a.month as number) - (b.month as number));
  return months.map((m) => {
    const palace = m.palace as string;
    const mainStars = ctx.facts
      .filter((f) => f.type === "star_in_palace" && f.palace === palace && f.kind === "main" && !f.flowing)
      .map((f) => STAR_LABEL[f.star as string] ?? (f.star as string));
    const palaceEntry = ctx.kb.find((e) => e.key === `palace.${palace}`);
    const text = `Tháng ${m.month} rơi vào cung ${PALACE_LABEL[palace] ?? palace}${mainStars.length ? ` (${mainStars.join(", ")})` : " (Vô Chính Diệu)"}. ${palaceEntry ? firstSentence(plain(palaceEntry.body)) : ""}`.trim();
    return { heading: `Tháng ${m.month}`, text, claims: [{ statement: text, fact_ids: [m.id], kb_keys: palaceEntry ? [palaceEntry.key] : [] }] };
  });
}

export function fallbackOutput(ctx: InterpretContext): SectionOutput {
  const ask = ctx.section === "ask";
  return {
    section: ctx.section,
    paragraphs: ctx.section === "monthly" ? monthParagraphs(ctx) : kbParagraphs(ctx),
    co_thu: ctx.verses.slice(0, MAX_VERSES).map((v) => ({ verse_id: v.id, explanation: v.gloss })),
    summary_one_line: ask
      ? "Chưa trả lời được câu hỏi khi không có luận giải AI; dưới đây là tóm lược tri thức về cung Mệnh."
      : "Tóm lược từ tri thức có sẵn, chưa qua luận giải AI.",
  };
}

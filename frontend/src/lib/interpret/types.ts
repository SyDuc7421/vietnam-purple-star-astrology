// Luận giải AI (SPEC §7). Context lấy từ engine POST /v1/context.
import type { ChartQuery } from "@/lib/chart/input";
import type { RuleMatch } from "@/lib/chart/types";

export const FIXED_SECTIONS = ["overview", "current_decade", "yearly", "monthly", "ask"] as const;
export const PALACE_IDS = [
  "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
  "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
] as const;
// Chuyên đề xuyên cung (engine context.TOPICS)
export const TOPIC_IDS = ["career_finance", "love_family", "health"] as const;
export const TOPIC_LABEL: Record<(typeof TOPIC_IDS)[number], string> = {
  career_finance: "Sự nghiệp và tiền bạc",
  love_family: "Tình duyên và gia đạo",
  health: "Sức khỏe",
};
export type SectionId =
  | (typeof FIXED_SECTIONS)[number]
  | `palace.${(typeof PALACE_IDS)[number]}`
  | `topic.${(typeof TOPIC_IDS)[number]}`;

export const isSectionId = (s: unknown): s is SectionId =>
  typeof s === "string" &&
  ((FIXED_SECTIONS as readonly string[]).includes(s) ||
    (s.startsWith("palace.") && (PALACE_IDS as readonly string[]).includes(s.slice(7))) ||
    (s.startsWith("topic.") && (TOPIC_IDS as readonly string[]).includes(s.slice(6))));

export type Fact = { id: string; type: string } & Record<string, unknown>;
export type GlossaryTerm = { id: string; kind: string; label: string; aliases: string[]; gloss: string; forbidden_literal: string[] };
export type LexiconTerm = Omit<GlossaryTerm, "gloss">;
// Câu phú cổ thư khớp với lá số (engine kb/phu): text nguyên văn Hán Việt, gloss tự biên soạn
export type Verse = { id: string; text: string; source: string; gloss: string };

export type InterpretContext = {
  section: SectionId;
  focus: { palace: string; branch: string; borrowed_from: string | null };
  chart_hash: string;
  versions: { engine: string; rules: string; kb: string };
  subject: {
    gender: "male" | "female";
    age: number;
    view_year: number;
    lunar_year: number;
    yin_yang: string;
    nayin: string;
    cuc: string;
    stem_branch_year: string;
  };
  limits: { ages: [number, number]; years: [number, number] };
  facts: Fact[];
  matches: RuleMatch[];
  kb: { key: string; body: string }[];
  verses: Verse[];
  glossary: GlossaryTerm[];
  lexicon: LexiconTerm[];
};

// question: câu hỏi tự do của người xem (section "ask"), nằm trong cache key
// history: các lượt hỏi trước trong cùng cuộc hỏi đáp, để hỏi nối tiếp ("thế còn năm sau?"); cũng nằm trong cache key
export type ChatTurn = { question: string; answer: string };
export type UserContext = { occupation?: string; relationship?: string; question?: string; history?: ChatTurn[] };
export const MAX_QUESTION_LENGTH = 300;

/** Ngữ cảnh người xem từ URL lá số (nằm trong cache key): route luận giải và email dựng giống nhau. */
export const viewerContext = (query: ChartQuery, extra: Pick<UserContext, "question" | "history"> = {}): UserContext => ({
  ...(query.occupation && { occupation: query.occupation.slice(0, 120) }),
  ...(query.relationship && { relationship: query.relationship }),
  ...extra,
});
// Chỉ gửi vài lượt gần nhất, mỗi câu trả lời cắt ngắn: đủ để hiểu câu hỏi nối tiếp, không phình prompt
export const MAX_HISTORY_TURNS = 4;
export const MAX_ANSWER_LENGTH = 800;

/** Lọc lịch sử client gửi lên: đúng dạng, cắt độ dài, chỉ giữ các lượt cuối. */
export function cleanHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const squash = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
  return raw
    .map((t) => ({ question: squash(t?.question, MAX_QUESTION_LENGTH), answer: squash(t?.answer, MAX_ANSWER_LENGTH) }))
    .filter((t) => t.question && t.answer)
    .slice(-MAX_HISTORY_TURNS);
}

// Output contract (SPEC §7.4)
export type Claim = { statement: string; fact_ids: string[]; kb_keys: string[] };
export type Paragraph = { heading: string; text: string; claims: Claim[] };
export type VerseNote = { verse_id: string; explanation: string };
export type SectionOutput = { section: string; paragraphs: Paragraph[]; co_thu: VerseNote[]; summary_one_line: string };
// Mục "Cổ thư luận" gửi cho client: câu phú lấy từ KB, lời giải từ model (hoặc gloss khi fallback)
export type VerseEntry = Omit<Verse, "gloss"> & { explanation: string };

// ai: model sinh và qua validator · fallback: ghép từ KB (không có key, lỗi, hoặc validator trượt)
export type OutputSource = "ai" | "cache" | "fallback";

// Sự kiện SSE của /api/interpret (SPEC §8)
export type InterpretEvent =
  | { event: "section_start"; data: { section: SectionId } }
  | { event: "validating"; data: { attempt: number; errors: string[] } }
  | { event: "paragraph"; data: { index: number; paragraph: Paragraph } }
  | { event: "section_done"; data: { section: SectionId; summary_one_line: string; co_thu: VerseEntry[]; source: OutputSource } }
  | { event: "error"; data: { code: string; message: string } };

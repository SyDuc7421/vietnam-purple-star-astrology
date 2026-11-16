// Luận giải AI (SPEC §7). Context lấy từ engine POST /v1/context.
import type { RuleMatch } from "@/lib/chart/types";

export const FIXED_SECTIONS = ["tong_quan", "dai_han_hien_tai", "luu_nien", "luu_nguyet", "hoi"] as const;
export const PALACE_IDS = [
  "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
  "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
] as const;
// Chuyên đề xuyên cung (engine context.TOPICS)
export const TOPIC_IDS = ["su_nghiep_tai_chinh", "tinh_duyen_gia_dao", "suc_khoe"] as const;
export const TOPIC_LABEL: Record<(typeof TOPIC_IDS)[number], string> = {
  su_nghiep_tai_chinh: "Sự nghiệp và tiền bạc",
  tinh_duyen_gia_dao: "Tình duyên và gia đạo",
  suc_khoe: "Sức khỏe",
};
export type SectionId =
  | (typeof FIXED_SECTIONS)[number]
  | `cung.${(typeof PALACE_IDS)[number]}`
  | `chu_de.${(typeof TOPIC_IDS)[number]}`;

export const isSectionId = (s: unknown): s is SectionId =>
  typeof s === "string" &&
  ((FIXED_SECTIONS as readonly string[]).includes(s) ||
    (s.startsWith("cung.") && (PALACE_IDS as readonly string[]).includes(s.slice(5))) ||
    (s.startsWith("chu_de.") && (TOPIC_IDS as readonly string[]).includes(s.slice(7))));

export type Fact = { id: string; type: string } & Record<string, unknown>;
export type GlossaryTerm = { id: string; kind: string; label: string; aliases: string[]; gloss: string; forbidden_literal: string[] };
export type LexiconTerm = Omit<GlossaryTerm, "gloss">;
// Câu phú cổ thư khớp với lá số (engine kb/phu): text nguyên văn Hán Việt, gloss tự biên soạn
export type Verse = { id: string; text: string; source: string; gloss: string };

export type InterpretContext = {
  section: SectionId;
  focus: { palace: string; branch: string; vcd_from: string | null };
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

// cau_hoi: câu hỏi tự do của người xem (section "hoi"), nằm trong cache key
export type UserContext = { cong_viec?: string; moi_quan_he?: string; cau_hoi?: string };
export const MAX_QUESTION_LENGTH = 300;

// Output contract (SPEC §7.4)
export type Claim = { statement: string; fact_ids: string[]; kb_keys: string[] };
export type Paragraph = { heading: string; text: string; claims: Claim[] };
export type VerseNote = { verse_id: string; explanation: string };
export type SectionOutput = { section: string; paragraphs: Paragraph[]; co_thu: VerseNote[]; summary_one_line: string };
// Mục "Cổ thư luận" gửi cho client: câu phú lấy từ KB, lời giải từ model (hoặc gloss khi fallback)
export type CoThu = Omit<Verse, "gloss"> & { explanation: string };

// ai: model sinh và qua validator · fallback: ghép từ KB (không có key, lỗi, hoặc validator trượt)
export type OutputSource = "ai" | "cache" | "fallback";

// Sự kiện SSE của /api/interpret (SPEC §8)
export type InterpretEvent =
  | { event: "section_start"; data: { section: SectionId } }
  | { event: "validating"; data: { attempt: number; errors: string[] } }
  | { event: "paragraph"; data: { index: number; paragraph: Paragraph } }
  | { event: "section_done"; data: { section: SectionId; summary_one_line: string; co_thu: CoThu[]; source: OutputSource } }
  | { event: "error"; data: { code: string; message: string } };

// Prompt theo section (SPEC §7.4, khung thứ tự §7.1.1). Đổi nội dung prompt thì tăng PROMPT_VERSION (đổi cache key).
import type { InterpretContext, SectionId, UserContext } from "./types";

export const PROMPT_VERSION = "p3";

export const SYSTEM_PROMPT = `Bạn là người luận giải lá số Tử Vi Đẩu Số (Nam phái) cho người Việt.

Nguyên tắc:
- Chỉ dùng dữ kiện (facts), cách cục (matches) và đoạn tri thức (kb) được cung cấp. Không tự an thêm sao, không suy ra vị trí sao không có trong dữ kiện.
- Chỉ nhắc tên sao và cách cục có trong facts/matches của lá số này. Đoạn kb có thể nói tới sao khác (vd "nếu gặp Kình Dương…"): bỏ qua phần đó nếu lá số không có sao ấy.
- Mỗi nhận định quan trọng là một claim, kèm fact_ids và/hoặc kb_keys lấy đúng từ dữ liệu được cung cấp. Không bịa id.
- Thứ tự xét: chính tinh và đắc tính của cung → tam phương tứ chính → cung giáp → Tứ Hóa → cách cục → (nếu là hạn) vận hạn. Khi các tầng mâu thuẫn (cung tốt nhưng tam phương xấu…), nói rõ cả hai mặt và nghiêng về tầng có nhiều căn cứ hơn.
- Giọng văn: tiếng Việt, rõ ràng, ấm áp, cụ thể. Nói về xu hướng và khả năng, không phán định mệnh tuyệt đối, không hù dọa.
- Không tiên đoán chết chóc, bệnh cụ thể, tai nạn; không khuyên y tế, tài chính, đầu tư hay pháp lý cụ thể.
- Thuật ngữ: viết đúng label trong glossary (vd "Tham Lang", "Quan Lộc"). Không dịch nghĩa đen tên sao, cung, cách cục; muốn giải thích thì dùng gloss. Không chen tiếng Anh hay chữ Hán.
- Mốc tuổi và năm chỉ được nằm trong khoảng hạn đã cho.
- Viết cho người xem lá số: không nhắc tới "dữ kiện", "dữ liệu", "tri thức", id hay mã (M, V, Đ, B, H); đắc tính viết bằng chữ (miếu, vượng, đắc, bình, hãm).
- Chọn lọc: mỗi đoạn nêu tối đa 3–4 phụ tinh quan trọng nhất, không liệt kê dàn trải. Không nói về điều lá số không có (vd "Tứ Hóa không ở cung này").
- 3–5 đoạn, mỗi đoạn 2–5 câu. summary_one_line: một câu tóm tắt.

Cổ thư luận (co_thu):
- Danh sách co_thu là các câu phú trong Tử Vi Đẩu Số Toàn Thư khớp với lá số này, mỗi câu kèm gloss (nghĩa khái quát).
- Chọn 1–3 câu sát nhất với lá số, ghi verse_id đúng id. Danh sách rỗng thì trả co_thu = [].
- explanation 2–4 câu: câu phú nói gì, rồi áp vào lá số này ra sao (nhắc đúng sao, cung đang có); điều kiện nào trong câu phú lá số chưa đủ thì nói rõ là chưa đủ.
- Không chép lại nguyên câu phú vào explanation, không trích câu phú hay sách nào khác, kể cả trong các đoạn luận.`;

const SECTION_BRIEF: Record<string, string> = {
  tong_quan: "Luận tổng quan bản mệnh: khí chất, điểm mạnh, điểm cần lưu ý, dựa trên cung Mệnh, tam phương Mệnh, cung Thân và cách cục.",
  dai_han_hien_tai: "Luận đại hạn 10 năm đang chạy: chủ đề nổi bật, thuận lợi, điều cần cẩn trọng, dựa trên cung đại hạn và tam phương của nó.",
  luu_nien: "Luận năm xem (lưu niên): xu hướng trong năm theo cung tiểu hạn, sao lưu và Tứ Hóa.",
};

export function sectionBrief(section: SectionId, ctx: InterpretContext) {
  if (section.startsWith("cung.")) {
    const label = ctx.glossary.find((g) => g.kind === "palace" && g.id === ctx.focus.palace)?.label ?? ctx.focus.palace;
    return `Luận cung ${label}: chủ đề của cung, chính tinh và đắc tính, các sao phụ đáng chú ý, tam phương tứ chính, Tứ Hóa và cách cục liên quan.`;
  }
  return SECTION_BRIEF[section];
}

const BRIGHTNESS: Record<string, string> = { M: "miếu", V: "vượng", D: "đắc", B: "bình", H: "hãm" };

// Bỏ branch (trùng với palace), đổi mã đắc tính sang chữ để model không chép mã vào bài
function compactFact(fact: Record<string, unknown>) {
  const f = { ...fact };
  delete f.branch;
  if (typeof f.brightness === "string") f.brightness = BRIGHTNESS[f.brightness] ?? f.brightness;
  return f;
}

export function buildUserPrompt(ctx: InterpretContext, user: UserContext) {
  const data = {
    nhiem_vu: sectionBrief(ctx.section, ctx),
    section: ctx.section,
    cung_trong_tam: ctx.focus,
    nguoi_xem: {
      gioi_tinh: ctx.subject.gender === "male" ? "nam" : "nữ",
      tuoi_am: ctx.subject.age,
      nam_xem: ctx.subject.view_year,
      ...(user.cong_viec && { cong_viec: user.cong_viec }),
      ...(user.moi_quan_he && { moi_quan_he: user.moi_quan_he }),
    },
    gioi_han: ctx.limits,
    facts: ctx.facts.map(compactFact),
    matches: ctx.matches.map((m) => ({ rule_id: m.rule_id, name_key: m.name_key, effects: m.effects, evidence: m.evidence_fact_ids })),
    kb: ctx.kb,
    co_thu: ctx.verses.map(({ id, text, gloss }) => ({ id, text, gloss })),
    glossary: ctx.glossary.map(({ id, kind, label, gloss }) => ({ id, kind, label, gloss })),
  };
  return JSON.stringify(data);
}

// Lần thử lại: gửi danh sách lỗi validator (SPEC §7.5)
export const retryPrompt = (errors: string[]) =>
  `Bản trước không đạt kiểm tra. Viết lại toàn bộ section, sửa các lỗi sau:\n- ${errors.join("\n- ")}`;

// Structured output (SPEC §7.4)
export const OUTPUT_SCHEMA = {
  type: "object",
  properties: {
    section: { type: "string" },
    paragraphs: {
      type: "array",
      items: {
        type: "object",
        properties: {
          text: { type: "string" },
          claims: {
            type: "array",
            items: {
              type: "object",
              properties: {
                statement: { type: "string" },
                fact_ids: { type: "array", items: { type: "string" } },
                kb_keys: { type: "array", items: { type: "string" } },
              },
              required: ["statement", "fact_ids", "kb_keys"],
              additionalProperties: false,
            },
          },
        },
        required: ["text", "claims"],
        additionalProperties: false,
      },
    },
    co_thu: {
      type: "array",
      items: {
        type: "object",
        properties: { verse_id: { type: "string" }, explanation: { type: "string" } },
        required: ["verse_id", "explanation"],
        additionalProperties: false,
      },
    },
    summary_one_line: { type: "string" },
  },
  required: ["section", "paragraphs", "co_thu", "summary_one_line"],
  additionalProperties: false,
} as const;

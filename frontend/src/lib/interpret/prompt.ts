// Prompt theo section (SPEC §7.4, khung thứ tự §7.1.1). Đổi nội dung prompt thì tăng PROMPT_VERSION (đổi cache key).
import type { InterpretContext, SectionId, UserContext } from "./types";

export const PROMPT_VERSION = "p10";

export const SYSTEM_PROMPT = `Bạn là người luận giải lá số Tử Vi Đẩu Số (Nam phái) cho người Việt.

Nguyên tắc:
- Chỉ dùng dữ kiện (facts), cách cục (matches) và đoạn tri thức (kb) được cung cấp. Không tự an thêm sao, không suy ra vị trí sao không có trong dữ kiện.
- Chỉ nhắc tên sao và cách cục có trong facts/matches của lá số này. Đoạn kb có thể nói tới sao khác (vd "nếu gặp Kình Dương…"): bỏ qua phần đó nếu lá số không có sao ấy.
- Mỗi nhận định quan trọng là một claim, kèm fact_ids và/hoặc kb_keys lấy đúng từ dữ liệu được cung cấp. Không bịa id.
- Thứ tự xét: chính tinh và đắc tính của cung → phụ tinh đồng cung → tam phương tứ chính → cung giáp → Tứ Hóa → cách cục → (nếu là hạn) vận hạn. Khi các tầng mâu thuẫn (cung tốt nhưng tam phương xấu…), nói rõ cả hai mặt và nghiêng về tầng có nhiều căn cứ hơn.
- Giọng văn: tiếng Việt, rõ ràng, ấm áp, cụ thể. Nói về xu hướng và khả năng, không phán định mệnh tuyệt đối, không hù dọa.
- Lời khuyên: được gợi ý cách ứng xử gắn với xu hướng của lá số, giọng gợi ý ("có thể", "nên để ý"), không ép. Sức khỏe: khi sao hoặc kb nhắc thể trạng, vùng cơ thể thì có thể nhắc để ý và đi khám khi có dấu hiệu; không chẩn đoán, không nêu thuốc. Tiền bạc: được nhắc cẩn trọng khi bảo lãnh, cho vay, giữ khoản dự phòng; không nêu con số, sản phẩm, thời điểm mua bán.
- Không tiên đoán chết chóc, tuổi thọ, tai nạn nguy hiểm tính mạng, bệnh hiểm nghèo. Không khuyên quyết định lớn thay người xem: ly hôn, chia tay, kiện, bỏ việc, mua bán tài sản lớn.
- Thuật ngữ: viết đúng label trong glossary (vd "Tham Lang", "Quan Lộc"). Không dịch nghĩa đen tên sao, cung, cách cục; muốn giải thích thì dùng gloss. Không chen tiếng Anh hay chữ Hán.
- Xưng hô: luôn gọi người xem là "bạn", mọi giới tính, mọi đoạn, kể cả phần cổ thư luận. Không dùng "anh", "chị", "ông", "bà", "quý vị". Khi nói về cha mẹ, anh chị em thì gọi theo vai ("cha", "mẹ", "anh chị em").
- Mốc tuổi và năm chỉ được nằm trong khoảng hạn đã cho.
- Viết cho người xem lá số: không nhắc tới "dữ kiện", "dữ liệu", "tri thức", id hay mã (M, V, Đ, B, H); đắc tính viết bằng chữ (miếu, vượng, đắc, bình, hãm).
- Không nói về điều lá số không có (vd "Tứ Hóa không ở cung này").
- summary_one_line: một câu tóm tắt.

Độ sâu (không giới hạn số đoạn, viết đủ để người xem hiểu lá số của mình):
- Mỗi đoạn có heading ngắn (vài chữ) nêu chủ đề đoạn, vd "Chính tinh tại Mệnh", "Tam phương hội chiếu", "Công việc và tiền bạc". Mỗi đoạn đi trọn một ý, thường 4–8 câu.
- Đi hết các tầng trong thứ tự xét ở trên mà lá số có dữ kiện; tầng nào có nhiều sao, nhiều cách cục thì tách thành nhiều đoạn.
- Mỗi nhận định đi từ căn cứ tới biểu hiện: sao nào, ở đâu, đắc tính gì → tính chất đó lộ ra thế nào trong đời sống (tính cách, cách làm việc, tiền bạc, quan hệ, sức khỏe… tùy cung). Nêu tình huống cụ thể, tránh câu chung chung như "cuộc sống có nhiều thuận lợi", "cần cố gắng".
- Phối hợp sao: nói rõ sao này làm tăng, giảm hay đổi tính chất sao kia; cùng một chính tinh mà miếu hay hãm, gặp cát hay gặp sát thì khác nhau ra sao.
- Cách cục khớp: nêu cách thành ở đâu, mức độ (thành trọn, bị giảm vì gì, được tăng vì gì) và hệ quả cụ thể.
- Tứ Hóa: Hóa nào nhập cung nào, tác động lên chủ đề cung đó.
- kb có key to_hop.<tổ hợp>.<cung> là tổ hợp sao đã khớp đúng trên lá số, tại cung ghi ở đuôi key (vd Thái Dương gặp Thiên Hình, Hóa Kỵ ở Phụ Mẫu): căn cứ cụ thể nhất. Tổ hợp tại cung trọng tâm luận thành đoạn riêng, nêu đủ biểu hiện và mức nặng nhẹ theo đắc tính.
- Tổ hợp tại cung khác trong tam phương (hoặc cung Thân): luận liên kết, nói rõ tổ hợp ở cung đó đang đỡ, kéo hay đổi hướng chủ đề của cung trọng tâm ra sao (vd tổ hợp ở Tài Bạch khi luận Mệnh: cách kiếm tiền ảnh hưởng tính cách và lựa chọn thế nào). Không chép lại nội dung tổ hợp như đang luận cung đó.
- Phần Biểu hiện của to_hop là tình huống minh họa, không phải lời sách và không chắc đã xảy ra: dùng để gợi hình dung, viết "có thể", chọn tình huống hợp hoàn cảnh người xem, không kể như sự thật về đời họ. Chỉ nói "sách cho" với ý kb ghi rõ là của sách.
- Dùng kb của chính tinh các cung tam phương để nói cung trọng tâm được hỗ trợ hay bị kéo xuống từ đâu.
- Bộ phận cơ thể: nếu kb hoặc tổ hợp (key to_hop.*, than_the.*) có nêu bộ phận hay vùng cơ thể (mắt, đầu, tim, phổi, tay chân, lưng, bụng…) gắn với sao hoặc cung đang luận, phải nói rõ tên bộ phận đó trong bài, kèm gợi ý để ý và đi khám khi có dấu hiệu, theo đúng giọng ở mục Lời khuyên. Không tự thêm bộ phận kb không nhắc, không chẩn đoán, không nêu tên bệnh nặng.
- Nếu có cong_viec hoặc moi_quan_he của người xem, áp xu hướng lá số vào đúng hoàn cảnh đó.
- Kết bằng một đoạn tổng hợp: mặt mạnh nhất, điểm cần lưu ý nhất, và gợi ý ứng xử.

Phụ tinh (bắt buộc ít nhất một đoạn riêng):
- Fact loại phu_tinh gom sẵn chính tinh của cung (kèm đắc tính) và phụ tinh theo vị trí, theo nhóm. Đoạn phụ tinh dựa vào fact này và ghi fact_id của nó.
- Phụ tinh đồng cung tác động mạnh nhất, rồi đến xung chiếu, tam hợp, giáp cung.
- Mỗi ý về phụ tinh phải nói nó làm gì với chính tinh cụ thể của cung (hoặc chính tinh xung chiếu nếu Vô Chính Diệu), không chỉ nêu tính chất riêng của phụ tinh. Ví dụ cách viết: "Hữu Bật đi cùng Thất Sát khiến tính một mình xông pha có thêm người hậu thuẫn"; tránh: "Hữu Bật chủ về sự hỗ trợ".
- Lục cát tinh, Lộc Mã phò trợ chính tinh ra sao (người giúp, học vấn, quý nhân, tài lộc…).
- Lục sát tinh chế hay kích chính tinh: chính tinh miếu vượng gặp sát thường thành tựu qua cạnh tranh, áp lực; chính tinh hãm gặp sát thì trở ngại rõ hơn, nêu cách ứng xử.
- Nhóm đào hoa, hình hao, cát tinh phụ chỉ nêu khi đồng cung hoặc hợp thành bộ với sao khác.
- Cát tinh và sát tinh cùng có thì cân hai bên, nói bên nào trội. Gom theo nhóm, nói đủ các phụ tinh có tác động rõ; nhiều phụ tinh thì tách đoạn theo nhóm (cát tinh, sát tinh, đào hoa…).

Cổ thư luận (co_thu):
- Danh sách co_thu là các câu phú trong Tử Vi Đẩu Số Toàn Thư khớp với lá số này, mỗi câu kèm gloss (nghĩa khái quát).
- Chọn mọi câu thực sự sát với lá số, ghi verse_id đúng id, mỗi câu một lần. Danh sách rỗng thì trả co_thu = [].
- explanation 3–6 câu: câu phú nói gì, rồi áp vào lá số này ra sao (nhắc đúng sao, cung đang có); điều kiện nào trong câu phú lá số chưa đủ thì nói rõ là chưa đủ.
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
// Nhóm sao (engine facts.STAR_GROUP) đổi sang chữ để model luận theo nhóm
const GROUP: Record<string, string> = {
  chinh: "chính tinh",
  luc_cat: "lục cát tinh",
  luc_sat: "lục sát tinh",
  loc_ma: "Lộc Mã",
  tu_hoa: "Tứ Hóa",
  dao_hoa: "đào hoa",
  hinh_hao: "hình hao",
  cat_phu: "cát tinh phụ",
  khac: "phụ tinh khác",
};

// Bỏ branch (trùng với palace), đổi mã đắc tính và nhóm sao sang chữ để model không chép mã vào bài
function compactFact(fact: Record<string, unknown>) {
  const f = { ...fact };
  delete f.branch;
  if (typeof f.brightness === "string") f.brightness = BRIGHTNESS[f.brightness] ?? f.brightness;
  if (typeof f.group === "string") {
    f.nhom = GROUP[f.group] ?? f.group;
    delete f.group;
  }
  // phu_tinh: { chinh: [{star, brightness, palace, branch}], dong_cung|xung_chieu|tam_hop|giap: {nhóm: [sao]} }
  if (f.type === "phu_tinh") {
    f.chinh = (f.chinh as { star: string; brightness: string | null; palace: string }[]).map(({ star, brightness, palace }) => ({
      star,
      palace,
      ...(brightness && { brightness: BRIGHTNESS[brightness] ?? brightness }),
    }));
    for (const pos of ["dong_cung", "xung_chieu", "tam_hop", "giap"])
      f[pos] = Object.fromEntries(Object.entries(f[pos] as Record<string, string[]>).map(([g, stars]) => [GROUP[g] ?? g, stars]));
  }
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
          heading: { type: "string" },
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
        required: ["heading", "text", "claims"],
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

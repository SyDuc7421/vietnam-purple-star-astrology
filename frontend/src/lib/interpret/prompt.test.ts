import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { buildUserPrompt, OUTPUT_SCHEMA, PROMPT_VERSION, retryPrompt, sectionBrief, SYSTEM_PROMPT } from "./prompt";
import { FIXED_SECTIONS, isSectionId, PALACE_IDS, TOPIC_IDS } from "./types";
import type { InterpretContext } from "./types";

describe("buildUserPrompt", () => {
  it("đổi mã đắc tính, nhóm sao sang chữ, bỏ branch; câu phú gửi kèm gloss, không kèm nguồn", () => {
    const ctx = {
      section: "overview",
      focus: { palace: "menh", branch: "suu", borrowed_from: null },
      subject: { gender: "male", age: 25, view_year: 2026 },
      limits: { ages: [1, 120], years: [2002, 2122] },
      facts: [{ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", branch: "suu", star: "vu_khuc", brightness: "M", group: "main" },
        {
          id: "f.menh.minor_stars",
          type: "minor_stars",
          palace: "menh",
          branch: "suu",
          main: [{ star: "vu_khuc", brightness: "M", palace: "menh", branch: "suu" }],
          same_palace: { six_auspicious: ["ta_phu"] },
          opposite: {},
          trine_palaces: { six_malefic: ["kinh_duong"] },
          flank: {},
        },
      ],
      matches: [],
      kb: [],
      verses: [{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", source: "Tử Vi Đẩu Số Toàn Thư, tr. 27", gloss: "…" }],
      glossary: [],
    } as unknown as InterpretContext;
    const data = JSON.parse(buildUserPrompt(ctx, {}));
    expect(data.facts[1]).toEqual({
      id: "f.menh.minor_stars",
      type: "minor_stars",
      palace: "menh",
      main: [{ star: "vu_khuc", palace: "menh", brightness: "miếu" }],
      same_palace: { "lục cát tinh": ["ta_phu"] },
      opposite: {},
      trine_palaces: { "lục sát tinh": ["kinh_duong"] },
      flank: {},
    });
    expect(data.verses).toEqual([{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", gloss: "…" }]);
    expect(data.facts[0]).toEqual({ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", star: "vu_khuc", brightness: "miếu", group: "chính tinh" });
  });

  it("câu hỏi của người xem đi vào viewer.question", () => {
    const ctx = { section: "ask", focus: { palace: "menh" }, subject: { gender: "female", age: 30, view_year: 2026 }, facts: [], matches: [], kb: [], verses: [], glossary: [] } as unknown as InterpretContext;
    const data = JSON.parse(buildUserPrompt(ctx, { question: "Năm nay có nên đổi việc?" }));
    expect(data.viewer.question).toBe("Năm nay có nên đổi việc?");
    expect(isSectionId("ask")).toBe(true);
  });

  it("section chuyên đề hợp lệ và có brief theo chủ đề", () => {
    expect(isSectionId("topic.health")).toBe(true);
    expect(isSectionId("topic.other")).toBe(false);
    const ctx = { focus: { palace: "tat_ach" }, glossary: [] } as unknown as InterpretContext;
    expect(sectionBrief("topic.health", ctx)).toMatch(/^Luận chuyên đề Sức khỏe/);
  });
});

describe("SYSTEM_PROMPT", () => {
  it("chuyên đề đòi giáp, Tuần Triệt, sao lưu ở cung chức năng; tách Quan Phù với Quan Phủ", () => {
    const topicPrompt = SYSTEM_PROMPT.slice(SYSTEM_PROMPT.indexOf("Chuyên đề (topic.*)"), SYSTEM_PROMPT.indexOf("Luận hạn ("));
    expect(topicPrompt.length).toBeGreaterThan(100);
    for (const s of ["giáp cung", "Tuần", "Triệt", "sao lưu"]) expect(topicPrompt).toContain(s);
    expect(SYSTEM_PROMPT).toMatch(/Quan Phù[^\n]*Quan Phủ/u);
  });
});

const OLD_FACT_NAMES = ["dai_han", "dai_han_hien_tai", "tieu_han", "luu_nien", "luu_nguyet", "luu_tu_hoa", "phu_tinh", "giap_cung",
  "tuan_triet", "sat_tinh_hoi", "sat_hoi", "tam_phuong", "tam_hop", "xung_chieu", "dong_cung", "than_cu", "hoa_goc", "hien_tai",
  "giai_doan", "trung_dai_han", "luu_thai_tue", "vcd_from", "tong_quan", "chu_de", "su_nghiep_tai_chinh", "tinh_duyen_gia_dao",
  "suc_khoe", "cong_viec", "moi_quan_he", "cau_hoi", "nguoi_xem", "nhiem_vu", "cung_trong_tam", "gioi_tinh", "tuoi_am", "nam_xem",
  "gioi_han", "luc_cat", "luc_sat", "hinh_hao", "cat_phu"];

describe("p19", () => {
  it("p19: payload key tiếng Anh, prompt không nhắc field cũ", () => {
    const ctx = { section: "overview", focus: { palace: "menh" }, subject: { gender: "male", age: 25, view_year: 2026 }, limits: {}, facts: [], matches: [], kb: [], verses: [], glossary: [] } as unknown as InterpretContext;
    expect(Object.keys(JSON.parse(buildUserPrompt(ctx, {})))).toEqual(["task", "section", "focus_palace", "viewer", "limits", "palace_branch", "facts", "matches", "kb", "verses", "glossary"]);
    const old = OLD_FACT_NAMES.filter((t) => new RegExp(`(?<![A-Za-z0-9_])${t}(?![A-Za-z0-9_])`).test(SYSTEM_PROMPT));
    expect(old).toEqual([]);
  });

  it("p20: cấm đắc tính cho sao lưu, Tứ Hóa; overview đủ bốn Hóa; topic luận tam phương cung hạn", () => {
    expect(SYSTEM_PROMPT).toMatch(/Sao lưu \(fact flowing/);
    expect(SYSTEM_PROMPT).toMatch(/Tứ Hóa không có đắc tính/);
    expect(SYSTEM_PROMPT).toMatch(/nêu đủ bốn Hóa/);
    expect(SYSTEM_PROMPT).toMatch(/tam phương và xung chiếu cung hạn/);
    expect(SYSTEM_PROMPT).toMatch(/không gộp sao cung xung chiếu vào "tam phương"/);
    expect(SYSTEM_PROMPT).toMatch(/Hội chiếu cung hạn/);
    const ctx = { section: "overview", focus: { palace: "menh" }, subject: { gender: "male", age: 25, view_year: 2026 }, limits: {}, matches: [], kb: [], verses: [], glossary: [],
      facts: [{ id: "f.menh.that_sat", palace: "menh", branch: "than" }, { id: "f.quan_loc.x", palace: "quan_loc", branch: "ty" }] } as unknown as InterpretContext;
    expect(JSON.parse(buildUserPrompt(ctx, {})).palace_branch).toEqual({ menh: "Thân", quan_loc: "Tý" });
    expect(SYSTEM_PROMPT).toMatch(/chỉ dùng khi cách đó có trong matches/);
  });
});

describe("p26", () => {
  it("tầng nền bản mệnh: fact destiny_base đổi sang chữ, prompt có đoạn Nền bản mệnh", () => {
    expect(SYSTEM_PROMPT).toMatch(/Nền bản mệnh/);
    const ctx = { section: "overview", focus: { palace: "menh" }, subject: { gender: "male", age: 33, view_year: 2026 }, limits: {}, matches: [], kb: [], verses: [], glossary: [],
      facts: [{ id: "f.destiny_base", type: "destiny_base", nayin: "son_dau_hoa", nayin_element: "hoa", cuc: "kim_tu_cuc", cuc_element: "kim", relation: "menh_khac_cuc", life_ruler: "loc_ton", body_ruler: "van_xuong" }] } as unknown as InterpretContext;
    expect(JSON.parse(buildUserPrompt(ctx, {})).facts[0]).toEqual({
      id: "f.destiny_base", type: "destiny_base", nayin: "Sơn Đầu Hỏa", nayin_element: "Hỏa", cuc: "Kim Tứ Cục", cuc_element: "Kim", relation: "Mệnh khắc Cục", life_ruler: "Lộc Tồn", body_ruler: "Văn Xương",
    });
  });
});

const RELEASED_PROMPT = { version: "p27", hash: "30319645affc24fb" };

function promptHash() {
  const palace = { palace: "menh", branch: "than" };
  const groups = ["main", "six_auspicious", "six_malefic", "loc_ma", "transformation", "romance", "punishment", "minor_auspicious", "other"];
  const facts = [
    ...["M", "V", "D", "B", "H"].map((brightness) => ({ id: `f.${brightness}`, type: "star_in_palace", ...palace, star: "tu_vi", brightness })),
    ...groups.map((group) => ({ id: `f.${group}`, type: "star_in_palace", ...palace, star: "tu_vi", group })),
    ...["cuc_sinh_menh", "menh_sinh_cuc", "cuc_khac_menh", "menh_khac_cuc", "binh_hoa"].map((relation) => ({
      id: `f.${relation}`, type: "destiny_base", nayin: "son_dau_hoa", nayin_element: "hoa", cuc: "kim_tu_cuc", cuc_element: "kim", relation, life_ruler: "loc_ton", body_ruler: "van_xuong",
    })),
    { id: "f.minor", type: "minor_stars", ...palace, main: [{ star: "tu_vi", brightness: "M", ...palace }], same_palace: { six_auspicious: ["ta_phu"] }, opposite: {}, trine_palaces: {}, flank: {} },
  ];
  const term = { id: "menh", kind: "palace", label: "Mệnh", aliases: ["Mạng"], gloss: "bản thân", forbidden_literal: [] };
  const user = { occupation: "kỹ sư", relationship: "doc_than", question: "Có nên đổi việc?", history: [{ question: "Hỏi", answer: "Đáp" }] };
  const sections = [...FIXED_SECTIONS, ...PALACE_IDS.map((p) => `palace.${p}`), ...TOPIC_IDS.map((t) => `topic.${t}`)];
  const userPrompts = sections.map((section) =>
    buildUserPrompt(
      {
        section,
        focus: { ...palace, borrowed_from: null },
        subject: { gender: "male", age: 25, view_year: 2026 },
        limits: { ages: [1, 120], years: [2002, 2122] },
        facts,
        matches: [{ rule_id: "sat_pha_tham", name_key: "pattern.sat_pha_tham", palace: "menh", branch: "than", effects: [], evidence_fact_ids: ["f.M"] }],
        kb: [{ key: "palace.menh", body: "KB" }],
        verses: [{ id: "v1", text: "Câu phú", source: "Nguồn", gloss: "Nghĩa" }],
        glossary: [term],
      } as unknown as InterpretContext,
      user,
    ),
  );
  return createHash("sha256").update(JSON.stringify([SYSTEM_PROMPT, OUTPUT_SCHEMA, retryPrompt(["lỗi"]), userPrompts])).digest("hex").slice(0, 16);
}

describe("PROMPT_VERSION", () => {
  it("prompt đổi thì phải tăng version", () => {
    const current = { version: PROMPT_VERSION, hash: promptHash() };
    expect(current, "Prompt đã đổi: tăng PROMPT_VERSION trong prompt.ts (cache key), rồi chép version và hash mới vào RELEASED_PROMPT").toEqual(RELEASED_PROMPT);
  });
});

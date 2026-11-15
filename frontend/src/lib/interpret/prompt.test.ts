import { describe, expect, it } from "vitest";
import { buildUserPrompt, PROMPT_VERSION, sectionBrief, SYSTEM_PROMPT } from "./prompt";
import { isSectionId } from "./types";
import type { InterpretContext } from "./types";

describe("buildUserPrompt", () => {
  it("đổi mã đắc tính, nhóm sao sang chữ, bỏ branch; câu phú gửi kèm gloss, không kèm nguồn", () => {
    const ctx = {
      section: "tong_quan",
      focus: { palace: "menh", branch: "suu", vcd_from: null },
      subject: { gender: "male", age: 25, view_year: 2026 },
      limits: { ages: [1, 120], years: [2002, 2122] },
      facts: [{ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", branch: "suu", star: "vu_khuc", brightness: "M", group: "chinh" },
        {
          id: "f.menh.phu_tinh",
          type: "phu_tinh",
          palace: "menh",
          branch: "suu",
          chinh: [{ star: "vu_khuc", brightness: "M", palace: "menh", branch: "suu" }],
          dong_cung: { luc_cat: ["ta_phu"] },
          xung_chieu: {},
          tam_hop: { luc_sat: ["kinh_duong"] },
          giap: {},
        },
      ],
      matches: [],
      kb: [],
      verses: [{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", source: "Tử Vi Đẩu Số Toàn Thư, tr. 27", gloss: "…" }],
      glossary: [],
    } as unknown as InterpretContext;
    const data = JSON.parse(buildUserPrompt(ctx, {}));
    expect(data.facts[1]).toEqual({
      id: "f.menh.phu_tinh",
      type: "phu_tinh",
      palace: "menh",
      chinh: [{ star: "vu_khuc", palace: "menh", brightness: "miếu" }],
      dong_cung: { "lục cát tinh": ["ta_phu"] },
      xung_chieu: {},
      tam_hop: { "lục sát tinh": ["kinh_duong"] },
      giap: {},
    });
    expect(data.co_thu).toEqual([{ id: "v1", text: "Vũ Khúc miếu viên, uy danh hách hách", gloss: "…" }]);
    expect(data.facts[0]).toEqual({ id: "f.menh.vu_khuc", type: "star_in_palace", palace: "menh", star: "vu_khuc", brightness: "miếu", nhom: "chính tinh" });
  });

  it("câu hỏi của người xem đi vào nguoi_xem.cau_hoi", () => {
    const ctx = { section: "hoi", focus: { palace: "menh" }, subject: { gender: "female", age: 30, view_year: 2026 }, facts: [], matches: [], kb: [], verses: [], glossary: [] } as unknown as InterpretContext;
    const data = JSON.parse(buildUserPrompt(ctx, { cau_hoi: "Năm nay có nên đổi việc?" }));
    expect(data.nguoi_xem.cau_hoi).toBe("Năm nay có nên đổi việc?");
    expect(isSectionId("hoi")).toBe(true);
  });

  it("section chuyên đề hợp lệ và có brief theo chủ đề", () => {
    expect(isSectionId("chu_de.suc_khoe")).toBe(true);
    expect(isSectionId("chu_de.khac")).toBe(false);
    const ctx = { focus: { palace: "tat_ach" }, glossary: [] } as unknown as InterpretContext;
    expect(sectionBrief("chu_de.suc_khoe", ctx)).toMatch(/^Luận chuyên đề Sức khỏe/);
  });
});

describe("SYSTEM_PROMPT", () => {
  it("p18: chuyên đề đòi giáp, Tuần Triệt, sao lưu ở cung chức năng; tách Quan Phù với Quan Phủ", () => {
    expect(PROMPT_VERSION).toBe("p18");
    const chuDe = SYSTEM_PROMPT.slice(SYSTEM_PROMPT.indexOf("Chuyên đề (chu_de.*)"), SYSTEM_PROMPT.indexOf("Luận hạn ("));
    for (const s of ["giáp cung", "Tuần", "Triệt", "sao lưu"]) expect(chuDe).toContain(s);
    expect(SYSTEM_PROMPT).toMatch(/Quan Phù[^\n]*Quan Phủ/u);
  });
});

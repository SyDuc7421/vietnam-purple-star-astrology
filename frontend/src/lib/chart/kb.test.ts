import { describe, expect, it } from "vitest";
import { brightnessGroup, kbKeysFor, parseKbBody, starPalaceKeys } from "./kb";
import { MOCK_CHART } from "./mock";
import type { Brightness, RuleMatch } from "./types";

const MATCH: RuleMatch = {
  rule_id: "sat_pha_tham",
  name_key: "pattern.sat_pha_tham",
  palace: "menh",
  branch: "than",
  effects: [{ effect: "lower", note_key: "pattern.sat_pha_tham.gap_sat" }],
  evidence_fact_ids: [],
  status: "draft",
};

describe("brightnessGroup", () => {
  it("M, V → miếu vượng; Đ, B → đắc bình; H → hãm", () => {
    expect((["M", "V", "D", "B", "H", undefined] as (Brightness | undefined)[]).map((b) => brightnessGroup(b))).toEqual([
      "mieu_vuong", "mieu_vuong", "dac_binh", "dac_binh", "ham", null,
    ]);
  });
});

describe("starPalaceKeys", () => {
  it("chính tinh tại cung", () => {
    expect(starPalaceKeys(MOCK_CHART, "than")).toEqual([{ star: "that_sat", key: "that_sat.menh.mieu_vuong", borrowed: false }]);
  });

  it("Vô Chính Diệu mượn chính tinh cung xung chiếu", () => {
    const chart = {
      ...MOCK_CHART,
      palaces: MOCK_CHART.palaces.map((p) => (p.branch === "than" ? { ...p, stars: p.stars.filter((s) => s.kind !== "main") } : p)),
    };
    // Dần: Tử Vi (M), Thiên Phủ (M)
    expect(starPalaceKeys(chart, "than")).toEqual([
      { star: "tu_vi", key: "tu_vi.menh.mieu_vuong", borrowed: true },
      { star: "thien_phu", key: "thien_phu.menh.mieu_vuong", borrowed: true },
    ]);
  });
});

describe("kbKeysFor", () => {
  it("cung, sao trong cung, cách cục và ghi chú", () => {
    const keys = kbKeysFor(MOCK_CHART, [MATCH]);
    expect(keys).toContain("palace.menh");
    expect(keys).toContain("palace.huynh_de");
    expect(keys).toContain("that_sat.menh.mieu_vuong");
    expect(keys).toContain("pattern.sat_pha_tham");
    expect(keys).toContain("pattern.sat_pha_tham.gap_sat");
    // Tứ Hóa theo cung (fixture: Hóa Kỵ ở Phu Thê, Hóa Khoa/Lộc ở Phụ Mẫu) và hạn
    expect(keys).toContain("hoa_ky.phu_the");
    expect(keys).toContain("hoa_loc.phu_mau");
    expect(keys).toContain("decade.menh");
    expect(keys).toContain("minor_limit.tai_bach");
    expect(keys).toContain("period.guide");
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("thêm key tổ hợp sao khớp", () => {
    const keys = kbKeysFor(MOCK_CHART, [MATCH], [{ key: "combo.thai_duong_hinh_ky.phu_mau", palace: "phu_mau", branch: "ty" }]);
    expect(keys).toContain("combo.thai_duong_hinh_ky.phu_mau");
  });
});

describe("parseKbBody", () => {
  it("tách đoạn và phần in đậm", () => {
    expect(parseKbBody("**Tính chất:** A b.\n\n**Thuận lợi:** C")).toEqual([
      [{ bold: true, text: "Tính chất:" }, { bold: false, text: " A b." }],
      [{ bold: true, text: "Thuận lợi:" }, { bold: false, text: " C" }],
    ]);
  });
});

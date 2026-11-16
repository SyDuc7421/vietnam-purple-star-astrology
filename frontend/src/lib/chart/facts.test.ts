import { describe, expect, it } from "vitest";
import { periodInfo, monthlyByBranch, yearlyTransformations, palaceFacts, palacesFromLife, quickSummary, trineOf } from "./facts";
import { MOCK_CHART } from "./mock";
import type { Chart } from "./types";

const ids = (stars: { id: string }[]) => stars.map((s) => s.id);

describe("trineOf", () => {
  it("tam hợp ±4 và xung chiếu +6", () => {
    expect(trineOf("than")).toEqual({ trine: ["ty", "thin"], opposite: "dan" });
    expect(trineOf("hoi")).toEqual({ trine: ["mao", "mui"], opposite: "ti" });
  });
});

describe("palacesFromLife", () => {
  it("12 cung theo thứ tự Mệnh → Huynh Đệ", () => {
    expect(palacesFromLife(MOCK_CHART).map((p) => p.name)).toEqual([
      "menh", "phu_mau", "phuc_duc", "dien_trach", "quan_loc", "no_boc",
      "thien_di", "tat_ach", "tai_bach", "tu_tuc", "phu_the", "huynh_de",
    ]);
  });
});

describe("palaceFacts", () => {
  it("tách chính tinh, sao tốt, sao xấu (không gồm sao lưu niên)", () => {
    const f = palaceFacts(MOCK_CHART, "than");
    expect(ids(f.majors)).toEqual(["that_sat"]);
    expect(ids(f.good)).toEqual(["thien_ma", "thien_y", "luu_nien_van_tinh"]);
    expect(ids(f.bad)).toEqual(["thien_dieu", "co_than", "tieu_hao", "tang_mon"]);
    expect(f.flowing.map((s) => s.id)).toEqual(["thien_ma", "tang_mon"]);
  });

  it("tam phương tứ chính kèm vai trò", () => {
    const f = palaceFacts(MOCK_CHART, "than");
    expect(f.trinePalaces.map((t) => [t.role, t.palace.name])).toEqual([
      ["trine", "quan_loc"],
      ["trine", "tai_bach"],
      ["opposite", "thien_di"],
    ]);
  });

  it("sát tinh trong tam phương tứ chính (gồm chính cung)", () => {
    const f = palaceFacts(MOCK_CHART, "than");
    expect(f.maleficConvergence.map((s) => [s.star.id, s.branch])).toEqual([
      ["dia_kiep", "ty"],
      ["da_la", "thin"],
      ["linh_tinh", "dan"],
      ["hoa_tinh", "dan"],
    ]);
  });

  it("Tứ Hóa nằm trong cung", () => {
    expect(ids(palaceFacts(MOCK_CHART, "dau").transformations)).toEqual(["hoa_khoa", "hoa_loc"]);
    expect(palaceFacts(MOCK_CHART, "than").transformations).toEqual([]);
  });

  it("Tuần / Triệt án ngữ", () => {
    expect(palaceFacts(MOCK_CHART, "mao").voids).toEqual(["tuan"]);
    expect(palaceFacts(MOCK_CHART, "ti").voids).toEqual(["triet"]);
    expect(palaceFacts(MOCK_CHART, "than").voids).toEqual([]);
  });

  it("Vô Chính Diệu mượn chính tinh cung xung chiếu", () => {
    const chart: Chart = {
      ...MOCK_CHART,
      palaces: MOCK_CHART.palaces.map((p) => (p.branch === "than" ? { ...p, stars: p.stars.filter((s) => s.kind !== "main") } : p)),
    };
    const f = palaceFacts(chart, "than");
    expect(f.majors).toEqual([]);
    expect(f.noMainStar).toEqual({ from: "dan", stars: MOCK_CHART.palaces.find((p) => p.branch === "dan")!.stars.filter((s) => s.kind === "main") });
    expect(palaceFacts(MOCK_CHART, "than").noMainStar).toBeNull();
  });

  it("khoảng tuổi đại hạn 10 năm", () => {
    expect(palaceFacts(MOCK_CHART, "than").decade).toEqual([6, 15]);
  });
});

describe("quickSummary", () => {
  it("tóm tắt nhanh theo SPEC §2 (rule-based)", () => {
    expect(quickSummary(MOCK_CHART)).toEqual({
      life: { branch: "than", stem: "binh", majors: MOCK_CHART.palaces.find((p) => p.branch === "than")!.stars.filter((s) => s.kind === "main") },
      body: { branch: "tuat", palace: "phuc_duc" },
      cuc: "hoa_luc_cuc",
      nayin: "thien_ha_thuy",
      lifeRuler: "pha_quan",
      bodyRuler: "hoa_tinh",
      yinYang: "duong_nam",
      yinYangHarmony: "concordant",
    });
  });
});

describe("periodInfo", () => {
  it("tuổi âm, đại hạn hiện tại, tiểu hạn năm xem", () => {
    // Fixture: năm âm 2026, năm xem 2026 → 1 tuổi, chưa vào đại hạn đầu (Mệnh khởi 6)
    expect(periodInfo(MOCK_CHART)).toEqual({ age: 1, decade: null, minorLimit: { branch: "thin", yearBranch: "ngo" } });
    const later = { ...MOCK_CHART, center: { ...MOCK_CHART.center, view_year: 2035 } };
    // 10 tuổi → đại hạn Mệnh (6–15); năm Ất Mão → tiểu hạn cung có tiểu hạn Mão
    expect(periodInfo(later)).toEqual({ age: 10, decade: { branch: "than", range: [6, 15] }, minorLimit: { branch: "suu", yearBranch: "mao" } });
  });
});

describe("monthlyByBranch, yearlyTransformations", () => {
  it("tháng Giêng tại lưu Đẩu Quân, mỗi cung một tháng", () => {
    // Fixture: sinh tháng 8 giờ Sửu (1), năm xem 2026 Bính Ngọ: Ngọ − 7 + 1 = Tý là tháng Giêng
    const months = monthlyByBranch(MOCK_CHART);
    expect(months.ty).toEqual([1]);
    expect(months.suu).toEqual([2]);
    expect(months.hoi).toEqual([12]);
    expect(Object.keys(months)).toHaveLength(12);
  });

  it("Lưu Tứ Hóa năm Bính: Đồng, Cơ, Xương, Liêm ở cung sao gốc", () => {
    const yearly = yearlyTransformations(MOCK_CHART);
    const where = (id: string) => MOCK_CHART.palaces.find((p) => p.stars.some((s) => s.id === id && !s.flowing))!.branch;
    expect(yearly[where("thien_dong")]).toContainEqual({ label: "Lưu Lộc", star: "thien_dong" });
    expect(yearly[where("liem_trinh")]).toContainEqual({ label: "Lưu Kỵ", star: "liem_trinh" });
    expect(Object.values(yearly).flat()).toHaveLength(4);
  });
});

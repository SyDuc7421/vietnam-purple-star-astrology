import { describe, expect, it } from "vitest";
import { hanInfo, luuNguyet, luuTuHoa, palaceFacts, palacesFromMenh, quickSummary, tamPhuong } from "./facts";
import { MOCK_CHART } from "./mock";
import type { Chart } from "./types";

const ids = (stars: { id: string }[]) => stars.map((s) => s.id);

describe("tamPhuong", () => {
  it("tam hợp ±4 và xung chiếu +6", () => {
    expect(tamPhuong("than")).toEqual({ tamHop: ["ty", "thin"], xung: "dan" });
    expect(tamPhuong("hoi")).toEqual({ tamHop: ["mao", "mui"], xung: "ti" });
  });
});

describe("palacesFromMenh", () => {
  it("12 cung theo thứ tự Mệnh → Huynh Đệ", () => {
    expect(palacesFromMenh(MOCK_CHART).map((p) => p.name)).toEqual([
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
    expect(f.tamPhuong.map((t) => [t.role, t.palace.name])).toEqual([
      ["tam_hop", "quan_loc"],
      ["tam_hop", "tai_bach"],
      ["xung_chieu", "thien_di"],
    ]);
  });

  it("sát tinh trong tam phương tứ chính (gồm chính cung)", () => {
    const f = palaceFacts(MOCK_CHART, "than");
    expect(f.satHoi.map((s) => [s.star.id, s.branch])).toEqual([
      ["dia_kiep", "ty"],
      ["da_la", "thin"],
      ["linh_tinh", "dan"],
      ["hoa_tinh", "dan"],
    ]);
  });

  it("Tứ Hóa nằm trong cung", () => {
    expect(ids(palaceFacts(MOCK_CHART, "dau").tuHoa)).toEqual(["hoa_khoa", "hoa_loc"]);
    expect(palaceFacts(MOCK_CHART, "than").tuHoa).toEqual([]);
  });

  it("Tuần / Triệt án ngữ", () => {
    expect(palaceFacts(MOCK_CHART, "mao").tuanTriet).toEqual(["tuan"]);
    expect(palaceFacts(MOCK_CHART, "ti").tuanTriet).toEqual(["triet"]);
    expect(palaceFacts(MOCK_CHART, "than").tuanTriet).toEqual([]);
  });

  it("Vô Chính Diệu mượn chính tinh cung xung chiếu", () => {
    const chart: Chart = {
      ...MOCK_CHART,
      palaces: MOCK_CHART.palaces.map((p) => (p.branch === "than" ? { ...p, stars: p.stars.filter((s) => s.kind !== "main") } : p)),
    };
    const f = palaceFacts(chart, "than");
    expect(f.majors).toEqual([]);
    expect(f.vcd).toEqual({ from: "dan", stars: MOCK_CHART.palaces.find((p) => p.branch === "dan")!.stars.filter((s) => s.kind === "main") });
    expect(palaceFacts(MOCK_CHART, "than").vcd).toBeNull();
  });

  it("khoảng tuổi đại hạn 10 năm", () => {
    expect(palaceFacts(MOCK_CHART, "than").daiHan).toEqual([6, 15]);
  });
});

describe("quickSummary", () => {
  it("tóm tắt nhanh theo SPEC §2 (rule-based)", () => {
    expect(quickSummary(MOCK_CHART)).toEqual({
      menh: { branch: "than", stem: "binh", majors: MOCK_CHART.palaces.find((p) => p.branch === "than")!.stars.filter((s) => s.kind === "main") },
      than: { branch: "tuat", palace: "phuc_duc" },
      cuc: "hoa_luc_cuc",
      banMenh: "thien_ha_thuy",
      menhChu: "pha_quan",
      thanChu: "hoa_tinh",
      amDuong: "duong_nam",
      thuanNghich: "concordant",
    });
  });
});

describe("hanInfo", () => {
  it("tuổi âm, đại hạn hiện tại, tiểu hạn năm xem", () => {
    // Fixture: năm âm 2026, năm xem 2026 → 1 tuổi, chưa vào đại hạn đầu (Mệnh khởi 6)
    expect(hanInfo(MOCK_CHART)).toEqual({ age: 1, daiHan: null, tieuHan: { branch: "thin", yearBranch: "ngo" } });
    const later = { ...MOCK_CHART, center: { ...MOCK_CHART.center, view_year: 2035 } };
    // 10 tuổi → đại hạn Mệnh (6–15); năm Ất Mão → tiểu hạn cung có tiểu hạn Mão
    expect(hanInfo(later)).toEqual({ age: 10, daiHan: { branch: "than", range: [6, 15] }, tieuHan: { branch: "suu", yearBranch: "mao" } });
  });
});

describe("luuNguyet, luuTuHoa", () => {
  it("tháng Giêng tại lưu Đẩu Quân, mỗi cung một tháng", () => {
    // Fixture: sinh tháng 8 giờ Sửu (1), năm xem 2026 Bính Ngọ: Ngọ − 7 + 1 = Tý là tháng Giêng
    const months = luuNguyet(MOCK_CHART);
    expect(months.ty).toEqual([1]);
    expect(months.suu).toEqual([2]);
    expect(months.hoi).toEqual([12]);
    expect(Object.keys(months)).toHaveLength(12);
  });

  it("Lưu Tứ Hóa năm Bính: Đồng, Cơ, Xương, Liêm ở cung sao gốc", () => {
    const hoa = luuTuHoa(MOCK_CHART);
    const where = (id: string) => MOCK_CHART.palaces.find((p) => p.stars.some((s) => s.id === id && !s.flowing))!.branch;
    expect(hoa[where("thien_dong")]).toContainEqual({ hoa: "Lưu Lộc", star: "thien_dong" });
    expect(hoa[where("liem_trinh")]).toContainEqual({ hoa: "Lưu Kỵ", star: "liem_trinh" });
    expect(Object.values(hoa).flat()).toHaveLength(4);
  });
});

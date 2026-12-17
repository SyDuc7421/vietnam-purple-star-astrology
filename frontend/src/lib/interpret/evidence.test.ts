import { describe, expect, it } from "vitest";
import { factEvidence, kbEvidence } from "./evidence";

describe("factEvidence", () => {
  it("fact tổng hợp của cung có nhãn đọc được", () => {
    expect(factEvidence("f.menh.minor_stars")).toEqual({ id: "f.menh.minor_stars", label: "Phụ tinh Mệnh", palace: "menh" });
    expect(factEvidence("f.tai_bach.trine").label).toBe("Tam phương Tài Bạch");
  });

  it("fact hạn và Lưu Tứ Hóa", () => {
    expect(factEvidence("f.period.current_decade").label).toBe("Đại hạn");
    expect(factEvidence("f.period.yearly_transformation.ky")).toEqual({ id: "f.period.yearly_transformation.ky", label: "Lưu Hóa Kỵ", palace: null });
    expect(factEvidence("f.period.monthly.7").label).toBe("Tháng 7");
    expect(factEvidence("f.period.decade.tai_bach")).toEqual({ id: "f.period.decade.tai_bach", label: "Đại hạn Tài Bạch", palace: "tai_bach" });
  });
});

describe("kbEvidence", () => {
  it("KB thông lệ nghề nghiệp và vùng cơ thể có nhãn đọc được", () => {
    expect(kbEvidence("career.vu_khuc")).toEqual({ id: "career.vu_khuc", label: "Nghề hợp Vũ Khúc", palace: null });
    expect(kbEvidence("period_star.tu_vi").label).toBe("Tử Vi vào hạn");
    expect(kbEvidence("base.life_ruler.loc_ton").label).toBe("Mệnh chủ Lộc Tồn");
    expect(kbEvidence("base.menh_cuc.cuc_sinh_menh").label).toBe("Sinh khắc Mệnh, Cục");
    expect(kbEvidence("body.kinh_duong")).toEqual({ id: "body.kinh_duong", label: "Kình Dương ở Tật Ách", palace: "tat_ach" });
  });

  it("tổ hợp sao có nhãn đọc được và trỏ đúng cung", () => {
    expect(kbEvidence("combo.thai_duong_hinh_ky.phu_mau")).toEqual({
      id: "combo.thai_duong_hinh_ky.phu_mau",
      label: "Thái Dương + Thiên Hình, Hóa Kỵ · Phụ Mẫu",
      palace: "phu_mau",
    });
  });
});

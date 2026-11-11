import { describe, expect, it } from "vitest";
import { factEvidence, kbEvidence } from "./evidence";

describe("factEvidence", () => {
  it("fact tổng hợp của cung có nhãn đọc được", () => {
    expect(factEvidence("f.menh.phu_tinh")).toEqual({ id: "f.menh.phu_tinh", label: "Phụ tinh Mệnh", palace: "menh" });
    expect(factEvidence("f.tai_bach.tam_phuong").label).toBe("Tam phương Tài Bạch");
  });

  it("fact hạn và Lưu Tứ Hóa", () => {
    expect(factEvidence("f.han.dai_han_hien_tai").label).toBe("Đại hạn");
    expect(factEvidence("f.han.luu_tu_hoa.ky")).toEqual({ id: "f.han.luu_tu_hoa.ky", label: "Lưu Hóa Kỵ", palace: null });
    expect(factEvidence("f.han.luu_nguyet.7").label).toBe("Tháng 7");
    expect(factEvidence("f.han.dai_han.tai_bach")).toEqual({ id: "f.han.dai_han.tai_bach", label: "Đại hạn Tài Bạch", palace: "tai_bach" });
  });
});

describe("kbEvidence", () => {
  it("KB thông lệ nghề nghiệp và vùng cơ thể có nhãn đọc được", () => {
    expect(kbEvidence("nghe.vu_khuc")).toEqual({ id: "nghe.vu_khuc", label: "Nghề hợp Vũ Khúc", palace: null });
    expect(kbEvidence("han_sao.tu_vi").label).toBe("Tử Vi vào hạn");
    expect(kbEvidence("than_the.kinh_duong")).toEqual({ id: "than_the.kinh_duong", label: "Kình Dương ở Tật Ách", palace: "tat_ach" });
  });

  it("tổ hợp sao có nhãn đọc được và trỏ đúng cung", () => {
    expect(kbEvidence("to_hop.thai_duong_hinh_ky.phu_mau")).toEqual({
      id: "to_hop.thai_duong_hinh_ky.phu_mau",
      label: "Thái Dương + Thiên Hình, Hóa Kỵ · Phụ Mẫu",
      palace: "phu_mau",
    });
  });
});

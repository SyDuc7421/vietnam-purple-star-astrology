import { describe, expect, it } from "vitest";
import { factEvidence, kbEvidence } from "./evidence";

describe("factEvidence", () => {
  it("fact tổng hợp của cung có nhãn đọc được", () => {
    expect(factEvidence("f.menh.phu_tinh")).toEqual({ id: "f.menh.phu_tinh", label: "Phụ tinh Mệnh", palace: "menh" });
    expect(factEvidence("f.tai_bach.tam_phuong").label).toBe("Tam phương Tài Bạch");
  });
});

describe("kbEvidence", () => {
  it("KB thông lệ nghề nghiệp và vùng cơ thể có nhãn đọc được", () => {
    expect(kbEvidence("nghe.vu_khuc")).toEqual({ id: "nghe.vu_khuc", label: "Nghề hợp Vũ Khúc", palace: null });
    expect(kbEvidence("han_sao.tu_vi").label).toBe("Tử Vi vào hạn");
    expect(kbEvidence("than_the.kinh_duong")).toEqual({ id: "than_the.kinh_duong", label: "Kình Dương ở Tật Ách", palace: "tat_ach" });
  });
});

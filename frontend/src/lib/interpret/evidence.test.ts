import { describe, expect, it } from "vitest";
import { factEvidence } from "./evidence";

describe("factEvidence", () => {
  it("fact tổng hợp của cung có nhãn đọc được", () => {
    expect(factEvidence("f.menh.phu_tinh")).toEqual({ id: "f.menh.phu_tinh", label: "Phụ tinh Mệnh", palace: "menh" });
    expect(factEvidence("f.tai_bach.tam_phuong").label).toBe("Tam phương Tài Bạch");
  });
});

import { describe, expect, it } from "vitest";
import { type ChartFormValues, formatDobInput, needsRegion, parseDob, validateChartForm } from "./input";

const TODAY = new Date(2026, 9, 21); // 21/10/2026

const valid: ChartFormValues = {
  name: "Nguyễn Văn A",
  dob: "01/10/2026",
  hour: "1",
  gender: "male",
  region: "bac",
  congViec: "",
  moiQuanHe: "",
};

describe("formatDobInput", () => {
  it("chèn dấu / khi gõ số", () => {
    expect(formatDobInput("0")).toBe("0");
    expect(formatDobInput("011")).toBe("01/1");
    expect(formatDobInput("01102026")).toBe("01/10/2026");
  });

  it("bỏ ký tự không phải số và cắt quá 8 số", () => {
    expect(formatDobInput("01-10-2026999")).toBe("01/10/2026");
  });
});

describe("parseDob", () => {
  it("trả ISO cho ngày hợp lệ", () => {
    expect(parseDob("01/10/2026", TODAY)).toEqual({ ok: true, iso: "2026-10-01", year: 2026 });
  });

  it("nhận 29/02 năm nhuận", () => {
    expect(parseDob("29/02/2000", TODAY)).toMatchObject({ ok: true, iso: "2000-02-29" });
  });

  it.each([
    ["", "Nhập ngày sinh."],
    ["1/10/2026", "Ngày sinh theo dạng dd/mm/yyyy."],
    ["31/04/2020", "Ngày không tồn tại."],
    ["29/02/2023", "Ngày không tồn tại."],
    ["00/01/2020", "Ngày không tồn tại."],
    ["31/12/1899", "Năm sinh phải từ 1900."],
    ["22/10/2026", "Ngày sinh không được ở tương lai."],
  ])("%s → %s", (input, error) => {
    expect(parseDob(input, TODAY)).toEqual({ ok: false, error });
  });

  it("nhận đúng hôm nay", () => {
    expect(parseDob("21/10/2026", TODAY)).toMatchObject({ ok: true });
  });
});

describe("needsRegion", () => {
  it("chỉ hỏi nơi sinh khi năm sinh < 1976 (SPEC §5.2)", () => {
    expect(needsRegion(1975)).toBe(true);
    expect(needsRegion(1976)).toBe(false);
  });
});

describe("validateChartForm", () => {
  it("dựng URL /la-so theo SPEC §2", () => {
    expect(validateChartForm(valid, TODAY)).toEqual({
      ok: true,
      href: "/la-so?name=Nguy%E1%BB%85n+V%C4%83n+A&dob=2026-10-01&hour=1&gender=male",
    });
  });

  it("thêm region khi năm sinh < 1976 và các trường tùy chọn khi có", () => {
    const res = validateChartForm(
      { ...valid, dob: "30/01/1968", region: "nam", congViec: " Kỹ sư ", moiQuanHe: "da_ket_hon" },
      TODAY
    );
    expect(res.ok && new URLSearchParams(res.href.split("?")[1]).toString()).toBe(
      "name=Nguy%E1%BB%85n+V%C4%83n+A&dob=1968-01-30&hour=1&gender=male&region=nam&cong_viec=K%E1%BB%B9+s%C6%B0&moi_quan_he=da_ket_hon"
    );
  });

  it("trả lỗi từng trường bắt buộc", () => {
    expect(validateChartForm({ ...valid, name: "  ", dob: "", hour: "", gender: "" }, TODAY)).toEqual({
      ok: false,
      errors: {
        name: "Nhập họ tên.",
        dob: "Nhập ngày sinh.",
        hour: "Chọn giờ sinh.",
        gender: "Chọn giới tính.",
      },
    });
  });
});

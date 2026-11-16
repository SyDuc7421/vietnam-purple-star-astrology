import { describe, expect, it } from "vitest";
import { type ChartFormValues, chartHref, formatDobInput, needsRegion, parseChartQuery, parseDob, queryToFormValues, validateChartForm } from "./input";

const TODAY = new Date(2026, 9, 21); // 21/10/2026

const valid: ChartFormValues = {
  name: "Nguyễn Văn A",
  dob: "01/10/2026",
  hour: "1",
  gender: "male",
  region: "north",
  occupation: "",
  relationship: "",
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
  it("dựng URL /chart theo SPEC §2", () => {
    expect(validateChartForm(valid, TODAY)).toEqual({
      ok: true,
      href: "/chart?name=Nguy%E1%BB%85n+V%C4%83n+A&dob=2026-10-01&hour=1&gender=male",
    });
  });

  it("thêm region khi năm sinh < 1976 và các trường tùy chọn khi có", () => {
    const res = validateChartForm(
      { ...valid, dob: "30/01/1968", region: "south", occupation: " Kỹ sư ", relationship: "da_ket_hon" },
      TODAY
    );
    expect(res.ok && new URLSearchParams(res.href.split("?")[1]).toString()).toBe(
      "name=Nguy%E1%BB%85n+V%C4%83n+A&dob=1968-01-30&hour=1&gender=male&region=south&occupation=K%E1%BB%B9+s%C6%B0&relationship=da_ket_hon"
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

describe("parseChartQuery / chartHref", () => {
  it("đọc lại đúng query do form dựng", () => {
    const res = validateChartForm({ ...valid, dob: "30/01/1968", region: "south", occupation: "Kỹ sư" }, TODAY);
    if (!res.ok) throw new Error("form phải hợp lệ");
    const query = parseChartQuery(new URLSearchParams(res.href.split("?")[1]));
    expect(query).toEqual({ name: "Nguyễn Văn A", dob: "1968-01-30", hour: 1, gender: "male", region: "south", occupation: "Kỹ sư" });
    expect(chartHref(query!)).toBe(res.href);
  });

  it.each([
    ["thiếu tên", "dob=2000-01-01&hour=1&gender=male"],
    ["ngày sai", "name=A&dob=2000-02-30&hour=1&gender=male"],
    ["giờ ngoài 0..11", "name=A&dob=2000-01-01&hour=12&gender=male"],
    ["giới tính lạ", "name=A&dob=2000-01-01&hour=1&gender=x"],
    ["region lạ", "name=A&dob=1960-01-01&hour=1&gender=male&region=trung"],
  ])("trả null khi %s", (_, qs) => {
    expect(parseChartQuery(new URLSearchParams(qs))).toBeNull();
  });
});

describe("Tý muộn", () => {
  it("form chọn Tý muộn → hour=0&late_rat_hour=1", () => {
    const res = validateChartForm({ ...valid, hour: "late_rat_hour" }, TODAY);
    expect(res.ok && res.href).toBe("/chart?name=Nguy%E1%BB%85n+V%C4%83n+A&dob=2026-10-01&hour=0&gender=male&late_rat_hour=1");
  });

  it("đọc lại late_rat_hour từ URL", () => {
    expect(parseChartQuery(new URLSearchParams("name=A&dob=2000-01-01&hour=0&gender=male&late_rat_hour=1"))).toEqual({
      name: "A",
      dob: "2000-01-01",
      hour: 0,
      gender: "male",
      late_rat_hour: true,
    });
  });

  it("late_rat_hour chỉ hợp lệ với giờ Tý", () => {
    expect(parseChartQuery(new URLSearchParams("name=A&dob=2000-01-01&hour=3&gender=male&late_rat_hour=1"))).toBeNull();
  });
});

describe("queryToFormValues", () => {
  it("điền lại form từ URL để sửa khi lỗi", () => {
    expect(
      queryToFormValues({ name: "A", dob: "1968-01-30", hour: 0, gender: "female", region: "south", late_rat_hour: true, occupation: "Kỹ sư" })
    ).toEqual({ name: "A", dob: "30/01/1968", hour: "late_rat_hour", gender: "female", region: "south", occupation: "Kỹ sư", relationship: "" });
  });
});

describe("query cũ (trước decision 012)", () => {
  it("nhận query cũ region=bac|nam, ty_muon=1", () => {
    expect(parseChartQuery(new URLSearchParams("name=A&dob=1960-01-01&hour=0&gender=male&region=nam&ty_muon=1"))).toEqual({
      name: "A",
      dob: "1960-01-01",
      hour: 0,
      gender: "male",
      region: "south",
      late_rat_hour: true,
    });
    expect(parseChartQuery(new URLSearchParams("name=A&dob=1960-01-01&hour=1&gender=male&region=bac"))?.region).toBe("north");
  });

  it("nhận query cũ cong_viec, moi_quan_he", () => {
    const q = parseChartQuery(new URLSearchParams("name=A&dob=2000-01-01&hour=1&gender=male&cong_viec=K%E1%BB%B9+s%C6%B0&moi_quan_he=da_ket_hon"));
    expect(q).toMatchObject({ occupation: "Kỹ sư", relationship: "da_ket_hon" });
  });
});

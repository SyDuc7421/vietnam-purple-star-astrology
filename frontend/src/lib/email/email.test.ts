import { describe, expect, it } from "vitest";
import { chartEmail } from "./report";
import { isEmail } from "./send";

const base = {
  name: "Nguyễn <b>An</b>",
  solar: "1990-05-17",
  link: "https://tuvi.example/chart?name=An&dob=1990-05-17&hour=3&gender=male",
  summary: [["Mệnh", "Giáp Dần · Tử Vi (Miếu)"]] as [string, string][],
  patterns: ["Tử Phủ Đồng Cung"],
  readings: [],
};

describe("email lá số", () => {
  it("tiêu đề có tên và ngày sinh; HTML thoát ký tự của tên", () => {
    const m = chartEmail(base);
    expect(m.subject).toBe("Lá số Tử Vi của Nguyễn <b>An</b> (17/05/1990)");
    expect(m.html).toContain("Nguyễn &lt;b&gt;An&lt;/b&gt;");
    expect(m.html).not.toContain("<b>An</b>");
    expect(m.html).toContain('href="https://tuvi.example/chart?name=An&amp;dob=1990-05-17&amp;hour=3&amp;gender=male"');
    expect(m.text).toContain(`Mở lại lá số: ${base.link}`);
    expect(m.text).toContain("Cách cục: Tử Phủ Đồng Cung");
  });

  it("tên dài, xuống dòng: gộp khoảng trắng, cắt 60 ký tự", () => {
    expect(chartEmail({ ...base, name: "A\r\nB" }).subject).toBe("Lá số Tử Vi của A B (17/05/1990)");
    expect(chartEmail({ ...base, name: "x".repeat(100) }).subject).toContain(`${"x".repeat(60)} (`);
  });

  it("có luận giải: in tiêu đề, đoạn, câu tóm tắt và ghi chú nguồn", () => {
    const output = { section: "overview", paragraphs: [{ heading: "Tính cách", text: "Điềm tĩnh & chắc chắn.", claims: [] }], co_thu: [], summary_one_line: "Vững vàng." };
    const m = chartEmail({ ...base, readings: [{ title: "Tổng quan", output }] });
    expect(m.html).toContain("Điềm tĩnh &amp; chắc chắn.");
    expect(m.text).toMatch(/TỔNG QUAN\n\nTính cách\nĐiềm tĩnh & chắc chắn\.\n\nVững vàng\./);
    expect(m.text).toContain("Luận giải do AI viết");
    expect(chartEmail(base).text).toContain("Mở link trên để xem luận giải chi tiết.");
  });

  it("kiểm địa chỉ email", () => {
    expect(isEmail("an@vidu.com")).toBe(true);
    expect(isEmail("an.nguyen+tuvi@mail.vidu.vn")).toBe(true);
    for (const bad of ["", "an", "an@vidu", "an @vidu.com", "a@b.c", "<x>@vidu.com", `${"a".repeat(250)}@vidu.com`]) expect(isEmail(bad)).toBe(false);
  });
});

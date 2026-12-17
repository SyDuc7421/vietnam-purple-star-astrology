import { describe, expect, it } from "vitest";
import { generalReadings, pdfTitle, readingTitle, type Reading } from "./print";

const reading = (section: Reading["section"], question?: string): Reading => ({
  section,
  question,
  state: { status: "done", paragraphs: [], summary: null, verseEntries: [], source: "ai", error: null },
});

describe("bản in lá số", () => {
  it("tên file giữ dấu tiếng Việt, bỏ ký tự không hợp lệ", () => {
    expect(pdfTitle("Nguyễn Văn A/B: C", "1994-04-23")).toBe("Lá số Tử Vi - Nguyễn Văn A B C - 23-04-1994");
    expect(pdfTitle("  ", "1994-04-23")).toBe("Lá số Tử Vi - 23-04-1994");
  });

  it("luận giải chung theo thứ tự tab, không lẫn luận giải cung, giữ thứ tự câu hỏi", () => {
    const list = [reading("ask", "Một?"), reading("palace.menh"), reading("topic.health"), reading("ask", "Hai?"), reading("overview")];
    expect(generalReadings(list).map((r) => readingTitle(r, 2026))).toEqual(["Tổng quan", "Sức khỏe", "Hỏi thêm: Một?", "Hỏi thêm: Hai?"]);
  });
});

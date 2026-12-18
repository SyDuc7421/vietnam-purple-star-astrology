import { describe, expect, it } from "vitest";
import type { InterpretState } from "@/hooks/use-interpretation";
import { chatHistory, type Turn } from "./chat";
import { buildUserPrompt } from "./prompt";
import { cleanHistory, MAX_ANSWER_LENGTH, MAX_HISTORY_TURNS, type InterpretContext } from "./types";

const done = (summary: string, text: string): InterpretState => ({
  status: "done",
  paragraphs: [{ heading: "Trả lời", text, claims: [] }],
  summary,
  verseEntries: [],
  source: "ai",
  error: null,
});
const turn = (id: number, result: InterpretState | null): Turn => ({ id, question: `Câu ${id}?`, history: [], result });

describe("hỏi đáp nối tiếp", () => {
  it("lịch sử chỉ lấy lượt đã xong, câu trả lời = tóm tắt + đoạn Trả lời", () => {
    const err: InterpretState = { ...done("", ""), status: "error", error: "lỗi" };
    const kb: InterpretState = { ...done("Chưa trả lời được.", "Tóm lược"), source: "fallback" };
    expect(chatHistory([turn(0, done("Nên giữ việc.", "Quan Lộc chưa thuận.")), turn(1, err), turn(2, null), turn(3, kb)])).toEqual([
      { question: "Câu 0?", answer: "Nên giữ việc. Quan Lộc chưa thuận." },
    ]);
  });

  it("chỉ giữ các lượt cuối", () => {
    const turns = Array.from({ length: 7 }, (_, i) => turn(i, done(`Đáp ${i}.`, "")));
    expect(chatHistory(turns).map((t) => t.question)).toEqual(["Câu 3?", "Câu 4?", "Câu 5?", "Câu 6?"]);
  });

  it("server lọc lịch sử client gửi: sai dạng bỏ, cắt độ dài, giữ lượt cuối", () => {
    expect(cleanHistory("x")).toEqual([]);
    expect(cleanHistory([{ question: "a" }, null, { question: 1, answer: "b" }])).toEqual([]);
    const long = cleanHistory([{ question: " Hỏi   gì ", answer: "x".repeat(2000) }]);
    expect(long).toEqual([{ question: "Hỏi gì", answer: "x".repeat(MAX_ANSWER_LENGTH) }]);
    const many = cleanHistory(Array.from({ length: 9 }, (_, i) => ({ question: `q${i}`, answer: "a" })));
    expect(many).toHaveLength(MAX_HISTORY_TURNS);
    expect(many[0].question).toBe("q5");
  });

  it("lịch sử đi vào viewer.history, không có thì không có khóa", () => {
    const ctx = { section: "ask", focus: { palace: "menh" }, subject: { gender: "male", age: 30, view_year: 2026 }, facts: [], matches: [], kb: [], verses: [], glossary: [] } as unknown as InterpretContext;
    const history = [{ question: "Có nên đổi việc?", answer: "Chưa nên." }];
    expect(JSON.parse(buildUserPrompt(ctx, { question: "Khi nào?", history })).viewer.history).toEqual(history);
    expect(JSON.parse(buildUserPrompt(ctx, { question: "Khi nào?", history: [] })).viewer).not.toHaveProperty("history");
  });
});

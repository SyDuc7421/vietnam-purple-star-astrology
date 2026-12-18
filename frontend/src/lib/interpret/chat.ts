// Hỏi đáp nối tiếp về lá số (section "ask")
import type { InterpretState } from "@/hooks/use-interpretation";
import { type ChatTurn, MAX_HISTORY_TURNS } from "./types";

/** Một lượt hỏi: history là các lượt trước, chốt lúc gửi câu hỏi; result có khi lượt xong (hoặc lỗi). */
export type Turn = { id: number; question: string; history: ChatTurn[]; result: InterpretState | null };

/** Lịch sử gửi kèm lượt mới: các lượt AI đã trả lời, câu trả lời = câu tóm tắt + đoạn "Trả lời". Bản tóm lược KB (fallback) không phải câu trả lời nên bỏ. */
export function chatHistory(turns: Turn[]): ChatTurn[] {
  return turns
    .flatMap(({ question, result }) => {
      if (result?.status !== "done" || result.source === "fallback") return [];
      const answer = [result.summary, result.paragraphs[0]?.text].filter(Boolean).join(" ");
      return answer ? [{ question, answer }] : [];
    })
    .slice(-MAX_HISTORY_TURNS);
}

// Những chuyện người xem lá số hay hỏi: công việc, tiền bạc, tình duyên, gia đạo, sức khỏe, thời điểm
export const STARTERS = [
  "Công việc năm nay có thuận không, có nên đổi việc?",
  "Tiền bạc năm nay ra sao, nên giữ hay nên đầu tư?",
  "Chuyện tình cảm, hôn nhân sắp tới thế nào?",
  "Tôi có hợp tự kinh doanh hay làm công ăn lương?",
  "Sức khỏe cần giữ gìn điều gì?",
  "Con cái, gia đình có điều gì cần để ý?",
];

// Hỏi tiếp sau một câu trả lời: thời điểm, cách làm, điều tránh, căn cứ
export const FOLLOW_UPS = ["Khi nào là thời điểm thuận nhất?", "Nên làm gì để việc này thuận hơn?", "Điều gì cần tránh?", "Vì sao lá số cho thấy như vậy?"];

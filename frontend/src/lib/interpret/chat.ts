import type { InterpretState } from "@/hooks/use-interpretation";
import { type ChatTurn, MAX_HISTORY_TURNS } from "./types";

export type Turn = { id: number; question: string; history: ChatTurn[]; result: InterpretState | null };

export function chatHistory(turns: Turn[]): ChatTurn[] {
  return turns
    .flatMap(({ question, result }) => {
      if (result?.status !== "done" || result.source === "fallback") return [];
      const answer = [result.summary, result.paragraphs[0]?.text].filter(Boolean).join(" ");
      return answer ? [{ question, answer }] : [];
    })
    .slice(-MAX_HISTORY_TURNS);
}

export const STARTERS = [
  "Công việc năm nay có thuận không, có nên đổi việc?",
  "Tiền bạc năm nay ra sao, nên giữ hay nên đầu tư?",
  "Chuyện tình cảm, hôn nhân sắp tới thế nào?",
  "Tôi có hợp tự kinh doanh hay làm công ăn lương?",
  "Sức khỏe cần giữ gìn điều gì?",
  "Con cái, gia đình có điều gì cần để ý?",
];

export const FOLLOW_UPS = ["Khi nào là thời điểm thuận nhất?", "Nên làm gì để việc này thuận hơn?", "Điều gì cần tránh?", "Vì sao lá số cho thấy như vậy?"];

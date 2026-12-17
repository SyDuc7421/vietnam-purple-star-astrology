// Bản in / xuất PDF của lá số (DESIGN.md §9)
import type { InterpretState } from "@/hooks/use-interpretation";
import { TOPIC_IDS, TOPIC_LABEL, type SectionId } from "@/lib/interpret/types";

/** Một phần luận giải đã xong trên trang, giữ lại để đưa vào bản in. */
export type Reading = { section: SectionId; question?: string; state: InterpretState };

/** Tên file PDF gợi ý: trình duyệt lấy từ document.title, bỏ ký tự không hợp lệ trong tên file. */
export function pdfTitle(name: string, solar: string): string {
  const clean = name.replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim();
  return ["Lá số Tử Vi", clean, solar.split("-").reverse().join("-")].filter(Boolean).join(" - ");
}

const ORDER: SectionId[] = ["overview", "current_decade", "yearly", "monthly", ...TOPIC_IDS.map((t) => `topic.${t}` as const), "ask"];

/** Luận giải chung theo thứ tự tab trên trang; luận giải từng cung in kèm cung đó. */
export function generalReadings(readings: Reading[]): Reading[] {
  return readings.filter((r) => ORDER.includes(r.section)).sort((a, b) => ORDER.indexOf(a.section) - ORDER.indexOf(b.section));
}

export function readingTitle({ section, question }: Reading, viewYear: number): string {
  if (section === "ask") return `Hỏi thêm: ${question}`;
  if (section.startsWith("topic.")) return TOPIC_LABEL[section.slice(6) as (typeof TOPIC_IDS)[number]];
  if (section === "overview") return "Tổng quan";
  if (section === "current_decade") return "Đại hạn";
  if (section === "yearly") return `Năm ${viewYear}`;
  if (section === "monthly") return `Từng tháng năm ${viewYear}`;
  return "Luận giải AI";
}

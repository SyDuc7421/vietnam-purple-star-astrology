import type { Metadata } from "next";
import { SavedChartList } from "@/components/saved-chart-list";

export const metadata: Metadata = { title: "Lá số đã lưu" };

export default function SavedChartsPage() {
  return (
    <section className="mx-auto max-w-3xl space-y-4 px-4 py-8 md:px-6">
      <h1 className="font-serif text-h1 font-bold">Lá số đã lưu</h1>
      <p className="text-ui text-ink-soft">Chỉ lưu trên trình duyệt này, không gửi lên máy chủ.</p>
      <SavedChartList />
    </section>
  );
}

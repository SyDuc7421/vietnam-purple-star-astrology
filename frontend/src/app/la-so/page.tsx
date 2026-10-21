import type { Metadata } from "next";
import { ChartView } from "@/components/chart/chart-view";
import { MOCK_CHART } from "@/lib/chart/mock";

export const metadata: Metadata = { title: "Lá số" };

export default function ChartPage() {
  return (
    <section className="mx-auto max-w-[1440px] space-y-4 px-4 py-8 md:px-6">
      <h1 className="font-serif text-h1 font-bold">Lá số</h1>
      {/* TODO(M1): thay MOCK_CHART bằng /api/chart theo query trên URL — SPEC §2 */}
      <p className="text-ui text-ink-soft">Dữ liệu mẫu, chưa nối engine.</p>
      <ChartView chart={MOCK_CHART} />
      {/* TODO(M2): tóm tắt nhanh — SPEC §2 */}
    </section>
  );
}

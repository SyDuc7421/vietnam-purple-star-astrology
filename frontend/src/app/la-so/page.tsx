import type { Metadata } from "next";
import { Suspense } from "react";
import { ChartView } from "@/components/chart/chart-view";
import { QuickSummary } from "@/components/chart/quick-summary";
import { SaveChartButton } from "@/components/chart/save-chart-button";
import { MOCK_CHART } from "@/lib/chart/mock";

export const metadata: Metadata = { title: "Lá số" };

export default function ChartPage() {
  return (
    <section className="mx-auto max-w-[1072px] space-y-6 px-4 py-8 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-h1 font-bold">Lá số</h1>
        {/* useSearchParams cần Suspense khi prerender */}
        <Suspense>
          <SaveChartButton />
        </Suspense>
      </div>
      {/* TODO(M1): thay MOCK_CHART bằng /api/chart theo query trên URL — SPEC §2 */}
      <p className="text-ui text-ink-soft">Dữ liệu mẫu, chưa nối engine.</p>
      <QuickSummary chart={MOCK_CHART} />
      <ChartView chart={MOCK_CHART} />
    </section>
  );
}

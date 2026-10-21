import type { Metadata } from "next";
import { ChartBoard } from "@/components/chart/chart-board";
import { MOCK_CHART } from "@/lib/chart/mock";

export const metadata: Metadata = { title: "Lá số" };

export default function ChartPage() {
  return (
    <section className="mx-auto max-w-[960px] space-y-4 px-4 py-8 md:px-6">
      <h1 className="font-serif text-h1 font-bold">Lá số</h1>
      {/* TODO(M1): thay MOCK_CHART bằng /api/chart theo query trên URL — SPEC §2 */}
      <p className="text-ui text-ink-soft">Dữ liệu mẫu, chưa nối engine.</p>
      <ChartBoard chart={MOCK_CHART} />
      {/* TODO(M2): tóm tắt nhanh + panel cung — SPEC §3.4 */}
    </section>
  );
}

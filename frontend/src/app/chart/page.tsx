import type { Metadata } from "next";
import { Suspense } from "react";
import { ChartError } from "@/components/chart/chart-error";
import { ChartSkeleton } from "@/components/chart/chart-skeleton";
import { ChartView } from "@/components/chart/chart-view";
import { QuickSummary } from "@/components/chart/quick-summary";
import { SaveChartButton } from "@/components/chart/save-chart-button";
import { fetchChart, fetchFacts, fetchKb } from "@/lib/chart/engine";
import { chartHref, parseChartQuery, queryToFormValues } from "@/lib/chart/input";
import { kbKeysFor } from "@/lib/chart/kb";
import { emailEnabled } from "@/lib/email/send";

export const metadata: Metadata = { title: "Lá số" };

export default function ChartPage({ searchParams }: PageProps<"/chart">) {
  return (
    <section className="mx-auto max-w-[1072px] space-y-6 px-4 py-8 md:px-6 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <h1 className="font-serif text-h1 font-bold">Lá số</h1>
        {/* useSearchParams cần Suspense khi prerender */}
        <Suspense>
          <SaveChartButton />
        </Suspense>
      </div>
      {/* URL là nguồn sự thật (SPEC §2); đọc searchParams trong Suspense (cacheComponents) */}
      <Suspense fallback={<ChartSkeleton />}>
        <ChartResult searchParams={searchParams} />
      </Suspense>
    </section>
  );
}

async function ChartResult({ searchParams }: Pick<PageProps<"/chart">, "searchParams">) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(await searchParams)) {
    if (typeof v === "string") params.set(k, v);
  }
  const query = parseChartQuery(params);
  if (!query) {
    return <ChartError title="Chưa có thông tin lá số" message="Nhập ngày giờ sinh để lập lá số." />;
  }

  const [result, facts] = await Promise.all([fetchChart(query), fetchFacts(query)]);
  if (!result.ok) {
    return <ChartError title="Không lập được lá số" message={result.error.message} initial={queryToFormValues(query)} />;
  }
  // Facts lỗi vẫn hiện lá số; phần cách cục báo không tải được
  const matches = facts.ok ? facts.data.matches : null;
  const combos = facts.ok ? facts.data.combos ?? [] : null;
  // Nội dung knowledge base cho toàn bộ cung + cách cục của lá số, tra một lần (SPEC §7.1)
  const kb = await fetchKb(kbKeysFor(result.data, matches, combos));
  return (
    <>
      <div className="print:hidden">
        <QuickSummary chart={result.data} matches={matches} />
      </div>
      <ChartView
        chart={result.data}
        name={query.name}
        matches={matches}
        combos={combos}
        kb={kb.ok ? kb.data.entries : null}
        input={chartHref(query).split("?")[1]}
        emailEnabled={emailEnabled()}
      />
    </>
  );
}

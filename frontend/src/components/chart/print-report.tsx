"use client";

import { PrinterIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChartBoard } from "@/components/chart/chart-board";
import { EmailChart } from "@/components/chart/email-chart";
import { SOURCE_NOTE } from "@/components/chart/interpretation";
import { PalacePanel } from "@/components/chart/palace-panel";
import { QuickSummary } from "@/components/chart/quick-summary";
import { PublishReadingContext } from "@/components/chart/readings-context";
import { Button } from "@/components/ui/button";
import { palacesFromLife } from "@/lib/chart/facts";
import type { KbMap } from "@/lib/chart/kb";
import { generalReadings, pdfTitle, readingTitle, type Reading } from "@/lib/chart/print";
import type { Chart, ComboMatch, RuleMatch } from "@/lib/chart/types";
import { paragraphEvidence } from "@/lib/interpret/evidence";

type ReportData = {
  chart: Chart;
  name: string;
  matches: RuleMatch[] | null;
  combos: ComboMatch[] | null;
  kb: KbMap | null;
};

const ignore = () => {};

/**
 * Xuất PDF qua hộp thoại in của trình duyệt (DESIGN.md §9). Bản in chỉ dựng lúc in (`beforeprint`,
 * nên Ctrl/Cmd+P cũng ra cùng bản) và chỉ gồm luận giải AI đã xong trên trang, không gọi AI thêm.
 */
export function PrintableChart({
  children,
  input,
  emailEnabled,
  ...data
}: ReportData & { input: string; emailEnabled: boolean; children: React.ReactNode }) {
  const done = useRef(new Map<string, Reading>());
  const [readings, setReadings] = useState<Reading[] | null>(null); // null: không in
  const publish = useCallback((r: Reading) => void done.current.set(`${input}|${r.section}|${r.question ?? ""}`, r), [input]);
  const fileTitle = pdfTitle(data.name, data.chart.center.solar);

  useEffect(() => {
    let pageTitle: string | null = null;
    const before = () => {
      pageTitle ??= document.title;
      document.title = fileTitle;
      const current = [...done.current].filter(([key]) => key.startsWith(`${input}|`)).map(([, r]) => r);
      flushSync(() => setReadings(current));
    };
    const after = () => {
      if (pageTitle !== null) document.title = pageTitle;
      pageTitle = null;
      setReadings(null);
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, [fileTitle, input]);

  return (
    <PublishReadingContext value={publish}>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <p className="text-caption text-ink-soft">PDF gồm bàn lá số, 12 cung và các phần luận giải AI đã mở bên dưới.</p>
        <div className="flex flex-wrap gap-2">
          {emailEnabled && <EmailChart input={input} />}
          <Button variant="outline" onClick={() => window.print()}>
            <PrinterIcon />
            Xuất PDF
          </Button>
        </div>
      </div>
      <div className="print:hidden">{children}</div>
      {readings && <PrintReport {...data} readings={readings} />}
    </PublishReadingContext>
  );
}

function PrintReport({ chart, name, matches, combos, kb, readings }: ReportData & { readings: Reading[] }) {
  const general = generalReadings(readings);
  return (
    <div className="print-report hidden print:block">
      {/* 176mm: bàn lá số (tỉ lệ 3:4) vừa một trang, cả khổ A4 lẫn Letter */}
      <div className="mx-auto w-[176mm] max-w-full">
        <ChartBoard chart={chart} name={name} selected={chart.center.life_branch} onSelect={ignore} />
      </div>

      <div className="break-before-page space-y-6">
        <h2 className="font-serif text-h2 font-bold">Tóm tắt</h2>
        <QuickSummary chart={chart} matches={matches} />
      </div>

      {general.length > 0 && (
        <section className="mt-8 space-y-6">
          <h2 className="font-serif text-h2 font-bold">Luận giải</h2>
          {general.map((r) => (
            <PrintReading key={`${r.section}|${r.question ?? ""}`} reading={r} viewYear={chart.center.view_year} />
          ))}
        </section>
      )}

      {palacesFromLife(chart).map((p) => {
        const reading = readings.find((r) => r.section === `palace.${p.name}`);
        return (
          <section key={p.branch} className="break-before-page space-y-4">
            <PalacePanel chart={chart} matches={matches} combos={combos} kb={kb} branch={p.branch} />
            {reading && <PrintReading reading={reading} viewYear={chart.center.view_year} />}
          </section>
        );
      })}

      <p className="mt-8 border-t border-wood pt-3 text-caption text-ink-soft">Nội dung mang tính tham khảo, không thay thế tư vấn chuyên môn.</p>
    </div>
  );
}

function PrintReading({ reading, viewYear }: { reading: Reading; viewYear: number }) {
  const { paragraphs, verseEntries, summary, source } = reading.state;
  return (
    <section className="space-y-3 border-t border-wood pt-4">
      <h3 className="font-serif text-h3 font-semibold text-cinnabar-text">{readingTitle(reading, viewYear)}</h3>
      {summary && <p className="font-medium">{summary}</p>}
      {paragraphs.map((p, i) => {
        const evidence = paragraphEvidence(p.claims);
        return (
          <div key={i} className="space-y-1">
            {p.heading && <h4 className="font-serif font-semibold">{p.heading}</h4>}
            <p className="font-reading text-body">{p.text}</p>
            {evidence.length > 0 && <p className="text-caption text-ink-soft">Căn cứ: {evidence.map((e) => e.label).join(" · ")}</p>}
          </div>
        );
      })}
      {verseEntries.length > 0 && <h4 className="font-serif font-semibold">Cổ thư luận</h4>}
      {verseEntries.map((v) => (
        <figure key={v.id} className="space-y-1">
          <blockquote className="border-l-2 border-gilt pl-4 font-serif italic whitespace-pre-line">{v.text}</blockquote>
          <figcaption className="pl-4 text-caption text-ink-soft">— {v.source}</figcaption>
          <p className="font-reading text-body">{v.explanation}</p>
        </figure>
      ))}
      {source && <p className="text-caption text-ink-soft italic">{SOURCE_NOTE[source]}</p>}
    </section>
  );
}

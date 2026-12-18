import { summaryRows } from "@/lib/chart/facts";
import { patternLabel } from "@/lib/chart/labels";
import type { Chart, RuleMatch } from "@/lib/chart/types";

/** Tóm tắt nhanh đầu trang lá số (SPEC §2): rule-based, không gọi AI. */
export function QuickSummary({ chart, matches }: { chart: Chart; matches: RuleMatch[] | null }) {
  const items: [string, React.ReactNode][] = [
    ...summaryRows(chart),
    [
      "Cách cục",
      matches === null ? (
        <span key="cc" className="text-ink-soft italic">Không tải được</span>
      ) : matches.length ? (
        matches.map((m) => patternLabel(m.rule_id)).join(" · ")
      ) : (
        <span key="cc" className="text-ink-soft">Không có cách cục nổi bật</span>
      ),
    ],
  ];

  return (
    <section aria-label="Tóm tắt nhanh" className="rounded-[var(--radius)] border border-wood bg-card px-5 py-4">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([label, value]) => (
          <div key={label}>
            <dt className="text-caption font-medium tracking-wide text-gilt-text uppercase">{label}</dt>
            <dd className="text-ui">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

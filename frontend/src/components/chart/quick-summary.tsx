import { periodInfo, quickSummary } from "@/lib/chart/facts";
import { BRANCH_LABEL, BRIGHTNESS_LABEL, MISC_LABEL, PALACE_LABEL, STAR_LABEL, STEM_LABEL, patternLabel, starLabel } from "@/lib/chart/labels";
import type { Chart, RuleMatch } from "@/lib/chart/types";

/** Tóm tắt nhanh đầu trang lá số (SPEC §2): rule-based, không gọi AI. */
export function QuickSummary({ chart, matches }: { chart: Chart; matches: RuleMatch[] | null }) {
  const s = quickSummary(chart);
  const majors = s.life.majors.length
    ? s.life.majors.map((st) => `${starLabel(st)}${st.brightness ? ` (${BRIGHTNESS_LABEL[st.brightness].name})` : ""}`).join(", ")
    : "Vô Chính Diệu";

  const items: [string, React.ReactNode][] = [
    ["Mệnh", `${STEM_LABEL[s.life.stem]} ${BRANCH_LABEL[s.life.branch]} · ${majors}`],
    ["Thân cư", `${PALACE_LABEL[s.body.palace]} (${BRANCH_LABEL[s.body.branch]})`],
    ["Cục · Bản mệnh", `${MISC_LABEL[s.cuc]} · ${MISC_LABEL[s.nayin]}`],
    ["Mệnh chủ · Thân chủ", `${STAR_LABEL[s.lifeRuler]} · ${STAR_LABEL[s.bodyRuler]}`],
    ["Âm Dương", `${MISC_LABEL[s.yinYang]} · ${MISC_LABEL[s.yinYangHarmony]}`],
    [
      `Hạn năm ${chart.center.view_year}`,
      (() => {
        const period = periodInfo(chart);
        const name = (b: string) => PALACE_LABEL[chart.palaces.find((p) => p.branch === b)!.name];
        const decadeText = period.decade ? `Đại hạn ${name(period.decade.branch)} (${period.decade.range[0]}–${period.decade.range[1]})` : "Chưa vào đại hạn đầu";
        return `${period.age} tuổi · ${decadeText} · Tiểu hạn ${name(period.minorLimit.branch)}`;
      })(),
    ],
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

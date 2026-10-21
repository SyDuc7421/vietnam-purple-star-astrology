import { quickSummary } from "@/lib/chart/facts";
import { BRANCH_LABEL, BRIGHTNESS_LABEL, MISC_LABEL, PALACE_LABEL, STAR_LABEL, STEM_LABEL, starLabel } from "@/lib/chart/labels";
import type { Chart } from "@/lib/chart/types";

/** Tóm tắt nhanh đầu trang lá số (SPEC §2): rule-based, không gọi AI. */
export function QuickSummary({ chart }: { chart: Chart }) {
  const s = quickSummary(chart);
  const majors = s.menh.majors.length
    ? s.menh.majors.map((st) => `${starLabel(st)}${st.brightness ? ` (${BRIGHTNESS_LABEL[st.brightness].name})` : ""}`).join(", ")
    : "Vô Chính Diệu";

  const items: [string, React.ReactNode][] = [
    ["Mệnh", `${STEM_LABEL[s.menh.stem]} ${BRANCH_LABEL[s.menh.branch]} · ${majors}`],
    ["Thân cư", `${PALACE_LABEL[s.than.palace]} (${BRANCH_LABEL[s.than.branch]})`],
    ["Cục · Bản mệnh", `${MISC_LABEL[s.cuc]} · ${MISC_LABEL[s.banMenh]}`],
    ["Mệnh chủ · Thân chủ", `${STAR_LABEL[s.menhChu]} · ${STAR_LABEL[s.thanChu]}`],
    ["Âm Dương", `${MISC_LABEL[s.amDuong]} · ${MISC_LABEL[s.thuanNghich]}`],
    ["Cách cục", <span key="cc" className="text-ink-soft italic">Chưa có (cần rule engine, M3)</span>],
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

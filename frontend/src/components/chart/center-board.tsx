import { BRANCH_LABEL, MISC_LABEL, PALACE_LABEL, STAR_LABEL, stemBranchLabel } from "@/lib/chart/labels";
import type { Chart } from "@/lib/chart/types";

/** Ô 2×2 giữa bàn lá số (SPEC §3.3, DESIGN.md §7). */
export function CenterBoard({ chart, name }: { chart: Chart; name: string }) {
  const board = chart.center;
  const { input } = chart.meta;
  const [y, m, d] = board.solar.split("-");
  const bodyPalace = chart.palaces.find((p) => p.branch === board.body_branch);

  const rows: [string, string][] = [
    ["Dương lịch", `${d}/${m}/${y}`],
    ["Âm lịch", `${board.lunar.d}/${board.lunar.m}${board.lunar.leap ? " (nhuận)" : ""}/${board.lunar.y}`],
    ["Năm", stemBranchLabel(board.stem_branch.year)],
    ["Tháng", stemBranchLabel(board.stem_branch.month)],
    ["Ngày", stemBranchLabel(board.stem_branch.day)],
    ["Giờ", `${stemBranchLabel(board.stem_branch.hour)}${input.late_rat_hour ? " (Tý muộn)" : ""}`],
    ["Âm Dương", MISC_LABEL[board.yin_yang]],
    ["Năm xem", String(board.view_year)],
    ["Bản mệnh", MISC_LABEL[board.nayin]],
    ["Cục", MISC_LABEL[board.cuc.id]],
    ["Mệnh chủ", STAR_LABEL[board.life_ruler]],
    ["Thân chủ", STAR_LABEL[board.body_ruler]],
    ["Thân cư", bodyPalace ? `${PALACE_LABEL[bodyPalace.name]} (${BRANCH_LABEL[board.body_branch]})` : BRANCH_LABEL[board.body_branch]],
    ["Lý", MISC_LABEL[board.yin_yang_harmony]],
  ];

  return (
    <div className="relative col-span-2 col-start-2 row-span-2 row-start-2 flex flex-col items-center justify-center px-[1.5em] py-[1em]">
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gilt opacity-[0.12] mask-[url(/assets/profile-bg.svg)] mask-size-[100%_100%] mask-no-repeat"
      />
      <h2 className="relative text-center font-serif text-[2em] leading-tight font-bold text-gilt-text">{name}</h2>
      <p className="relative mt-[0.2em] text-[1em] text-ink-soft">{input.gender === "male" ? "Nam" : "Nữ"} · lá số Tử Vi</p>
      <dl className="relative mt-[1em] grid w-full grid-cols-2 gap-x-[1.25em] gap-y-[0.55em]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-col">
            <dt className="text-[0.8em] font-medium tracking-wide text-gilt-text uppercase">{label}</dt>
            <dd className="text-[1.1em] leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

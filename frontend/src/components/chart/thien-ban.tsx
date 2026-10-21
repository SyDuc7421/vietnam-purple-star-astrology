import { BRANCH_LABEL, MISC_LABEL, PALACE_LABEL, STAR_LABEL, canChiLabel } from "@/lib/chart/labels";
import type { Chart } from "@/lib/chart/types";

/** Ô 2×2 giữa bàn lá số (SPEC §3.3, DESIGN.md §7). */
export function ThienBan({ chart, name }: { chart: Chart; name: string }) {
  const tb = chart.thien_ban;
  const { input } = chart.meta;
  const [y, m, d] = tb.solar.split("-");
  const thanPalace = chart.palaces.find((p) => p.branch === tb.cung_than);

  const rows: [string, string][] = [
    ["Dương lịch", `${d}/${m}/${y}`],
    ["Âm lịch", `${tb.lunar.d}/${tb.lunar.m}${tb.lunar.leap ? " (nhuận)" : ""}/${tb.lunar.y}`],
    ["Năm", canChiLabel(tb.can_chi.year)],
    ["Tháng", canChiLabel(tb.can_chi.month)],
    ["Ngày", canChiLabel(tb.can_chi.day)],
    ["Giờ", `${canChiLabel(tb.can_chi.hour)}${input.ty_muon ? " (Tý muộn)" : ""}`],
    ["Âm Dương", MISC_LABEL[tb.am_duong]],
    ["Năm xem", String(tb.view_year)],
    ["Bản mệnh", MISC_LABEL[tb.ban_menh]],
    ["Cục", MISC_LABEL[tb.cuc.id]],
    ["Mệnh chủ", STAR_LABEL[tb.menh_chu]],
    ["Thân chủ", STAR_LABEL[tb.than_chu]],
    ["Thân cư", thanPalace ? `${PALACE_LABEL[thanPalace.name]} (${BRANCH_LABEL[tb.cung_than]})` : BRANCH_LABEL[tb.cung_than]],
    ["Lý", MISC_LABEL[tb.thuan_nghich]],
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

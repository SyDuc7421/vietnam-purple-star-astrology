import { ZodiacMark } from "@/components/ornaments/zodiac-mark";
import {
  BRANCH_LABEL,
  BRIGHTNESS_LABEL,
  ELEMENT_LABEL,
  PALACE_LABEL,
  STEM_LABEL,
  LIFE_STAGE_LABEL,
  starLabel,
  stemShort,
} from "@/lib/chart/labels";
import type { Element, Palace, Star } from "@/lib/chart/types";
import { cn } from "@/lib/utils";

const ELEMENT_CLASS: Record<Element, string> = {
  kim: "text-el-kim",
  moc: "text-el-moc",
  thuy: "text-el-thuy",
  hoa: "text-el-hoa",
  tho: "text-el-tho",
};

export type PalaceState = "default" | "selected" | "tam-phuong";

export function StarName({ star }: { star: Star }) {
  return (
    <span className={cn(ELEMENT_CLASS[star.element], star.flowing && "italic")} title={`Hành ${ELEMENT_LABEL[star.element]}`}>
      {starLabel(star)}
      {star.brightness && <span className="text-[0.8em]"> ({BRIGHTNESS_LABEL[star.brightness].short})</span>}
    </span>
  );
}

function ariaLabel(palace: Palace, majors: Star[], currentDecade: boolean) {
  const name = `Cung ${PALACE_LABEL[palace.name]}${palace.is_body ? " (Thân cư)" : ""}`;
  const where = `${STEM_LABEL[palace.stem]} ${BRANCH_LABEL[palace.branch]}`;
  const stars = majors.length
    ? majors.map((s) => `${starLabel(s)}${s.brightness ? ` ${BRIGHTNESS_LABEL[s.brightness].name}` : ""}`).join(", ")
    : "Vô Chính Diệu";
  return `${name}, ${where}, ${stars}, đại hạn ${palace.decade_start}${currentDecade ? " (đang chạy)" : ""}`;
}

/** Một ô cung trên bàn lá số (SPEC §3.3, DESIGN.md §7). Kích thước theo em của board. */
export function PalaceCell({
  palace,
  state,
  currentDecade = false,
  months = [],
  yearlyTransformations = [],
  ...props
}: {
  palace: Palace;
  state: PalaceState;
  currentDecade?: boolean;
  months?: number[]; // tháng âm lịch của năm xem rơi vào cung (lưu nguyệt)
  yearlyTransformations?: string[]; // Lưu Tứ Hóa của năm xem nhập cung ("Lưu Lộc"…)
} & React.ComponentProps<"button">) {
  const majors = palace.stars.filter((s) => s.kind === "main");
  const good = palace.stars.filter((s) => s.kind === "minor" && s.polarity !== "bad");
  const bad = palace.stars.filter((s) => s.kind === "minor" && s.polarity === "bad");

  return (
    <button
      type="button"
      aria-label={ariaLabel(palace, majors, currentDecade)}
      aria-pressed={state === "selected"}
      className={cn(
        "group relative text-left outline-none focus-visible:z-10",
        state === "selected" && "z-10 drop-shadow-[0_0.25em_0.5em_color-mix(in_oklab,var(--shadow-color),transparent_70%)]"
      )}
      {...props}
    >
      {/* viền: lớp ngoài tô màu viền, lớp trong tô nền, cùng mask card-mask.svg */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 mask-[url(/assets/card-mask.svg)] mask-size-[100%_100%] mask-no-repeat",
          state === "selected" ? "bg-cinnabar" : state === "tam-phuong" ? "bg-gilt" : "bg-wood",
          "group-focus-visible:bg-cinnabar"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute mask-[url(/assets/card-mask.svg)] mask-size-[100%_100%] mask-no-repeat bg-card transition-colors group-hover:bg-[color-mix(in_oklab,var(--card),white_4%)]",
          state === "selected" ? "inset-[0.125em]" : "inset-[0.0625em]",
          "group-focus-visible:inset-[0.125em]"
        )}
      />

      <ZodiacMark branch={palace.branch} className="absolute top-1/2 left-1/2 w-[70%] -translate-1/2" />

      {palace.is_body && (
        <span className="absolute -top-[0.55em] left-1/2 z-10 -translate-x-1/2 rounded-[0.15em] border border-cinnabar bg-card px-[0.4em] text-[0.7em] leading-[1.4] font-semibold text-cinnabar-text">
          Thân
        </span>
      )}

      <span className="relative flex h-full flex-col px-[0.75em] pt-[0.6em] pb-[0.5em]">
        <span className="flex items-baseline justify-between gap-[0.25em]">
          <span className="text-[0.95em] text-ink-soft">
            {stemShort(palace.stem)}.{BRANCH_LABEL[palace.branch]}
          </span>
          <span className="text-center font-serif text-[1.3em] leading-tight font-bold whitespace-nowrap text-cinnabar-text uppercase">
            {PALACE_LABEL[palace.name]}
          </span>
          {currentDecade ? (
            <span className="rounded-[0.2em] bg-cinnabar px-[0.3em] text-[0.95em] font-semibold text-card tabular-nums" title="Đại hạn đang chạy">
              {palace.decade_start}
            </span>
          ) : (
            <span className="text-[0.95em] text-ink-soft tabular-nums">{palace.decade_start}</span>
          )}
        </span>

        <span className="mt-[0.35em] mb-[0.4em] flex min-h-[1.4em] flex-col items-center text-[1.3em] leading-[1.2] font-bold">
          {majors.length ? majors.map((s) => <StarName key={s.id} star={s} />) : <span className="text-ink-soft">VCD</span>}
        </span>

        <span className="grid grid-cols-2 gap-x-[0.5em] text-[0.95em] leading-[1.3]">
          <span className="flex flex-col">
            {good.map((s, i) => (
              <StarName key={`${s.id}-${i}`} star={s} />
            ))}
          </span>
          <span className="flex flex-col">
            {bad.map((s, i) => (
              <StarName key={`${s.id}-${i}`} star={s} />
            ))}
          </span>
        </span>

        {(months.length > 0 || yearlyTransformations.length > 0) && (
          <span className="mt-auto flex justify-between gap-[0.3em] pt-[0.2em] text-[0.85em] leading-[1.3] italic">
            <span className="text-ink-soft" title="Tháng âm lịch của năm xem rơi vào cung này">
              {months.map((m) => `T${m}`).join(" ")}
            </span>
            <span className="text-cinnabar-text" title="Lưu Tứ Hóa của năm xem">
              {yearlyTransformations.join(" ")}
            </span>
          </span>
        )}
        <span className={cn("flex justify-between pt-[0.25em] text-[1em] font-medium", !(months.length || yearlyTransformations.length) && "mt-auto")}>
          <span>{LIFE_STAGE_LABEL[palace.life_stage]}</span>
          <span className="text-ink-soft">{BRANCH_LABEL[palace.minor_limit_branch]}</span>
        </span>
      </span>
    </button>
  );
}

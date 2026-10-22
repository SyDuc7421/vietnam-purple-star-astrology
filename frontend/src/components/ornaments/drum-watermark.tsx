import { cn } from "@/lib/utils";

const DRUM_MASK = "bg-gilt mask-contain mask-center mask-no-repeat mask-[url(/assets/trong-dong-mask.svg)]";

/**
 * Mặt trống đồng làm nền Thiên bàn / hero (DESIGN.md §5). Mặc định `--gilt` 10%.
 * `trong-dong-mask.svg` là bản alpha-mask sinh từ `trong_dong_dong_son.svg`.
 */
export function DrumWatermark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("pointer-events-none block aspect-square opacity-10", DRUM_MASK, className)} />;
}

/** Spinner trống đồng quay 6s/vòng (DESIGN.md §8). */
export function DrumLoader({ label, className, iconClassName }: { label: string; className?: string; iconClassName?: string }) {
  return (
    <span role="status" className={cn("inline-flex items-center gap-3 text-ui text-ink-soft", className)}>
      <span aria-hidden="true" className={cn("block size-8 shrink-0 animate-drum-spin opacity-70", DRUM_MASK, iconClassName)} />
      <span>{label}</span>
    </span>
  );
}

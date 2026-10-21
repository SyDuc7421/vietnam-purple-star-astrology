import { cn } from "@/lib/utils";

/**
 * Mặt trống đồng làm nền Thiên bàn / hero (DESIGN.md §5). Mặc định `--gilt` 10%.
 * `trong-dong-mask.svg` là bản alpha-mask sinh từ `trong_dong_dong_son.svg`.
 */
export function DrumWatermark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none block aspect-square bg-gilt opacity-10 mask-contain mask-center mask-no-repeat mask-[url(/assets/trong-dong-mask.svg)]",
        className
      )}
    />
  );
}

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Mây cuộn (tường vân) trôi ở hero (DESIGN.md §8). Bốn dáng `public/assets/clouds/cloud-{1,2,3,4}.png`.
 */
export function Cloud({ variant, className, style }: { variant: 1 | 2 | 3 | 4; className?: string; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG trang trí, không cần tối ưu ảnh
    <img
      src={`/assets/clouds/cloud-${variant}.png`}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn("pointer-events-none absolute h-auto animate-cloud-drift opacity-50 blur-[0.5px] select-none dark:opacity-30", className)}
      style={style}
    />
  );
}

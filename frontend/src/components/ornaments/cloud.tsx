import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export function Cloud({ variant, className, style }: { variant: 1 | 2 | 3 | 4; className?: string; style?: CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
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

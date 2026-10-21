import { cn } from "@/lib/utils";

/** Ấn triện đỏ son cho Tuần / Triệt (DESIGN.md §5). `vertical` cho biên dọc giữa hai cung. */
export function SealBadge({ children, vertical, className }: { children: React.ReactNode; vertical?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-[0.15em] border border-[#fff8e7]/40 bg-cinnabar px-[0.45em] py-[0.15em] text-[0.75em] leading-none font-semibold tracking-wide text-[#fff8e7] shadow-sm outline outline-cinnabar",
        vertical && "px-[0.15em] py-[0.45em] [writing-mode:vertical-rl]",
        className
      )}
    >
      {children}
    </span>
  );
}

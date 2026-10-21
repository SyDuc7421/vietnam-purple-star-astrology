import type { Branch } from "@/lib/chart/types";
import { cn } from "@/lib/utils";

// Lá số Việt: Mão = Mèo.
const ANIMAL_BY_BRANCH: Record<Branch, string> = {
  ty: "mouse",
  suu: "buffalo",
  dan: "tiger",
  mao: "cat",
  thin: "dragon",
  ti: "snake",
  ngo: "horse",
  mui: "goat",
  than: "monkey",
  dau: "chicken",
  tuat: "dog",
  hoi: "pig",
};

/**
 * Watermark con giáp trong ô cung (DESIGN.md §5). SVG dùng làm mask nên màu
 * lấy từ `bg-*` và đổi theo theme; mặc định `--ink` 7% (≤ 12% khi dưới chữ).
 */
export function ZodiacMark({ branch, className }: { branch: Branch; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none block aspect-[213/296] bg-ink opacity-[0.07] mask-contain mask-center mask-no-repeat", className)}
      style={{ maskImage: `url(/assets/animals/${ANIMAL_BY_BRANCH[branch]}.svg)` }}
    />
  );
}

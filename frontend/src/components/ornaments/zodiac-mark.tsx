import type { Branch } from "@/lib/chart/types";
import { cn } from "@/lib/utils";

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

export function ZodiacMark({ branch, className }: { branch: Branch; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none block aspect-[213/296] bg-ink opacity-[0.07] mask-contain mask-center mask-no-repeat", className)}
      style={{ maskImage: `url(/assets/animals/${ANIMAL_BY_BRANCH[branch]}.svg)` }}
    />
  );
}

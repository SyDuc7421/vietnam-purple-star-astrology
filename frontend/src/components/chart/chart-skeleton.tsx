import { Skeleton } from "@/components/ui/skeleton";

// Vị trí 12 ô cung trên lưới 4×4 (bỏ 4 ô Thiên bàn ở giữa)
const CELLS = [0, 1, 2, 3, 4, 7, 8, 11, 12, 13, 14, 15];

/** Skeleton lúc chờ engine (SPEC §3.5): dải tóm tắt + 12 ô cung. */
export function ChartSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Đang lập lá số">
      <Skeleton className="h-28 w-full" />
      <div className="grid aspect-[1024/1356] w-full grid-cols-4 grid-rows-4 gap-[1.5%] rounded-[var(--radius)] border border-wood p-[1.5%]">
        {Array.from({ length: 16 }, (_, i) =>
          CELLS.includes(i) ? <Skeleton key={i} className="h-full w-full rounded-xl" /> : <div key={i} />
        )}
      </div>
    </div>
  );
}

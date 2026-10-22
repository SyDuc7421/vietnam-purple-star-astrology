import { DrumLoader } from "@/components/ornaments/drum-watermark";
import { Skeleton } from "@/components/ui/skeleton";


/** Skeleton lúc chờ engine (SPEC §3.5): dải tóm tắt + 12 ô cung, trống đồng quay ở chỗ Thiên bàn. */
export function ChartSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Đang lập lá số">
      <Skeleton className="h-28 w-full" />
      <div className="grid aspect-[1024/1356] w-full grid-cols-4 grid-rows-4 gap-[1.5%] rounded-[var(--radius)] border border-wood p-[1.5%]">
        {/* Thiên bàn đặt cố định ở 4 ô giữa, 12 ô cung tự xếp quanh */}
        <div className="col-span-2 col-start-2 row-span-2 row-start-2 flex items-center justify-center">
          <DrumLoader label="Đang lập lá số…" className="flex-col gap-4" iconClassName="size-[min(45vw,240px)]" />
        </div>
        {Array.from({ length: 12 }, (_, i) => (
          <Skeleton key={i} className="h-full w-full rounded-xl" />
        ))}
      </div>
    </div>
  );
}

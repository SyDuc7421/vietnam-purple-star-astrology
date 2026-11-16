"use client";

import { Trash2Icon } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSavedCharts } from "@/hooks/use-saved-charts";
import { HOURS, chartHref } from "@/lib/chart/input";

const formatDate = (iso: string) => iso.split("-").reverse().join("/");

/** Danh sách lá số đã lưu trong trình duyệt này. */
export function SavedChartList() {
  const { list, save, remove } = useSavedCharts();

  if (!list.length) {
    return (
      <div className="rounded-[var(--radius)] border border-dashed border-wood p-8 text-center">
        <p className="text-ink-soft">Chưa có lá số nào được lưu trên trình duyệt này.</p>
        <Button asChild variant="gilded" size="cta" className="mt-4">
          <Link href="/">Lập lá số</Link>
        </Button>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-wood rounded-[var(--radius)] border border-wood bg-card">
      {list.map(({ query: q, savedAt }) => {
        const href = chartHref(q);
        return (
          <li key={href} className="flex items-center gap-3 px-4 py-3">
            <Link href={href} className="min-w-0 flex-1 hover:text-cinnabar-text">
              <span className="block truncate font-serif text-lg font-semibold">{q.name}</span>
              <span className="text-ui text-ink-soft">
                {formatDate(q.dob)} · giờ {HOURS[q.hour].label}{q.late_rat_hour && " muộn"} · {q.gender === "male" ? "Nam" : "Nữ"}
                {q.region && ` · miền ${q.region === "north" ? "Bắc" : "Nam"}`}
              </span>
            </Link>
            <Button variant="ghost" size="icon" aria-label={`Xóa lá số ${q.name}`} onClick={() => {
                remove(q);
                toast(`Đã xóa lá số ${q.name}`, {
                  // lưu lại với savedAt cũ → về đúng vị trí trong danh sách
                  action: { label: "Hoàn tác", onClick: () => save(q, savedAt) },
                });
              }}>
              <Trash2Icon />
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

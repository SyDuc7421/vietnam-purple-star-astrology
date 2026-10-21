"use client";

import { BookmarkCheckIcon, BookmarkIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSavedCharts } from "@/hooks/use-saved-charts";
import { chartHref, parseChartQuery } from "@/lib/chart/input";

/** Lưu input lá số đang xem (từ URL) vào "Lá số đã lưu". */
export function SaveChartButton() {
  const query = parseChartQuery(useSearchParams());
  const { list, save } = useSavedCharts();
  if (!query) return null;

  const saved = list.some((s) => chartHref(s.query) === chartHref(query));

  return (
    <Button
      variant="outline"
      disabled={saved}
      onClick={() => {
        if (save(query)) toast.success("Đã lưu lá số", { description: "Xem lại ở mục Đã lưu." });
        else toast.error("Không lưu được", { description: "Trình duyệt đang chặn bộ nhớ cục bộ." });
      }}
    >
      {saved ? <BookmarkCheckIcon /> : <BookmarkIcon />}
      {saved ? "Đã lưu" : "Lưu lá số"}
    </Button>
  );
}

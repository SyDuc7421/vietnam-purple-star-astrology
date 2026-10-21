"use client";

import { useState, useSyncExternalStore } from "react";
import { ChartBoard } from "@/components/chart/chart-board";
import { PalaceList } from "@/components/chart/palace-list";
import { PalacePanel } from "@/components/chart/palace-panel";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BRANCH_LABEL, PALACE_LABEL } from "@/lib/chart/labels";
import type { Branch, Chart } from "@/lib/chart/types";

// xl: panel sticky bên phải; nhỏ hơn: panel mở dạng bottom sheet (DESIGN.md §9)
const DESKTOP_QUERY = "(min-width: 1280px)";

function useIsDesktop() {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(DESKTOP_QUERY);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => true
  );
}

/** Bàn lá số + panel giải thích cung; mobile có thêm tab danh sách cung. */
export function ChartView({ chart }: { chart: Chart }) {
  const [selected, setSelected] = useState<Branch>(chart.thien_ban.cung_menh);
  const [sheetOpen, setSheetOpen] = useState(false);
  const isDesktop = useIsDesktop();

  function selectFromBoard(branch: Branch) {
    setSelected(branch);
    if (!isDesktop) setSheetOpen(true);
  }

  const palace = chart.palaces.find((p) => p.branch === selected)!;
  // dưới xl board chiếm cả hàng nên giới hạn bề ngang để không quá cao
  const board = (
    <div className="mx-auto w-full max-w-[960px] xl:max-w-none">
      <ChartBoard chart={chart} selected={selected} onSelect={selectFromBoard} />
    </div>
  );

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start xl:gap-6">
      {/* < sm: tab Bàn lá số / Danh sách cung */}
      <Tabs defaultValue="board" className="sm:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="board">Bàn lá số</TabsTrigger>
          <TabsTrigger value="list">Danh sách cung</TabsTrigger>
        </TabsList>
        <TabsContent value="board">
          {board}
          <p className="mt-2 text-caption text-ink-soft">Chạm vào một cung để xem giải thích. Có thể phóng to bằng hai ngón tay.</p>
        </TabsContent>
        <TabsContent value="list">
          <PalaceList chart={chart} selected={selected} onSelect={setSelected} />
        </TabsContent>
      </Tabs>

      <div className="hidden sm:block">{board}</div>

      {isDesktop ? (
        <aside className="sticky top-4 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[var(--radius)] border border-wood bg-card p-5">
          <PalacePanel chart={chart} branch={selected} onSelect={setSelected} />
        </aside>
      ) : (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetContent side="bottom" className="max-h-[85dvh] overflow-y-auto rounded-t-xl px-5 pb-8">
            <SheetTitle className="sr-only">Cung {PALACE_LABEL[palace.name]}</SheetTitle>
            <SheetDescription className="sr-only">Giải thích cung {BRANCH_LABEL[palace.branch]}</SheetDescription>
            <div className="pt-6">
              <PalacePanel chart={chart} branch={selected} onSelect={setSelected} />
            </div>
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}

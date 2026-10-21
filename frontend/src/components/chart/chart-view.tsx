"use client";

import { useState } from "react";
import { ChartBoard } from "@/components/chart/chart-board";
import { PalaceList } from "@/components/chart/palace-list";
import { PalacePanel } from "@/components/chart/palace-panel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Branch, Chart, RuleMatch } from "@/lib/chart/types";

/** Bàn lá số ở giữa, giải thích cung đang chọn ở ngay bên dưới (DESIGN.md §9). */
export function ChartView({ chart, name, matches }: { chart: Chart; name: string; matches: RuleMatch[] | null }) {
  const [selected, setSelected] = useState<Branch>(chart.thien_ban.cung_menh);

  const board = <ChartBoard chart={chart} name={name} selected={selected} onSelect={setSelected} />;

  return (
    <div className="space-y-6">
      {/* < sm: tab Bàn lá số / Danh sách cung */}
      <Tabs defaultValue="board" className="sm:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="board">Bàn lá số</TabsTrigger>
          <TabsTrigger value="list">Danh sách cung</TabsTrigger>
        </TabsList>
        <TabsContent value="board">
          {board}
          <p className="mt-2 text-caption text-ink-soft">Chạm vào một cung, phần giải thích hiện bên dưới. Có thể phóng to bằng hai ngón tay.</p>
        </TabsContent>
        <TabsContent value="list">
          <PalaceList chart={chart} matches={matches} selected={selected} onSelect={setSelected} />
        </TabsContent>
      </Tabs>

      <div className="hidden sm:block">{board}</div>

      <section aria-label="Giải thích cung" className="rounded-[var(--radius)] border border-wood bg-card p-5 md:p-8">
        <PalacePanel chart={chart} matches={matches} branch={selected} onSelect={setSelected} />
      </section>
    </div>
  );
}

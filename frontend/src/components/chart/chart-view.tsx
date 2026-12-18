"use client";

import { useState } from "react";
import { ChartBoard } from "@/components/chart/chart-board";
import { ChartInterpretation } from "@/components/chart/interpretation";
import { PalaceList } from "@/components/chart/palace-list";
import { PalacePanel } from "@/components/chart/palace-panel";
import { PrintableChart } from "@/components/chart/print-report";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { KbMap } from "@/lib/chart/kb";
import type { Branch, Chart, RuleMatch, ComboMatch } from "@/lib/chart/types";

/** Bàn lá số ở giữa, giải thích cung đang chọn ở ngay bên dưới (DESIGN.md §9). */
export function ChartView({
  chart,
  name,
  matches,
  combos,
  kb,
  input,
  emailEnabled,
}: {
  chart: Chart;
  name: string;
  matches: RuleMatch[] | null;
  combos: ComboMatch[] | null;
  kb: KbMap | null;
  input: string; // query string /chart, gửi cho /api/interpret
  emailEnabled: boolean; // server đã cấu hình gửi email (RESEND_API_KEY, EMAIL_FROM)
}) {
  const [selected, setSelected] = useState<Branch>(chart.center.life_branch);
  // Chip căn cứ → chọn cung đó và cuộn lên bàn lá số (SPEC §3.4)
  const selectPalace = (name: string) => {
    setSelected(chart.palaces.find((p) => p.name === name)!.branch);
    document.getElementById("chart-board")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const board = <ChartBoard chart={chart} name={name} selected={selected} onSelect={setSelected} />;

  return (
    <PrintableChart chart={chart} name={name} matches={matches} combos={combos} kb={kb} input={input} emailEnabled={emailEnabled}>
      <div id="chart-board" className="scroll-mt-4 space-y-6">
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
            <PalaceList chart={chart} matches={matches} combos={combos} kb={kb} selected={selected} onSelect={setSelected} input={input} />
          </TabsContent>
        </Tabs>

        <div className="hidden sm:block">{board}</div>

        <section aria-label="Giải thích cung" className="rounded-[var(--radius)] border border-wood bg-card p-5 md:p-8">
          <PalacePanel chart={chart} matches={matches} combos={combos} kb={kb} branch={selected} onSelect={setSelected} input={input} />
        </section>

        <ChartInterpretation input={input} viewYear={chart.center.view_year} onSelectPalace={selectPalace} />
      </div>
    </PrintableChart>
  );
}

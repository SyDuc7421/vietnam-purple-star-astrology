"use client";

import { useRef, useState } from "react";
import { PalaceCell, type PalaceState } from "@/components/chart/palace-cell";
import { CenterBoard } from "@/components/chart/center-board";
import { SealBadge } from "@/components/ornaments/seal-badge";
import { periodInfo, monthlyByBranch, yearlyTransformations, trineOf } from "@/lib/chart/facts";
import type { Branch, Chart } from "@/lib/chart/types";

// Vị trí cố định của 12 địa chi trên lưới 4×4 (SPEC §3.3): [hàng, cột]
const GRID: Record<Branch, [number, number]> = {
  ti: [0, 0], ngo: [0, 1], mui: [0, 2], than: [0, 3],
  thin: [1, 0], dau: [1, 3],
  mao: [2, 0], tuat: [2, 3],
  dan: [3, 0], suu: [3, 1], ty: [3, 2], hoi: [3, 3],
};

// Hệ toạ độ của board-mask.svg (1024×1356); ô cung 237.25×320.25, khoảng cách 15
const W = 1024;
const H = 1356;
const GAP = 15;
const CELL_W = (W - 5 * GAP) / 4;
const CELL_H = (H - 5 * GAP) / 4;

function center(b: Branch) {
  const [r, c] = GRID[b];
  return { x: GAP + c * (CELL_W + GAP) + CELL_W / 2, y: GAP + r * (CELL_H + GAP) + CELL_H / 2 };
}

// Điểm giữa đường biên chung của hai cung kề nhau
function boundary(a: Branch, b: Branch) {
  const [ra, ca] = GRID[a];
  const [rb, cb] = GRID[b];
  const ca_ = center(a);
  if (ra === rb) {
    return { x: GAP + Math.max(ca, cb) * (CELL_W + GAP) - GAP / 2, y: ca_.y, vertical: true };
  }
  return { x: ca_.x, y: GAP + Math.max(ra, rb) * (CELL_H + GAP) - GAP / 2, vertical: false };
}

const pct = (v: number, total: number) => `${(v / total) * 100}%`;

const BRANCH_AT = new Map(Object.entries(GRID).map(([b, [r, c]]) => [`${r},${c}`, b as Branch]));
const MOVES: Record<string, [number, number]> = {
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
};

/** Bàn lá số 12 cung, tỉ lệ 3:4, scale theo bề ngang container (DESIGN.md §7). */
export function ChartBoard({
  chart,
  name,
  selected,
  onSelect,
}: {
  chart: Chart;
  name: string;
  selected: Branch;
  onSelect: (branch: Branch) => void;
}) {
  const [showLines, setShowLines] = useState(true);
  const refs = useRef(new Map<Branch, HTMLButtonElement>());

  const { trine, opposite } = trineOf(selected);
  const related = new Set<Branch>([...trine, opposite]);
  // Đại hạn đang chạy theo năm xem (tuổi âm)
  const decadeBranch = periodInfo(chart).decade?.branch;
  // Tháng âm lịch và Lưu Tứ Hóa của năm xem theo cung (cùng quy ước engine facts.py)
  const months = monthlyByBranch(chart);
  const yearlyByBranch = yearlyTransformations(chart);

  function onKeyDown(e: React.KeyboardEvent, from: Branch) {
    const move = MOVES[e.key];
    if (!move) return;
    e.preventDefault();
    let [r, c] = GRID[from];
    // bỏ qua Thiên bàn ở giữa
    for (;;) {
      r += move[0];
      c += move[1];
      if (r < 0 || r > 3 || c < 0 || c > 3) return;
      const next = BRANCH_AT.get(`${r},${c}`);
      if (next) {
        onSelect(next);
        refs.current.get(next)?.focus();
        return;
      }
    }
  }

  const sel = center(selected);
  const { tuan, triet } = chart.center;
  // Tuần và Triệt có thể án cùng một cặp cung (vd năm Giáp Tuất: Thân–Dậu) → gộp một ấn
  const samePair = [...tuan].sort().join() === [...triet].sort().join();
  const seals = samePair
    ? [{ label: "Tuần · Triệt", pair: tuan }]
    : [
        { label: "Tuần", pair: tuan },
        { label: "Triệt", pair: triet },
      ];

  return (
    <div className="space-y-3">
      <label className="flex items-center gap-2 text-ui text-ink-soft print:hidden">
        <input
          type="checkbox"
          checked={showLines}
          onChange={(e) => setShowLines(e.target.checked)}
          className="size-4 accent-cinnabar"
        />
        Đường nối tam phương tứ chính
      </label>

      <div className="@container w-full">
        <div className="relative aspect-[1024/1356] font-sans text-ink" style={{ fontSize: "1.5625cqw" }}>
          {/* khung board-mask.svg: lớp viền kim nhũ + lớp nền giấy */}
          <span aria-hidden="true" className="absolute inset-0 bg-gilt mask-[url(/assets/board-mask.svg)] mask-size-[100%_100%] mask-no-repeat" />
          <span aria-hidden="true" className="absolute inset-[0.125em] bg-paper mask-[url(/assets/board-mask.svg)] mask-size-[100%_100%] mask-no-repeat" />

          {showLines && (
            <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full text-gilt print:hidden">
              {[...trine, opposite].map((b) => {
                const p = center(b);
                return (
                  <line
                    key={b}
                    x1={sel.x}
                    y1={sel.y}
                    x2={p.x}
                    y2={p.y}
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeDasharray={b === opposite ? "6 5" : undefined}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
              <polygon
                points={[selected, ...trine].map((b) => `${center(b).x},${center(b).y}`).join(" ")}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}

          <div role="group" aria-label="Bàn lá số 12 cung" className="relative grid size-full grid-cols-4 grid-rows-4 gap-[0.9375em] p-[0.9375em]">
            <CenterBoard chart={chart} name={name} />
            {chart.palaces.map((p) => {
              const [r, c] = GRID[p.branch];
              const state: PalaceState = p.branch === selected ? "selected" : related.has(p.branch) ? "tam-phuong" : "default";
              return (
                <PalaceCell
                  key={p.branch}
                  ref={(el) => {
                    if (el) refs.current.set(p.branch, el);
                  }}
                  palace={p}
                  state={state}
                  currentDecade={p.branch === decadeBranch}
                  months={months[p.branch]}
                  yearlyTransformations={yearlyByBranch[p.branch]?.map((h) => h.label)}
                  tabIndex={p.branch === selected ? 0 : -1}
                  style={{ gridRow: r + 1, gridColumn: c + 1 }}
                  onClick={() => onSelect(p.branch)}
                  onKeyDown={(e) => onKeyDown(e, p.branch)}
                />
              );
            })}
          </div>

          {seals.map(({ label, pair }) => {
            const pos = boundary(pair[0], pair[1]);
            return (
              <span
                key={label}
                className="absolute z-20 -translate-1/2"
                style={{ left: pct(pos.x, W), top: pct(pos.y, H) }}
              >
                <SealBadge vertical={pos.vertical}>{label}</SealBadge>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

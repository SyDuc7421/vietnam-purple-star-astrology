"use client";

import { useSyncExternalStore } from "react";
import type { ChartQuery } from "@/lib/chart/input";
import { type SavedChart, readSaved, removeSaved, saveChart } from "@/lib/chart/saved";

// Báo cho các component trong cùng tab; sự kiện "storage" chỉ bắn ở tab khác
const CHANGE_EVENT = "tuvi:saved-charts-change";
const EMPTY: SavedChart[] = [];

let cache: { raw: string | null; list: SavedChart[] } = { raw: null, list: EMPTY };

function storage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function getSnapshot() {
  const s = storage();
  if (!s) return EMPTY;
  let raw: string | null;
  try {
    raw = s.getItem("tuvi:saved-charts");
  } catch {
    return EMPTY;
  }
  // useSyncExternalStore cần cùng tham chiếu khi dữ liệu không đổi
  if (raw !== cache.raw) cache = { raw, list: readSaved(s) };
  return cache.list;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function useSavedCharts() {
  const list = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  function mutate(fn: (s: Storage) => void) {
    const s = storage();
    if (!s) return false;
    fn(s);
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  }

  return {
    list,
    save: (q: ChartQuery, savedAt?: string) => mutate((s) => saveChart(q, s, savedAt)),
    remove: (q: ChartQuery) => mutate((s) => removeSaved(q, s)),
  };
}

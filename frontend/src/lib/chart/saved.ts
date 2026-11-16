import { type ChartQuery, chartHref, parseChartQuery } from "./input";

// "Lá số đã lưu" trong localStorage của trình duyệt (SPEC §2), không cần tài khoản.

const KEY = "tuvi:saved-charts";

type StorageLike = Pick<Storage, "getItem" | "setItem">;

export type SavedChart = { query: ChartQuery; savedAt: string };

const identity = (q: ChartQuery) => chartHref(q);

export function readSaved(storage: StorageLike): SavedChart[] {
  try {
    const raw: unknown = JSON.parse(storage.getItem(KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    // kiểm lại từng mục bằng chính parser của URL
    return raw.flatMap((item) => {
      if (!item?.query || typeof item.savedAt !== "string") return [];
      // lá số lưu trước decision 012 có ty_muon thay cho late_rat_hour
      const stored = item.query.ty_muon ? { ...item.query, late_rat_hour: true } : item.query;
      const query = parseChartQuery(new URLSearchParams(chartHref(stored).split("?")[1]));
      return query ? [{ query, savedAt: item.savedAt }] : [];
    })
      // mới lưu lên đầu; hoàn tác xóa (lưu lại với savedAt cũ) trả lá số về đúng chỗ
      .sort((a, b) => b.savedAt.localeCompare(a.savedAt));
  } catch {
    return [];
  }
}

function write(storage: StorageLike, list: SavedChart[]) {
  try {
    storage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage bị chặn / đầy: bỏ qua, trang vẫn chạy
  }
}

export function saveChart(query: ChartQuery, storage: StorageLike, savedAt = new Date().toISOString()) {
  const id = identity(query);
  write(storage, [{ query, savedAt }, ...readSaved(storage).filter((s) => identity(s.query) !== id)]);
}

export function removeSaved(query: ChartQuery, storage: StorageLike) {
  const id = identity(query);
  write(storage, readSaved(storage).filter((s) => identity(s.query) !== id));
}

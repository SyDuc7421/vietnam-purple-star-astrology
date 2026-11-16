import { beforeEach, describe, expect, it } from "vitest";
import type { ChartQuery } from "./input";
import { readSaved, removeSaved, saveChart } from "./saved";

class MemoryStorage {
  data = new Map<string, string>();
  getItem = (k: string) => this.data.get(k) ?? null;
  setItem = (k: string, v: string) => void this.data.set(k, v);
}

const A: ChartQuery = { name: "A", dob: "2000-01-01", hour: 1, gender: "male" };
const B: ChartQuery = { name: "B", dob: "1968-01-30", hour: 5, gender: "female", region: "south" };

let storage: MemoryStorage;
beforeEach(() => {
  storage = new MemoryStorage();
});

describe("saved charts", () => {
  it("rỗng khi chưa lưu", () => {
    expect(readSaved(storage)).toEqual([]);
  });

  it("lưu mới nhất lên đầu, không trùng lá số", () => {
    saveChart(A, storage, "2026-10-22T01:00:00.000Z");
    saveChart(B, storage, "2026-10-22T02:00:00.000Z");
    saveChart(A, storage, "2026-10-22T03:00:00.000Z");
    expect(readSaved(storage)).toEqual([
      { query: A, savedAt: "2026-10-22T03:00:00.000Z" },
      { query: B, savedAt: "2026-10-22T02:00:00.000Z" },
    ]);
  });

  it("xóa theo lá số", () => {
    saveChart(A, storage, "2026-10-22T01:00:00.000Z");
    saveChart(B, storage, "2026-10-22T02:00:00.000Z");
    removeSaved(A, storage);
    expect(readSaved(storage).map((s) => s.query.name)).toEqual(["B"]);
  });

  it("hoàn tác xóa: lưu lại với savedAt cũ thì về đúng vị trí", () => {
    saveChart(A, storage, "2026-10-22T01:00:00.000Z");
    saveChart(B, storage, "2026-10-22T02:00:00.000Z");
    removeSaved(B, storage);
    saveChart(B, storage, "2026-10-22T02:00:00.000Z");
    removeSaved(A, storage);
    saveChart(A, storage, "2026-10-22T01:00:00.000Z");
    expect(readSaved(storage).map((s) => s.query.name)).toEqual(["B", "A"]);
  });

  it("bỏ qua dữ liệu hỏng", () => {
    storage.setItem("tuvi:saved-charts", "{not json");
    expect(readSaved(storage)).toEqual([]);
    storage.setItem("tuvi:saved-charts", JSON.stringify([{ query: { name: "" }, savedAt: "x" }, { query: A, savedAt: "y" }]));
    expect(readSaved(storage)).toEqual([{ query: A, savedAt: "y" }]);
  });

  it("không ném lỗi khi storage không dùng được", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readSaved(broken)).toEqual([]);
    expect(() => saveChart(A, broken)).not.toThrow();
  });
});

describe("lá số lưu trước decision 012", () => {
  it("lá số lưu với query cũ vẫn đọc được", () => {
    const old = { name: "C", dob: "1968-01-30", hour: 0, gender: "male", region: "nam", ty_muon: true };
    storage.setItem("tuvi:saved-charts", JSON.stringify([{ query: old, savedAt: "2026-01-01T00:00:00.000Z" }]));
    expect(readSaved(storage)).toEqual([
      {
        query: { name: "C", dob: "1968-01-30", hour: 0, gender: "male", region: "south", late_rat_hour: true },
        savedAt: "2026-01-01T00:00:00.000Z",
      },
    ]);
  });
});

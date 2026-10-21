// Gọi engine service (SPEC §4, §8). Chỉ dùng phía server.
import type { ChartQuery } from "./input";
import type { Chart, FactsResult } from "./types";

const ENGINE_URL = process.env.ENGINE_URL ?? "http://127.0.0.1:8000";

export type EngineError = { code: string; message: string };
export type EngineResult<T> = { ok: true; data: T } | { ok: false; status: number; error: EngineError };

async function post<T>(path: string, q: ChartQuery): Promise<EngineResult<T>> {
  // Không gửi họ tên, công việc, mối quan hệ sang engine (SPEC §9)
  const body = { dob: q.dob, hour: q.hour, gender: q.gender, region: q.region ?? "bac", ty_muon: q.ty_muon ?? false };
  let res: Response;
  try {
    res = await fetch(`${ENGINE_URL}${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    return { ok: false, status: 503, error: { code: "ENGINE_UNAVAILABLE", message: "Không kết nối được máy tính lá số." } };
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || !json) {
    return { ok: false, status: res.status, error: json?.error ?? { code: "ENGINE_ERROR", message: "Máy tính lá số trả lỗi." } };
  }
  return { ok: true, data: json as T };
}

export const fetchChart = (q: ChartQuery) => post<Chart>("/v1/chart", q);
// FactSheet + cách cục khớp (SPEC §6)
export const fetchFacts = (q: ChartQuery) => post<FactsResult>("/v1/facts", q);

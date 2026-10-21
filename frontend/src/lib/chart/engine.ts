// Gọi engine service (SPEC §4, §8). Chỉ dùng phía server.
import type { ChartQuery } from "./input";
import type { Chart } from "./types";

const ENGINE_URL = process.env.ENGINE_URL ?? "http://127.0.0.1:8000";

export type EngineError = { code: string; message: string };
export type ChartResult = { ok: true; chart: Chart } | { ok: false; status: number; error: EngineError };

export async function fetchChart(q: ChartQuery): Promise<ChartResult> {
  // Không gửi họ tên, công việc, mối quan hệ sang engine (SPEC §9)
  const body = { dob: q.dob, hour: q.hour, gender: q.gender, region: q.region ?? "bac", ty_muon: q.ty_muon ?? false };
  let res: Response;
  try {
    res = await fetch(`${ENGINE_URL}/v1/chart`, {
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
  return { ok: true, chart: json as Chart };
}

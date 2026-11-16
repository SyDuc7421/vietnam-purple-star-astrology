// Gọi engine service (SPEC §4, §8). Chỉ dùng phía server.
import type { ChartQuery } from "./input";
import type { KbMap } from "./kb";
import type { InterpretContext } from "@/lib/interpret/types";
import type { Chart, FactsResult } from "./types";

const ENGINE_URL = process.env.ENGINE_URL ?? "http://127.0.0.1:8000";

export type EngineError = { code: string; message: string };
export type EngineResult<T> = { ok: true; data: T } | { ok: false; status: number; error: EngineError };

// Không gửi họ tên, công việc, mối quan hệ sang engine (SPEC §9)
const engineInput = (q: ChartQuery) => ({ dob: q.dob, hour: q.hour, gender: q.gender, region: q.region ?? "north", late_rat_hour: q.late_rat_hour ?? false });

async function post<T>(path: string, body: unknown): Promise<EngineResult<T>> {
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

export const fetchChart = (q: ChartQuery) => post<Chart>("/v1/chart", engineInput(q));
// FactSheet + cách cục khớp (SPEC §6)
export const fetchFacts = (q: ChartQuery) => post<FactsResult>("/v1/facts", engineInput(q));
// Tra nhiều key knowledge base một lần (SPEC §7.1)
export const fetchKb = (keys: string[]) =>
  post<{ kb_version: string; entries: KbMap; missing: string[] }>("/v1/kb/lookup", { keys });
// Context cho một section luận giải AI (SPEC §7.2)
export const fetchContext = (q: ChartQuery, section: string) =>
  post<InterpretContext>("/v1/context", { ...engineInput(q), section });

import type { NextRequest } from "next/server";
import { fetchChart } from "@/lib/chart/engine";
import { parseChartQuery } from "@/lib/chart/input";

// GET /api/chart?name&dob&hour&gender[&region&late_rat_hour] → Chart JSON (SPEC §8)
export async function GET(request: NextRequest) {
  const query = parseChartQuery(request.nextUrl.searchParams);
  if (!query) {
    return Response.json({ error: { code: "INVALID_INPUT", message: "Thiếu hoặc sai thông tin lá số." } }, { status: 400 });
  }
  const result = await fetchChart(query);
  return result.ok ? Response.json(result.data) : Response.json({ error: result.error }, { status: result.status });
}

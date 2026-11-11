import type { NextRequest } from "next/server";
import { fetchContext } from "@/lib/chart/engine";
import { parseChartQuery } from "@/lib/chart/input";
import { defaultDeps, interpretSection } from "@/lib/interpret/interpret";
import { allowCall } from "@/lib/interpret/rate-limit";
import { isSectionId, MAX_QUESTION_LENGTH, type InterpretEvent } from "@/lib/interpret/types";

// POST /api/interpret { input, section, user_context? } → SSE (SPEC §8)
// input = query string của /la-so (name, dob, hour, gender, region, ty_muon)
export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { input?: string; section?: unknown; cau_hoi?: unknown } | null;
  const query = typeof body?.input === "string" ? parseChartQuery(new URLSearchParams(body.input)) : null;
  // Câu hỏi tự do chỉ dùng cho section "hoi"; cắt độ dài, bỏ khoảng trắng thừa
  const cauHoi = typeof body?.cau_hoi === "string" ? body.cau_hoi.replace(/\s+/g, " ").trim().slice(0, MAX_QUESTION_LENGTH) : "";
  if (!query || !isSectionId(body?.section) || (body.section === "hoi") !== Boolean(cauHoi)) {
    return Response.json({ error: { code: "INVALID_INPUT", message: "Thiếu hoặc sai thông tin luận giải." } }, { status: 400 });
  }
  const ctx = await fetchContext(query, body.section);
  if (!ctx.ok) return Response.json({ error: ctx.error }, { status: ctx.status });

  // Công việc, mối quan hệ lấy từ URL lá số (SPEC §7.2); không gửi họ tên cho model
  const user = {
    ...(query.cong_viec && { cong_viec: query.cong_viec.slice(0, 120) }),
    ...(query.moi_quan_he && { moi_quan_he: query.moi_quan_he }),
    ...(cauHoi && { cau_hoi: cauHoi }),
  };
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  const events = interpretSection(ctx.data, user, defaultDeps(() => allowCall(ip)));

  const encoder = new TextEncoder();
  const send = (e: InterpretEvent) => encoder.encode(`event: ${e.event}\ndata: ${JSON.stringify(e.data)}\n\n`);
  const stream = new ReadableStream({
    async start(controller) {
      try {
        for await (const e of events) controller.enqueue(send(e));
      } catch (e) {
        console.error("[interpret]", (e as Error).message);
        controller.enqueue(send({ event: "error", data: { code: "INTERPRET_FAILED", message: "Không luận giải được, vui lòng thử lại." } }));
      }
      controller.close();
    },
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream", "cache-control": "no-store" } });
}

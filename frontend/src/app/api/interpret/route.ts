import type { NextRequest } from "next/server";
import { fetchContext } from "@/lib/chart/engine";
import { parseChartQuery } from "@/lib/chart/input";
import { defaultDeps, interpretSection } from "@/lib/interpret/interpret";
import { allowCall } from "@/lib/interpret/rate-limit";
import { cleanHistory, isSectionId, viewerContext, MAX_QUESTION_LENGTH, type InterpretEvent } from "@/lib/interpret/types";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as { input?: string; section?: unknown; question?: unknown; history?: unknown } | null;
  const query = typeof body?.input === "string" ? parseChartQuery(new URLSearchParams(body.input)) : null;
  const question = typeof body?.question === "string" ? body.question.replace(/\s+/g, " ").trim().slice(0, MAX_QUESTION_LENGTH) : "";
  if (!query || !isSectionId(body?.section) || (body.section === "ask") !== Boolean(question)) {
    return Response.json({ error: { code: "INVALID_INPUT", message: "Thiếu hoặc sai thông tin luận giải." } }, { status: 400 });
  }
  const history = body.section === "ask" ? cleanHistory(body.history) : [];
  const ctx = await fetchContext(query, body.section);
  if (!ctx.ok) return Response.json({ error: ctx.error }, { status: ctx.status });

  const user = viewerContext(query, { ...(question && { question }), ...(history.length && { history }) });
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

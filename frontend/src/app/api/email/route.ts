import type { NextRequest } from "next/server";
import { fetchChart, fetchContext, fetchFacts } from "@/lib/chart/engine";
import { summaryRows } from "@/lib/chart/facts";
import { chartHref, parseChartQuery } from "@/lib/chart/input";
import { patternLabel } from "@/lib/chart/labels";
import { readingTitle, type Reading } from "@/lib/chart/print";
import { chartEmail, type EmailReading } from "@/lib/email/report";
import { allowByAddress, allowByIp, emailConfig, isEmail, sendEmail } from "@/lib/email/send";
import { cacheKey, cacheStore } from "@/lib/interpret/cache";
import { llmConfig } from "@/lib/interpret/llm";
import { TOPIC_IDS, viewerContext, type SectionId } from "@/lib/interpret/types";

// Luận giải chung đưa vào email, theo thứ tự tab trên trang; chỉ lấy bản AI đã có trong cache, không gọi AI thêm
const SECTIONS: SectionId[] = ["overview", "current_decade", "yearly", "monthly", ...TOPIC_IDS.map((t) => `topic.${t}` as const)];

const fail = (status: number, code: string, message: string) => Response.json({ error: { code, message } }, { status });

// POST /api/email { input, email, website } → gửi lá số tới email người xem
// input = query string của /chart; website = ô bẫy bot, người thật để trống
export async function POST(request: NextRequest) {
  const cfg = emailConfig();
  if (!cfg) return fail(503, "EMAIL_DISABLED", "Chưa bật gửi email.");
  const body = (await request.json().catch(() => null)) as { input?: unknown; email?: unknown; website?: unknown } | null;
  const query = typeof body?.input === "string" ? parseChartQuery(new URLSearchParams(body.input)) : null;
  const to = typeof body?.email === "string" ? body.email.trim() : "";
  if (!query || !isEmail(to)) return fail(400, "INVALID_INPUT", "Địa chỉ email không hợp lệ.");
  // Bot điền ô ẩn: trả như đã gửi, không gửi gì
  if (body?.website) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (!allowByIp(ip) || !allowByAddress(to.toLowerCase())) {
    return fail(429, "RATE_LIMITED", "Bạn đã gửi quá nhiều email, vui lòng thử lại sau.");
  }

  const siteUrl = cfg.siteUrl ?? (process.env.NODE_ENV === "production" ? null : request.nextUrl.origin);
  if (!siteUrl) {
    console.error("[email] thiếu SITE_URL");
    return fail(503, "EMAIL_DISABLED", "Chưa bật gửi email.");
  }

  const [chart, facts] = await Promise.all([fetchChart(query), fetchFacts(query)]);
  if (!chart.ok) return fail(chart.status, chart.error.code, chart.error.message);

  const model = llmConfig()?.model;
  const user = viewerContext(query);
  const cache = cacheStore();
  const readings: EmailReading[] = model
    ? (
        await Promise.all(
          SECTIONS.map(async (section) => {
            const ctx = await fetchContext(query, section);
            const output = ctx.ok ? await cache.get(cacheKey(ctx.data, model, user)).catch(() => null) : null;
            return output ? [{ title: readingTitle({ section } as Reading, chart.data.center.view_year), output }] : [];
          }),
        )
      ).flat()
    : [];

  const msg = chartEmail({
    name: query.name,
    solar: chart.data.center.solar,
    link: `${siteUrl}${chartHref(query)}`,
    summary: summaryRows(chart.data),
    patterns: facts.ok ? facts.data.matches.map((m) => patternLabel(m.rule_id)) : [],
    readings,
  });
  try {
    await sendEmail(cfg, { to, ...msg });
  } catch (e) {
    console.error(`[email] ${readings.length} phần luận giải,`, (e as Error).message);
    return fail(502, "EMAIL_FAILED", "Không gửi được email, vui lòng thử lại.");
  }
  console.info(`[email] đã gửi, ${readings.length} phần luận giải`);
  return Response.json({ ok: true });
}

// Gửi email qua Resend HTTP API (POST /emails), không cần SDK. Không có cấu hình thì tính năng ẩn.

export type EmailConfig = { apiKey: string; from: string; siteUrl: string | null };

export function emailConfig(): EmailConfig | null {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) return null;
  // Link trong email lấy từ SITE_URL, không lấy từ header Host của request (giả được, đưa link lạ vào email)
  return { apiKey, from, siteUrl: process.env.SITE_URL?.replace(/\/$/, "") ?? null };
}

export const emailEnabled = () => emailConfig() !== null;

// Kiểm dạng đơn giản: một @, có tên miền có dấu chấm, không khoảng trắng; độ dài theo RFC 5321
export const isEmail = (s: string) => s.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(s);

export async function sendEmail(cfg: EmailConfig, msg: { to: string; subject: string; html: string; text: string }) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${cfg.apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({ from: cfg.from, to: [msg.to], subject: msg.subject, html: msg.html, text: msg.text }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    throw new Error(`Resend ${res.status}: ${body?.message ?? "không đọc được phản hồi"}`);
  }
}

// Chống dùng form để rải thư: giới hạn theo IP và theo địa chỉ nhận. Bộ nhớ trong tiến trình, đủ cho một instance.
function limiter(max: number, windowMs: number) {
  const hits = new Map<string, number[]>();
  return (key: string, now = Date.now()) => {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return false;
    hits.set(key, [...recent, now]);
    return true;
  };
}
export const allowByIp = limiter(Number(process.env.EMAIL_RATE_LIMIT ?? 5), 60 * 60_000);
export const allowByAddress = limiter(3, 24 * 60 * 60_000);

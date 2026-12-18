// Gửi email qua SMTP (nodemailer): Gmail, Zoho, Google Workspace, SES… Không có cấu hình thì tính năng ẩn.
import nodemailer from "nodemailer";

export type EmailConfig = { host: string; port: number; user: string | null; pass: string | null; from: string; siteUrl: string | null };

export function emailConfig(): EmailConfig | null {
  const host = process.env.SMTP_HOST;
  const from = process.env.EMAIL_FROM;
  if (!host || !from) return null;
  return {
    host,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || null,
    pass: process.env.SMTP_PASS || null,
    from,
    // Link trong email lấy từ SITE_URL, không lấy từ header Host của request (giả được, đưa link lạ vào email)
    siteUrl: process.env.SITE_URL?.replace(/\/$/, "") ?? null,
  };
}

export const emailEnabled = () => emailConfig() !== null;

// Kiểm dạng đơn giản: một @, có tên miền có dấu chấm, không khoảng trắng; độ dài theo RFC 5321
export const isEmail = (s: string) => s.length <= 254 && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/.test(s);

export async function sendEmail(cfg: EmailConfig, msg: { to: string; subject: string; html: string; text: string }) {
  const transport = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    // 465: TLS ngay từ đầu; cổng khác (587): nâng lên TLS bằng STARTTLS
    secure: cfg.port === 465,
    ...(cfg.user && { auth: { user: cfg.user, pass: cfg.pass ?? "" } }),
    // Mặc định chờ tới 2 phút; người dùng đang đợi trên trang nên báo lỗi sớm
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({ from: cfg.from, to: msg.to, subject: msg.subject, html: msg.html, text: msg.text });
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

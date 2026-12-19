// Nội dung email lá số: server tự dựng từ lá số và luận giải AI đã có trong cache, không nhận nội dung từ client.
import type { SectionOutput } from "@/lib/interpret/types";

export type EmailReading = { title: string; output: SectionOutput };

export type ChartEmailData = {
  name: string;
  solar: string; // YYYY-MM-DD
  link: string; // URL mở lại lá số
  summary: [string, string][];
  patterns: string[];
  readings: EmailReading[];
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const date = (iso: string) => iso.split("-").reverse().join("/");
const NOTE = "Luận giải do AI viết dựa trên dữ kiện lá số, đã qua kiểm tra tự động. Các lời khuyên chỉ là gợi ý tham khảo theo xu hướng lá số, không thay thế ý kiến chuyên môn.";

export function chartEmail(d: ChartEmailData): { subject: string; html: string; text: string } {
  const name = d.name.replace(/\s+/g, " ").trim().slice(0, 60);
  const subject = `Lá số Tử Vi của ${name} (${date(d.solar)})`;
  const rows: [string, string][] = [...d.summary, ["Cách cục", d.patterns.join(" · ") || "Không có cách cục nổi bật"]];

  const text = [
    subject,
    "",
    `Mở lại lá số: ${d.link}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    ...d.readings.flatMap(({ title, output }) => [
      "",
      title.toUpperCase(),
      ...output.paragraphs.flatMap((p) => ["", ...(p.heading ? [p.heading] : []), p.text]),
      ...(output.summary_one_line ? ["", output.summary_one_line] : []),
    ]),
    "",
    d.readings.length ? NOTE : "Mở link trên để xem luận giải chi tiết.",
  ].join("\n");

  const serif = "font-family:Georgia,'Times New Roman',serif";
  const html = `<!doctype html><html lang="vi"><body style="margin:0;background:#f7f1e3;color:#2b2118">
<div style="max-width:640px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6">
<h1 style="${serif};font-size:22px;margin:0 0 4px">Lá số Tử Vi của ${esc(name)}</h1>
<p style="margin:0 0 16px;color:#6b5a48">Sinh ngày ${date(d.solar)} (dương lịch)</p>
<p style="margin:0 0 20px"><a href="${esc(d.link)}" style="display:inline-block;background:#9b2c1f;color:#fff;text-decoration:none;padding:10px 18px;border-radius:6px">Mở lại lá số</a></p>
<table role="presentation" style="width:100%;border-collapse:collapse;margin:0 0 8px">
${rows.map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#8a6a2f;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("\n")}
</table>
${d.readings
  .map(
    ({ title, output }) => `<h2 style="${serif};font-size:18px;margin:28px 0 8px;border-top:1px solid #d9c9a8;padding-top:16px">${esc(title)}</h2>
${output.paragraphs.map((p) => `${p.heading ? `<h3 style="${serif};font-size:16px;margin:16px 0 4px">${esc(p.heading)}</h3>` : ""}<p style="margin:0 0 10px">${esc(p.text)}</p>`).join("\n")}
${output.summary_one_line ? `<p style="margin:12px 0 0;font-weight:bold">${esc(output.summary_one_line)}</p>` : ""}`,
  )
  .join("\n")}
<p style="margin:28px 0 0;color:#6b5a48;font-size:13px;font-style:italic">${d.readings.length ? NOTE : "Mở link trên để xem luận giải chi tiết."}</p>
<p style="margin:12px 0 0;color:#6b5a48;font-size:12px">Bạn nhận email này vì đã yêu cầu gửi lá số tới địa chỉ này. Chúng tôi không lưu địa chỉ email.</p>
</div></body></html>`;

  return { subject, html, text };
}

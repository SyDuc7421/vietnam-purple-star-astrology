# frontend — Tử Vi

Next.js (App Router) + Tailwind v4 + shadcn/ui. Giao diện `/`, `/chart`, `/saved` và BFF `/api/chart`, `/api/facts` gọi sang engine, `/api/interpret` (luận giải AI, SSE), `/api/email` (gửi lá số qua SMTP).

Hướng dẫn cài và chạy cả hệ thống: [README gốc](../README.md). Thiết kế: [DESIGN.md](DESIGN.md).

```bash
pnpm install
cp .env.example .env.local   # ENGINE_URL; AI, cache, SMTP xem chú thích trong file
pnpm dev                     # http://localhost:3000
pnpm test                    # vitest
pnpm lint && pnpm build
```

| Thư mục | Nội dung |
|---|---|
| `src/app/` | trang và route handler `/api/*` |
| `src/components/chart/` | bàn lá số, Thiên bàn, panel giải thích cung, danh sách cung |
| `src/components/ornaments/` | hoa văn dùng SVG làm mask (đổi màu theo theme) |
| `src/lib/chart/` | kiểu Chart JSON, nhãn tiếng Việt, input/URL, gọi engine, lá số đã lưu, bản in PDF |
| `src/lib/interpret/` | luận giải AI: prompt, validator, cache, hỏi đáp nối tiếp |
| `src/lib/email/` | nội dung email lá số, gửi SMTP (nodemailer), giới hạn tần suất |
| `public/assets/` | asset tự vẽ, xem `ATTRIBUTION.md` |

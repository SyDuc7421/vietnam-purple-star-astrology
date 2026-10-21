# frontend — Tử Vi

Next.js (App Router) + Tailwind v4 + shadcn/ui. Giao diện `/`, `/la-so`, `/da-luu` và BFF `/api/chart`, `/api/facts` gọi sang engine.

Hướng dẫn cài và chạy cả hệ thống: [README gốc](../README.md). Thiết kế: [DESIGN.md](DESIGN.md).

```bash
pnpm install
cp .env.example .env.local   # ENGINE_URL
pnpm dev                     # http://localhost:3000
pnpm test                    # vitest
pnpm lint && pnpm build
```

| Thư mục | Nội dung |
|---|---|
| `src/app/` | trang và route handler `/api/*` |
| `src/components/chart/` | bàn lá số, Thiên bàn, panel giải thích cung, danh sách cung |
| `src/components/ornaments/` | hoa văn dùng SVG làm mask (đổi màu theo theme) |
| `src/lib/chart/` | kiểu Chart JSON, nhãn tiếng Việt, input/URL, gọi engine, lá số đã lưu |
| `public/assets/` | asset tự vẽ, xem `ATTRIBUTION.md` |

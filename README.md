# Tử Vi — `purple-star-astrology`

Lập lá số Tử Vi Đẩu Số (Nam phái) và giải thích lá số có căn cứ. Đặc tả: [`SPEC.md`](SPEC.md) · thiết kế: [`frontend/DESIGN.md`](frontend/DESIGN.md) · quyết định: [`docs/decisions/`](docs/decisions/) · **câu hỏi cần quyết định: [`docs/open-questions.md`](docs/open-questions.md)**

```
engine/     Python (FastAPI): lập lá số, FactSheet, rule cách cục, tra KB, context luận giải — cổng 8000
frontend/   Next.js (App Router): giao diện + BFF /api/* + luận giải AI — cổng 3000
kb/         knowledge base (Markdown): ý nghĩa sao theo cung, cung, cách cục, glossary
docs/       quyết định kỹ thuật / thuật ngữ
```

Frontend gọi engine qua HTTP (`ENGINE_URL`). Họ tên chỉ nằm trên URL phía trình duyệt, không gửi sang engine hay model AI; công việc, mối quan hệ chỉ gửi cho model khi luận giải.

## Yêu cầu

| Công cụ | Phiên bản | Kiểm tra |
|---|---|---|
| Node.js | 24 | `node -v` |
| pnpm | 10 (khóa trong `frontend/package.json`) | `pnpm -v` — chưa có thì `corepack enable` |
| Python | 3.12 | `python3 --version` |
| uv | ≥ 0.10 | `uv --version` — cài: https://docs.astral.sh/uv/ |
| Docker | tùy chọn — Postgres cho cache luận giải | `docker --version` |

## Chạy lần đầu

```bash
git clone https://github.com/SyDuc7421/vietnam-purple-star-astrology.git
cd vietnam-purple-star-astrology

# 1. Engine
cd engine
uv sync                      # tạo .venv và cài thư viện
cd ..

# 2. Frontend
cd frontend
pnpm install
cp .env.example .env.local   # ENGINE_URL, OPENAI_API_KEY, DATABASE_URL
cd ..

# 3. (tùy chọn) Postgres cho cache luận giải
docker compose up -d db
```

Luận giải AI (nút "Luận giải tổng quan" và "Luận giải AI cho cung này"):
- Có `OPENAI_API_KEY` trong `frontend/.env.local` → gọi model `OPENAI_MODEL` (mặc định `gpt-6-luna`).
- Không có key → hiện bản tóm lược ghép từ knowledge base, ghi rõ "chưa có luận giải AI".
- `DATABASE_URL` trỏ tới Postgres → cache bền (bảng `interpretation_cache` tự tạo); bỏ trống → cache trong bộ nhớ, mất khi tắt server.

## Chạy hằng ngày (2 terminal)

```bash
# Terminal 1 — engine
cd engine
uv run uvicorn tuvi_engine.api:app --port 8000 --reload
```

```bash
# Terminal 2 — frontend
cd frontend
pnpm dev
```

Mở http://localhost:3000, nhập ngày giờ sinh → `/la-so`. Ví dụ có sẵn: http://localhost:3000/la-so?name=A&dob=1994-04-23&hour=8&gender=male

Kiểm tra nhanh engine:

```bash
curl -s localhost:8000/health
curl -s localhost:8000/v1/chart -H 'content-type: application/json' \
  -d '{"dob":"1994-04-23","hour":8,"gender":"male"}' | head -c 300
```

Nếu engine chưa chạy, trang `/la-so` báo "Không kết nối được máy tính lá số" và giữ form để thử lại.

## Test

```bash
cd engine && uv run pytest        # unit, golden (39 lá số tham chiếu), rule cách cục, context, API
cd frontend && pnpm test          # vitest (gồm validator, luồng luận giải với model giả)
cd frontend && pnpm lint && pnpm build
```

## Việc thường gặp

| Việc | Lệnh / chỗ sửa |
|---|---|
| Thêm lá số golden từ JSON tham chiếu | `cd engine && uv run python tools/import_reference.py ref.json --source "<nguồn>" > tests/golden/<id>.json` |
| Lấy lại lá số tham chiếu từ tuvidaiviet.com | `cd engine && uv run python tools/fetch_reference.py <thư_mục_ngoài_repo>` (docs/decisions/005) |
| Sửa / thêm cách cục | `engine/src/tuvi_engine/rules/<id>.yaml` (cú pháp: docstring `rules.py`), thêm nhãn ở `frontend/src/lib/chart/labels.ts` (`CACH_LABEL`) |
| Sửa nội dung giải thích (sao, cung, cách cục) | `kb/` — định dạng và quy tắc: `kb/README.md`; kiểm bằng `cd engine && uv run pytest tests/test_kb.py` |
| Đổi địa chỉ engine | `ENGINE_URL` trong `frontend/.env.local` |
| Đổi model AI | `OPENAI_MODEL` trong `frontend/.env.local` (đổi model = đổi cache key) |
| Sửa prompt luận giải | `frontend/src/lib/interpret/prompt.ts`, tăng `PROMPT_VERSION` |
| Xem / xóa cache luận giải | `docker compose exec db psql -U tuvi -c "select section, hit_count, created_at from interpretation_cache"` · `… -c "truncate interpretation_cache"` |

## Sự cố

- **`/la-so` báo không kết nối được**: engine chưa chạy hoặc `ENGINE_URL` sai cổng.
- **`… is not a function` sau khi sửa file trong `frontend/src/lib`**: cache hot-reload của Next giữ bản cũ. Dừng `pnpm dev` và chạy lại.
- **Bấm nút không có phản hồi khi mở bằng `http://127.0.0.1:3000`**: Next dev chặn tài nguyên dev từ origin này nên trang không hydrate. Mở bằng `http://localhost:3000`.
- **Luận giải hiện "chưa có luận giải AI"**: chưa đặt `OPENAI_API_KEY`, model lỗi (xem log `[interpret]` của `pnpm dev`), hoặc kết quả không qua validator sau 3 lần.
- **Cổng 3000 / 8000 đang bận**: `pnpm dev -p 3001`, `uvicorn … --port 8001` (nhớ sửa `ENGINE_URL`).

Chi tiết engine (patch so với lasotuvi, API, golden): [`engine/README.md`](engine/README.md).

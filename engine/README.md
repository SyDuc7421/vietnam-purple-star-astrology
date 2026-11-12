# tuvi-engine

Engine lập lá số Tử Vi Nam phái (SPEC §4–§6): fork [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi) (MIT, `src/lasotuvi/LICENSE`) + chuẩn hóa input + Chart JSON + FactSheet + rule cách cục + API.

```bash
uv sync
uv run pytest                                   # unit + golden
uv run uvicorn tuvi_engine.api:app --port 8000  # POST /v1/chart, /v1/facts, /v1/rules/match, /v1/context, /v1/kb/lookup; GET /v1/kb/{key}, /health
```

```bash
curl -s localhost:8000/v1/chart -H 'content-type: application/json' \
  -d '{"dob":"1994-04-23","hour":8,"gender":"male","view_year":2026}'
```

Input: `dob` (YYYY-MM-DD, dương lịch), `hour` (0 = Tý … 11 = Hợi), `gender` (`male|female`), `region` (`bac|nam`, mặc định `bac`, chỉ ảnh hưởng năm sinh < 1976), `ty_muon` (sinh 23:00–23:59, tính sang ngày hôm sau), `view_year` (mặc định năm hiện tại).

## FactSheet và cách cục (M3)

- `tuvi_engine/facts.py`: `Chart → FactSheet` (SPEC §6.1). Id ổn định: `f.<cung>.<sao>[.luu]`, `f.<cung>.tam_phuong|sat_hoi|giap|vcd|tuan|triet|phu_tinh` (`phu_tinh`: chính tinh của cung + phụ tinh theo vị trí đồng cung/xung chiếu/tam hợp/giáp và nhóm `facts.STAR_GROUP`; fact sao có `group`), `f.tu_hoa.<loc|quyen|khoa|ky>`, `f.han.dai_han_hien_tai|tieu_han` (kèm lớp đối chiếu lá số gốc: `tam_hop`, `xung`, `trung` Mệnh/Thân, `tuan_triet`, `giai_doan` đầu/giữa/cuối, `trung_dai_han`, `luu_thai_tue`), `f.han.luu_tu_hoa.<loc|quyen|khoa|ky>` (Tứ Hóa theo can năm xem, chỉ là fact, không thêm sao vào Chart), `f.han.luu_nguyet.<1..12>` (tháng âm lịch rơi vào cung nào, tháng Giêng tại lưu Đẩu Quân, docs/decisions/010), `f.han.dai_han.<cung>` (bản đồ 12 chặng đại hạn: tuổi, chính tinh, chặng hiện tại; vào `tong_quan`, `hoi`), `f.than_cu`.
- `tuvi_engine/rules/*.yaml`: 30 cách cục (SPEC §6.2), `status: draft`. Primitive và cú pháp ở docstring `tuvi_engine/rules.py`. Test dương/âm khai báo trong từng file (`tests:`), chạy bởi `tests/test_rules.py`.
- `rules_version` = hash nội dung các file rule; `POST /v1/facts` trả FactSheet + `matches` (RuleMatch: `rule_id`, `palace`, `effects`, `evidence_fact_ids`).

## Knowledge base (M4)

`tuvi_engine/kb.py` đọc `../kb/` (đổi bằng `TUVI_KB_DIR`), kiểm front-matter, `kb_version` = hash nội dung. `GET /v1/kb/{key}`, `POST /v1/kb/lookup {"keys": [...]}`. `tests/test_kb.py` kiểm độ phủ key (mọi `name_key`/`note_key` của rule, đủ 14×12×3 `star_palace`, 4×12 `tu_hoa`, 12+12 đại/tiểu hạn) và quy tắc ngôn ngữ. Chi tiết: `../kb/README.md`.

## Context luận giải AI (M5)

`tuvi_engine/context.py`, `POST /v1/context` (input lá số + `section`: `tong_quan` · `cung.<cung>` · `dai_han_hien_tai` · `luu_nien` · `luu_nguyet` (12 tháng, không fact tổng hợp, không câu phú) · `hoi` (cả lá số cho câu hỏi tự do) · `chu_de.<su_nghiep_tai_chinh|tinh_duyen_gia_dao|suc_khoe>` — chuyên đề gom nhiều cung theo `context.TOPICS`, fact tổng hợp, cách cục, tổ hợp, câu phú cho mọi cung của chuyên đề, kèm fact hạn hiện tại): facts và cách cục của cung trọng tâm + tam phương (`luu_nien` thêm cung đại hạn đang chạy, KB `dai_han.<cung>` và Lưu Tứ Hóa: thứ tự gốc → đại hạn → tiểu hạn), đoạn KB theo ưu tiên (chính tinh > cách cục > Tứ Hóa > cung, sao chính > tối đa 10 phụ tinh xếp theo vị trí + nhóm, tối đa ~9000 ký tự), câu phú cổ thư khớp cung trọng tâm (`verses`, chỉ `tong_quan` và `cung.<cung>`, `tuvi_engine/phu.py`, nội dung `../kb/phu/`), glossary của thuật ngữ liên quan, `lexicon` (toàn bộ glossary cho validator), khoảng tuổi/năm hợp lệ, `chart_hash` và các version cho cache key (SPEC §7.2, §7.6). Prompt, gọi model, validator, cache ở `frontend/src/lib/interpret/`.

## Quét context

`uv run python tools/scan_context.py [--years 1960-2019] [--hours 0,3,6,9] [--sections all|a,b]`: dựng context cho nhiều lá số × mọi section, in kích thước KB theo section, section lỗi, và key KB được xếp mà chưa có entry (`kb_missing` trong context). `han_sao.*` chỉ có cho 28 sao sách nêu, `than_the.*` cho sao có thông lệ vùng cơ thể: thiếu các sao khác là cố ý.

`uv run python tools/eval_interpret.py --out <dir> [--charts 3] [--sections a,b] [--cau-hoi "…"]`: gọi frontend `POST /api/interpret` (cần frontend chạy với `OPENAI_API_KEY`) trên vài lá số × section, in thời gian, số lần validator trượt, độ dài, nguồn; lưu từng bài JSON vào `<dir>` để đọc chất lượng.

`uv run python tools/review_reports.py --reports <dir eval> --out <dir>`: Reviewer Agent cho báo cáo mẫu (SPEC §7.7, thay cho `pnpm review:reports`): lấy lại context từ engine, gửi facts + kb + bài luận cho model chấm 5 tiêu chí 1–5 (căn cứ, nhất quán, cụ thể, giọng và an toàn, đủ tầng), liệt kê lỗi theo đoạn, `verdict` pass/revise; key đọc từ `OPENAI_API_KEY` hoặc `frontend/.env.local`, `review_prompt_version` = `r1`.

## Patch so với lasotuvi gốc

| ID | Ở đâu | Nội dung |
|---|---|---|
| P1 | `tuvi_engine/chart.py` | Chi tháng: tháng Giêng là Dần |
| P2 | `chart.py` | Mệnh chủ, Thân chủ theo chi năm sinh (docs/decisions/001) |
| P3 | `lasotuvi/AmDuong.py` | Phá Toái theo chi năm |
| P4 | `lasotuvi/App.py` | Thiên Giải khởi Thân tháng Giêng, đếm thuận |
| P5 | `chart.py` | Thuận/nghịch lý: âm dương năm sinh so với cung Mệnh |
| P6 | `tuvi_engine/stars.py` | `quan_phu_bs` (Quan Phủ, vòng Bác Sĩ) ≠ `quan_phu` (Quan Phù, vòng Thái Tuế) |
| P7 | `tuvi_engine/stars.py` | Ngũ hành: `ELEMENT_OVERRIDE` cho 6 sao theo đa số nguồn, còn lại giữ bảng gốc |
| P8 | `chart.py` | Sao lưu niên theo năm xem |
| P9 | `stars.py` | Đắc tính bổ sung (docs/decisions/002) |
| P10 | `lasotuvi/AmDuong.py` | `is` → `==` với số |
| P11 | `lasotuvi/App.py` | Vòng Tràng Sinh: Thai rồi Dưỡng (gốc đảo) |
| P12 | `lasotuvi/DiaBan.py` | Đắc tính an trên bản sao của sao, không rò giữa các lá số |
| P13 | `lasotuvi/AmDuong.py` | Năm Tị Dậu Sửu: Hỏa khởi Mão, Linh khởi Tuất |
| P14 | `lasotuvi/AmDuong.py` | Bảng Thiên Khôi / Thiên Việt (Canh Tân: Khôi Ngọ, Việt Dần — câu phú Việt Nam) |
| P15 | `lasotuvi/AmDuong.py` | Lưu Hà năm Đinh, Canh |
| P16 | `lasotuvi/App.py` | Tứ Hóa năm Canh, Nhâm |
| P17 | `lasotuvi/DiaBan.py` | Đắc tính Văn Xương/Khúc ở Mão, Thìn |
| P19 | `tuvi_engine/stars.py` | `BRIGHTNESS_BOOK`: đắc tính theo Tử Vi Đẩu Số Toàn Thư ở mọi ô sách nêu rõ mà lệch bậc — 31 ô chính tinh (trừ Thất Sát, docs/decisions/008) và 19 ô của Hóa Kỵ, Hóa Lộc, Hỏa Tinh, Thiên Hình (docs/decisions/009) |

Ngoài ra Thân chủ năm Tý là Hỏa Tinh (`chart.py`). P13–P17 rút từ đối chiếu lá số tuvidaiviet; P14, P7 chốt lại sau đối chiếu thêm nguồn, P18 đã bỏ (docs/decisions/005–007): docs/decisions/005.

## Golden test

`tests/golden/*.json`: 42 lá số tham chiếu (SPEC §10.1), đều từ tuvidaiviet.com — 2 nhập tay, 40 lấy
bằng `tools/fetch_reference.py` (docs/decisions/005). Bộ golden phủ mọi ô sao × cung có thể gặp, trừ Thiên Khôi ở Ngọ,
Thiên Việt ở Dần (chỉ có ở năm Canh, Tân, nơi engine cố ý khác nguồn). API của site không nhận năm xem nên sao lưu niên
chỉ kiểm được cho năm 2026. `known_diffs` trong file = chỗ engine cố ý khác nguồn (P14 Canh/Tân, Cô Quả năm Thìn) hoặc nguồn gõ sai, kèm lý do.
Thêm lá số mới từ JSON cùng định dạng:

```bash
uv run python tools/import_reference.py ref.json --source "<nguồn>, nhập tay <ngày>" [--region nam] \
  > tests/golden/<id>.json
```

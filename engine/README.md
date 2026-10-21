# tuvi-engine

Engine lập lá số Tử Vi Nam phái (SPEC §4–§5): fork [doanguyen/lasotuvi](https://github.com/doanguyen/lasotuvi) (MIT, `src/lasotuvi/LICENSE`) + chuẩn hóa input + Chart JSON + API.

```bash
uv sync
uv run pytest                                   # unit + golden
uv run uvicorn tuvi_engine.api:app --port 8000  # POST /v1/chart, GET /health
```

```bash
curl -s localhost:8000/v1/chart -H 'content-type: application/json' \
  -d '{"dob":"1994-04-23","hour":8,"gender":"male","view_year":2026}'
```

Input: `dob` (YYYY-MM-DD, dương lịch), `hour` (0 = Tý … 11 = Hợi), `gender` (`male|female`), `region` (`bac|nam`, mặc định `bac`, chỉ ảnh hưởng năm sinh < 1976), `ty_muon` (sinh 23:00–23:59, tính sang ngày hôm sau), `view_year` (mặc định năm hiện tại).

## Patch so với lasotuvi gốc

| ID | Ở đâu | Nội dung |
|---|---|---|
| P1 | `tuvi_engine/chart.py` | Chi tháng: tháng Giêng là Dần |
| P2 | `chart.py` | Mệnh chủ, Thân chủ theo chi năm sinh (docs/decisions/001) |
| P3 | `lasotuvi/AmDuong.py` | Phá Toái theo chi năm |
| P4 | `lasotuvi/App.py` | Thiên Giải khởi Thân tháng Giêng, đếm thuận |
| P5 | `chart.py` | Thuận/nghịch lý: âm dương năm sinh so với cung Mệnh |
| P6 | `tuvi_engine/stars.py` | `quan_phu_bs` (Quan Phủ, vòng Bác Sĩ) ≠ `quan_phu` (Quan Phù, vòng Thái Tuế) |
| P7 | — | Ngũ hành sao giữ bảng gốc, chờ chuyên gia chốt |
| P8 | `chart.py` | Sao lưu niên theo năm xem |
| P9 | `stars.py` | Đắc tính bổ sung (docs/decisions/002) |
| P10 | `lasotuvi/AmDuong.py` | `is` → `==` với số |
| P11 | `lasotuvi/App.py` | Vòng Tràng Sinh: Thai rồi Dưỡng (gốc đảo) |
| P12 | `lasotuvi/DiaBan.py` | Đắc tính an trên bản sao của sao, không rò giữa các lá số |

## Golden test

`tests/golden/*.json`: lá số tham chiếu nhập tay (SPEC §10.1). Thêm lá số mới:

```bash
uv run python tools/import_reference.py ref.json --source "<nguồn>, nhập tay <ngày>" [--region nam] \
  > tests/golden/<id>.json
```

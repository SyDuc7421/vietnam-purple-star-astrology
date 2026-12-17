# Tổng hợp findings: audit rule-base, luận giải AI, tốc độ (2026-12-16 → 17)

Nhánh gốc: `dev` (6032fd0). Chi tiết từng phần:
- [2026-12-16-audit-rule-luan-giai.md](2026-12-16-audit-rule-luan-giai.md): đo phase, audit prompt, rule, cá nhân hóa
- [2026-12-16-nguon-phu-the-nhat-nguyet.md](2026-12-16-nguon-phu-the-nhat-nguyet.md): nguồn web cho các mục cần quyết
- [../rule-verify-checklist.md](../rule-verify-checklist.md): đợt 12, 13
- Script đo, quét: [2026-12-16-scripts/](2026-12-16-scripts/). Chạy từ `engine/`: `uv run python ../docs/research/2026-12-16-scripts/<file>.py`
  - `prof.py`: thời gian engine, kích thước context
  - `cov.py`: độ phủ rule trên 600 lá
  - `miss.py`: KB thiếu
  - `ptv.py`: bố cục Phủ Tướng Triều Viên
  - `chk.py`: vị trí Tả Hữu

## 1. Tốc độ: nghẽn ở phase LLM

| Phase | Thời gian |
|---|---|
| Engine (lá số + context) | 1–8 ms/section, lần đầu ~0,5 s |
| LLM | 50–143 s/section, xấu nhất 940–1045 s |

Nguyên nhân:
- **Token ra vô ích:** token ra 4,4–10k, trong khi chữ hiển thị chỉ khoảng 1,5–2,5k token. Phần còn lại là `claims[].statement`, khung JSON và token suy luận; con số này là ước tính.
- **Thử lại tốn kém:** mỗi lần thử lại sinh lại toàn bộ section. Trước đây timeout 300 s tính cho mỗi lần gọi, nên 3 lần mất hơn 900 s.
- **Không stream thật:** model viết xong toàn bộ thì giao diện mới hiện chữ.

**Đã sửa:**
- ngân sách thời gian chung cho cả section;
- log thời gian và token suy luận cho mỗi lần gọi;
- biến môi trường `OPENAI_REASONING_EFFORT` (tùy chọn).

**Chưa làm** (chờ quyết):
- bỏ `statement` khỏi output;
- stream thật;
- luận trước phần tổng quan khi mở trang.

## 2. Chất lượng, cá nhân hóa

- **Prompt p25:** sửa lỗi chữ "người opposite quanh".
- **Prompt p26, fact `f.destiny_base`:** nạp âm, Cục, sinh khắc Mệnh–Cục, Mệnh chủ, Thân chủ vào bài tổng quan. Đi kèm 18 entry KB trong `kb/base/`.
- **Rule DSL:** thêm primitive `gender`.

## 3. Rule-base

**Trước:**
- 45 rule, 43 rule xét Mệnh, 0 rule cho Quan Lộc, Tài Bạch, Phu Thê.
- Tất cả ở `draft`.
- 7% lá số không khớp rule nào.

**Sau:**
- 45/45 rule cũ lên `agent_reviewed`, chưa đối chiếu trang sách vì sách không có trong container.
- 10 rule mới, để `draft`:
  - Quan Lộc, Tài Bạch, Phu Thê: `than_cu_*` (3 rule), `kinh_duong_quan_loc`, `kinh_duong_tai_bach`, `loc_ton_tai_bach`, `loc_ton_phu_the`;
  - Phu Thê: `ta_huu_phu_the`, `thai_am_phu_the`, `thai_duong_phu_the` (có điều kiện theo giới tính).

**Lỗi lớn tìm ra:**
- **KB Phủ Tướng Triều Viên đặt ngược sao.** Quét 207/207 lá: Tử Vi + Thiên Tướng ở Tài Bạch, Vũ Khúc + Thiên Phủ ở Quan Lộc. Checklist đợt 1 cũng ghi sai.
- **Modifier khớp quá rộng (trên 60% số lá có cách), đã thu hẹp:**
  - `quan_than_khanh_hoi.gap_sat`;
  - `loc_ma_giao_tri.gap_tu_phu_xuong_khuc`, `tai_loc_hiep_ma.gap_tu_phu_xuong_khuc`;
  - `nhat_nguyet_*.gap_quyen_loc`.
- **Định nghĩa agent tuvi-expert sai một quan hệ vị trí:** Tả ở Tý, Dần, Ngọ, Thân thì Hữu không ở tam phương của Tả.

**Quan hệ vị trí mới (đã quét):**
- Thân cư cố định theo giờ sinh.
- Tả Phù ở Phu Thê khi và chỉ khi sinh giờ Thân.
- Hữu Bật ở Phu Thê chỉ khi sinh giờ chẵn.

## 4. Còn mở

- **Đối chiếu sách:** đối chiếu trang sách cho mọi rule `agent_reviewed`, và đọc nguyên trang các nguồn web trước khi nâng 3 rule Phu Thê.
- **Hai modifier khớp trên 60% vẫn giữ, có ghi lý do:**
  - `loc_ma_giao_tri.dong_cung` (69%);
  - `tai_loc_hiep_ma.gap_da_la` (67%).
- **Chưa đo với model thật:** máy dev chưa có key. Cần chạy `engine/tools/eval_interpret.py` + `review_reports.py` với p26 để so điểm, và đọc log `[llm]` để có số token suy luận thật.

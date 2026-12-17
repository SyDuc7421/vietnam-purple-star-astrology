# Audit rule-base và pipeline luận giải AI (2026-12-16)

Nhánh gốc: `dev` (6032fd0). Mục tiêu: (1) lá số chính xác và chi tiết hơn, cá nhân hóa tốt hơn; (2) tìm điểm nghẽn tốc độ luận giải.

## 1. Điểm nghẽn tốc độ: phase gọi LLM

Pipeline một section: trình duyệt → `/api/interpret` → engine `/v1/context` → cache → LLM (structured output) → validator (thử lại tối đa 2 lần) → SSE.

| Phase | Thời gian đo | Nguồn |
|---|---|---|
| Engine: lập lá số | ~7 ms | đo trong phiên này |
| Engine: `build_context` | 1–8 ms/section (lần đầu ~0,5 s do nạp YAML rule, KB) | đo, 3 lá × 9 section |
| `match_rules` + `match_combos_all` | 1,1 ms + 6,5 ms/lá | đo, 600 lá ngẫu nhiên |
| Cache (bộ nhớ / Postgres) | không đáng kể | |
| **LLM** | **50–143 giây/section**; xấu nhất 940–1045 giây | checklist mục 11, 25 (eval1, eval19) |
| Validator | mili giây (regex) | |

**Kết luận: >99% thời gian nằm ở phase LLM**, cụ thể là thời gian *sinh token ra*:

- Token ra 4,4–10k/section (checklist mục 14, 14b), trong khi phần chữ người đọc thấy chỉ 4,3–7,2k ký tự ≈ 1,5–2,5k token (tiếng Việt ~3 ký tự/token, ước theo token vào đã log). Khoảng 2/3 token ra là phần người xem không đọc: `claims[].statement` (chép lại ý của đoạn văn, UI không hiển thị — `evidence.ts` chỉ dùng `fact_ids`, `kb_keys`), khung JSON, id, và token suy luận ẩn nếu model là model suy luận. Đây là ước tính; log mới (mục 3) đo chính xác token suy luận.
- Token vào 15–26k (lưu nguyệt ~31k, hỏi đáp ~43k theo kích thước prompt đo được) chủ yếu ảnh hưởng chi phí; prefill nhanh hơn sinh token nhiều lần nên không phải nghẽn chính.
- **Thử lại nhân thời gian**: mỗi lần validator trượt là sinh lại *toàn bộ* section, prompt còn dài thêm bản trước. Trước thay đổi này timeout 300 giây áp cho *mỗi* lần gọi, nên xấu nhất 3 × 300 = 900+ giây rồi vẫn ra fallback — đúng con số 940–1045 giây của eval19.
- **Không stream thật**: `complete()` chờ đủ JSON rồi mới phát mọi đoạn một lúc. Người xem thấy màn hình trống suốt 50–143 giây dù UI ghi "hiển thị dần theo đoạn".

Kích thước context theo section (lá 1994-04-23, ký tự JSON, chưa trừ lexicon 20k chỉ dùng cho validator):

| Section | facts | kb | ký tự KB | ký tự context |
|---|---|---|---|---|
| overview | 51 | 36 | 24,7k | 67k |
| palace.quan_loc | 39 | 29 | 9,6k | 46k |
| current_decade | 42 | 32 | 11,4k | 50k |
| yearly | 64 | 42 | 15,3k | 61k |
| monthly | 133 | 136 | 39,8k | 113k |
| topic.career_finance | 66 | 59 | 31,7k | 93k |
| ask | 193 | 112 | 52,2k | 156k |

## 2. Audit chất lượng

### Rule-base cách cục (45 rule)
- Chất lượng định nghĩa tốt: có nguồn trang sách, modifier có lý do, test dùng lá thật (`real_chart`).
- **Cả 45 rule còn `status: draft`**, chưa rule nào qua verify (`agent_reviewed`).
- **43/45 rule scope `menh`, 2 rule `dien_trach`, 0 rule cho Quan Lộc, Tài Bạch, Phu Thê, Tật Ách…** Luận `palace.<cung>` các cung này không có cách cục nào (context chỉ lấy match của cung trọng tâm); chiều sâu ở đó chỉ đến từ tổ hợp sao (`kb/combos`, ~480 entry).
- Phủ trên 600 lá ngẫu nhiên: 7% lá không khớp rule nào; phân bố 1/2/3/4+ rule: 23%/33%/23%/15%. Rule hiếm nhất `luong_trung_hoa_cai` khớp 2/5760 lá (không chết, chỉ rất hiếm).
- Thiếu một số cách cục phổ biến trong thông lệ Việt (cần tuvi-expert xác minh nguồn trước khi viết): Hỏa Tham / Linh Tham, Mã Đầu Đới Kiếm, Âm Dương phản bối, Liêm Sát, Tử Phá, Cơ Lương, Kình Dương nhập miếu…

### Prompt và validator
- **Lỗi chữ trong system prompt**: "người opposite quanh" (sót từ đợt đổi định danh sang tiếng Anh, decision 012) — model đọc câu hướng dẫn mâu thuẫn tầng bị lẫn tiếng Anh. Đã sửa thành "người xung quanh", p25.
- Validator kỹ (sao ngoài dữ kiện, Hóa gán sai sao, đắc tính sao lưu, blocklist); các lỗi trình bày hay lặp được sửa tại chỗ thay vì bắt model viết lại — đúng hướng vì mỗi lần thử lại tốn cả section.
- KB thiếu `period_star.*` cho 69 key ở lưu nguyệt, 5–8 key ở hạn (chủ yếu phụ tinh: Thiên La, Văn Khúc, Bệnh Phù, Quan Phù…); đang dùng `star.*` thay, chấp nhận được.

### Cá nhân hóa
- `viewer` gửi cho model chỉ có giới tính, tuổi âm, năm xem, công việc, mối quan hệ, câu hỏi.
- Lá số đã tính **nạp âm, Cục, Mệnh chủ, Thân chủ, âm dương thuận/nghịch lý** (`chart.center`) nhưng không thành fact, không vào prompt, không có KB. Quan hệ sinh khắc Mệnh–Cục là điểm luận nền phổ biến ở tổng quan; thiếu nên bài tổng quan của hai lá cùng sao Mệnh nhưng khác nạp âm/Cục giống nhau. Thuận/nghịch lý còn tranh cãi (SPEC P5) nên chưa nên đưa vào.
- Cá nhân hóa theo người xem chỉ có hai trường tự do; chưa dùng phản hồi "Nghiệm lý" (người xem trả lời đúng/sai các chặng đã qua) để chỉnh bài sau.

## 3. Đã sửa trong nhánh này

1. `llm.ts`: log mỗi lần gọi có thời gian và token suy luận (`[llm] … X vào, Y ra (suy luận Z), N giây`) để đo nghẽn trên máy có key.
2. `interpret.ts`: một **ngân sách thời gian chung cho cả section** (`OPENAI_TIMEOUT_MS`, mặc định 300 giây) thay vì 300 giây mỗi lần gọi; hết ngân sách thì không thử lại. Xấu nhất từ ~15 phút xuống ~5 phút. Log tổng kết mỗi section (nguồn, số lần gọi, giây). Đánh đổi: bài cần thử lại sau một lần gọi dài có thể ra fallback thay vì đợi thêm.
3. `OPENAI_REASONING_EFFORT` (tùy chọn, mặc định không gửi): đặt `low` với model suy luận để giảm token suy luận.
4. Prompt p25: sửa "người opposite quanh".

Test: frontend 108/108 (thêm test ngân sách thời gian).

## 4. Đề xuất tiếp, xếp theo tác động

| # | Việc | Tác động | Cần quyết |
|---|---|---|---|
| A | Bỏ `statement` khỏi `claims` trong output schema (UI không dùng) | ước giảm 20–35% token ra → nhanh và rẻ tương ứng | đổi contract SPEC §7.4 |
| B | Đo `reasoning_tokens` bằng log mới; nếu lớn, đặt `OPENAI_REASONING_EFFORT=low` rồi chạy `eval_interpret.py` + `review_reports.py` so điểm | có thể giảm mạnh nhất nếu model suy luận | chạy eval (tốn token) |
| C | Stream thật: `stream: true`, phát đoạn ngay khi đủ, validator chạy cuối; trượt thì thay bài | thời gian thấy chữ đầu tiên từ 50–143 giây xuống vài giây | người xem có thể thấy bài bị thay |
| D | Luận trước `overview` khi mở `/chart` (chạy nền, ghi cache) | bấm nút là có ngay | tốn token cho người không bấm |
| E | Fact `destiny_base` (nạp âm, Cục, sinh khắc Mệnh–Cục, Mệnh chủ, Thân chủ) + KB có nguồn, vào overview | cá nhân hóa tầng nền | tuvi-expert viết KB |
| F | Rule cho Quan Lộc, Tài Bạch, Phu Thê (scope ≠ menh) và cách cục phổ biến còn thiếu | luận cung, chuyên đề có cách cục | tuvi-expert |
| G | Verify 45 rule `draft` → `agent_reviewed` | độ tin cậy | tuvi-expert |
| H | Lưu phản hồi "Nghiệm lý" vào `user_context` để bài sau nhấn mảng đã nghiệm | cá nhân hóa theo người | thiết kế UI |

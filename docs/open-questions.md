# Câu hỏi cần quyết định

Cập nhật 2026-10-22. Đã chốt E1–E3, P14, P18, R1, K1, K2, AI1, AI2, P3 và R2: **docs/decisions/007** (nguồn ở 006). Mỗi câu có phương án **đề xuất** (in đậm). Trả lời bằng mã câu (vd `E1: theo site`). Khi chốt thì ghi vào `docs/decisions/` và xóa khỏi đây.

Ưu tiên: 🔴 chặn milestone kế · 🟡 ảnh hưởng độ đúng lá số / nội dung · ⚪ có thể để sau.

## A. Lá số (engine)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| E4 ⚪ | Múi giờ miền Bắc 1947–1959 | SPEC ghi "cần xác minh"; đang tạm giống miền Nam. | **(a) giữ tạm, chờ nguồn** · (b) +7 cả giai đoạn | rất ít lá số |
| E5 ⚪ | Tý muộn: có đổi can chi ngày/giờ sang hôm sau? | SPEC: đổi cả ngày âm lẫn can chi ngày. tuvidaiviet: đổi ngày âm nhưng giữ can chi ngày/giờ của ngày cũ. Vị trí sao không phụ thuộc can chi ngày. | **(a) giữ SPEC** · (b) theo site | chỉ dòng can chi ngày/giờ ở Thiên bàn |
| E6 ⚪ | Còn làm `tools/crosscheck/` và `school_profile.yaml` (SPEC §5.3.1)? | Đã chọn tuvidaiviet làm chuẩn; các biến thể trường phái (P15 Lưu Hà, P16 Tứ Hóa, P18 Cô/Quả) đang cố định theo site. | (a) làm, cho phép đổi trường phái bằng config · **(b) bỏ khỏi MVP, ghi lại SPEC** | công sức; khả năng đổi trường phái |

## B. Cách cục (M3)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| R3 ⚪ | Xét cách cục cho cung nào? | Ban đầu chỉ xét cung Mệnh; từ 2026-12-16 có rule ở cung khác (đợt 14: 81 rule, 24 rule ngoài Mệnh). Engine hỗ trợ `scope: any`/từng cung. | **(a) Mệnh trước, mở rộng khi viết KB** · (b) thêm Thân, Quan, Tài ngay | panel các cung khác hiện "không có cách cục" |

## C. Luận giải AI (M5)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| AI3 🟡 | Chạy thử với model thật | Đã chạy lần đầu 2026-11-12 (`engine/tools/eval_interpret.py`, kết quả ở `docs/engine-luan-giai-checklist.md` mục 11): 8/8 qua validator, 50–143 giây một section. Chưa đo chi phí token; cache Postgres chưa chạy ở máy dev. | chạy thêm lá số, đo token; bật Postgres hoặc bỏ `DATABASE_URL` khi dev để dùng cache bộ nhớ | ngưỡng validator (SPEC §11 M5), ngân sách token |
| AI4 🟡 | Reviewer Agent (`pnpm review:rules/kb/reports`, SPEC §7.7) | Chưa làm; cần key như AI3. | **(a) làm sau AI3** · (b) làm ngay | duyệt rule + KB (R1) |
| AI5 ⚪ | Rate limit đang lưu trong bộ nhớ tiến trình (20 lần gọi AI / IP / 10 phút) | Đủ cho một instance; nhiều instance thì cần lưu chung (Postgres/Redis). | **(a) giữ tới khi deploy (P6)** · (b) chuyển sang Postgres | chống đốt token khi chạy nhiều instance |

## D. Sản phẩm & vận hành

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| P1 🟡 | Tên chính thức, logo, domain | SPEC: "Tử Vi" là tên tạm; logo chưa có. | bạn quyết | header, metadata, SEO |
| P2 ⚪ | Danh sách "Mối quan hệ" trong form | Đang: Độc thân / Đang tìm hiểu / Đã kết hôn / Ly thân, ly hôn. Công việc là ô chữ tự do. | **(a) giữ** · (b) đổi danh sách | ngữ cảnh cho luận giải AI |
| P4 ⚪ | Panel cung: chuyển sang dùng FactSheet của engine? | FE đang tự tính lại tam phương, sát tinh hội chiếu (trùng engine). | **(a) chuyển khi làm chip "căn cứ" ở M5** · (b) chuyển ngay | trùng logic hai nơi |
| P5 ⚪ | Cache `/api/chart` và giới hạn tần suất | SPEC: chart cacheable; rate limit cho `/api/interpret`. | **(a) làm cùng M5** · (b) làm ngay | hiệu năng, chi phí |
| P6 🟡 | Triển khai ở đâu? | SPEC chưa nói. Cần host Next.js + engine Python (+ Postgres ở M5). | vd Vercel + Fly.io/Render, hoặc một VPS Docker Compose | khi muốn cho người khác dùng |

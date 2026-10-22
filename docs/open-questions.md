# Câu hỏi cần quyết định

Cập nhật 2026-10-22, sau M1–M4. Kết quả đối chiếu nguồn cho E1, P14, P15, P16, P18, R2: **docs/decisions/006** (mỗi điểm có bảng nguồn và đề xuất). Mỗi câu có phương án **đề xuất** (in đậm). Trả lời bằng mã câu (vd `E1: theo site`). Khi chốt thì ghi vào `docs/decisions/` và xóa khỏi đây.

Ưu tiên: 🔴 chặn milestone kế · 🟡 ảnh hưởng độ đúng lá số / nội dung · ⚪ có thể để sau.

## A. Lá số (engine)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| E1 🟡 | Ngũ hành của sao (P7) theo nguồn nào? → **006: đề xuất theo đa số 4 nguồn** (6 sao theo site, 5 giữ lasotuvi, 3 chưa rõ) | Bảng lasotuvi khác tuvidaiviet ở 14/83 sao: Bát Tọa, Địa Võng, Hóa Khoa, Hóa Quyền, Hữu Bật, LN Văn Tinh, Phượng Các, Tam Thai, Thiên Khốc, Thiên Không, Thiên La, Thiên Phúc, Trực Phù, Tử Phù — gần trùng danh sách "cần chuyên gia chốt" của SPEC P7. Nguồn ghi hành nhất quán trên 34 lá số. | **(a) theo tuvidaiviet** (đồng bộ với các quyết định khác) · (b) giữ lasotuvi · (c) chờ chuyên gia | màu chữ sao; nội dung KB/AI nói về ngũ hành |
| E2 🟡 | Lấp 3 ô đắc tính chưa gặp? | Thiên Phủ ở Thân, Hóa Quyền ở Tuất, Hóa Khoa ở Tị chưa xuất hiện trong 36 golden nên đang để trống. | **(a) lấy thêm vài lá số chọn đúng các vị trí này từ tuvidaiviet** · (b) điền theo sách · (c) để trống | thiếu ký hiệu (M/V/Đ/B/H) ở vài lá số |
| E3 🟡 | Năm sinh 1943–1975 lấy gì làm chuẩn? | tuvidaiviet không có tham số miền Bắc/Nam nên golden chưa phủ giai đoạn múi giờ lệch. Engine theo bảng IANA (SPEC §5.2). | **(a) nhập tay 2–3 lá số có nguồn rõ miền** (vd Tết Mậu Thân 1968) · (b) dò xem site dùng múi giờ nào rồi theo site · (c) giữ IANA, chưa kiểm | lá số người sinh 1943–1975 |
| E4 ⚪ | Múi giờ miền Bắc 1947–1959 | SPEC ghi "cần xác minh"; đang tạm giống miền Nam. | **(a) giữ tạm, chờ nguồn** · (b) +7 cả giai đoạn | rất ít lá số |
| E5 ⚪ | Tý muộn: có đổi can chi ngày/giờ sang hôm sau? | SPEC: đổi cả ngày âm lẫn can chi ngày. tuvidaiviet: đổi ngày âm nhưng giữ can chi ngày/giờ của ngày cũ. Vị trí sao không phụ thuộc can chi ngày. | **(a) giữ SPEC** · (b) theo site | chỉ dòng can chi ngày/giờ ở Thiên bàn |
| E6 ⚪ | Còn làm `tools/crosscheck/` và `school_profile.yaml` (SPEC §5.3.1)? | Đã chọn tuvidaiviet làm chuẩn; các biến thể trường phái (P15 Lưu Hà, P16 Tứ Hóa, P18 Cô/Quả) đang cố định theo site. | (a) làm, cho phép đổi trường phái bằng config · **(b) bỏ khỏi MVP, ghi lại SPEC** | công sức; khả năng đổi trường phái |

## B. Cách cục (M3)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| R1 🔴 | Ai duyệt 30 định nghĩa cách cục (`status: draft`)? | SPEC §7.7: Reviewer Agent (LLM) hoặc chuyên gia. Agent cần OpenAI key và nguồn tham khảo ≥ 2/cách cục. | (a) bạn/chuyên gia đọc `engine/src/tuvi_engine/rules/*.yaml` · **(b) Reviewer Agent duyệt trước, người chốt chỗ agent báo** · (c) giữ draft tới M5 | độ tin cậy phần "Cách cục" và luận giải |
| R2 🟡 | Định nghĩa các cách cục nhiều cách hiểu | **Tam Hóa Liên Châu**: Lộc/Quyền/Khoa hội tam phương Mệnh (đang dùng) hay ba Hóa ở ba cung liền nhau? **Lộc Mã Giao Trì**: hội tam phương (đang dùng) hay Lộc–Mã đồng cung? **Phủ Tướng Triều Viên**: Phủ, Tướng luôn tam hợp nhau nên dễ khớp — thêm điều kiện? **Nhật Nguyệt Tịnh Minh**: chỉ cần cả hai sáng trong tam phương (đang dùng) hay vị trí cố định (Nhật Mão/Thìn/Tị, Nguyệt Dậu/Tuất/Hợi)? | nêu định nghĩa mong muốn, hoặc để R1 quyết | số lá số khớp từng cách cục |
| R3 ⚪ | Xét cách cục cho cung nào? | 30 rule hiện chỉ xét cung Mệnh. Engine hỗ trợ `scope: any`/từng cung. | **(a) Mệnh trước, mở rộng khi viết KB** · (b) thêm Thân, Quan, Tài ngay | panel các cung khác hiện "không có cách cục" |

## C. Nội dung & AI (M4–M5)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| K1 🔴 | Ai duyệt knowledge base? | M4 đã có 665 entry **bản nháp do AI viết** (`kb/`, `status: draft`), chưa có nguồn sách. SPEC: LLM nháp rồi người duyệt, không chép nguyên văn sách/web. | **(a) Reviewer Agent kiểm trước (M5), người đọc mẫu** · (b) bạn/chuyên gia đọc toàn bộ · (c) viết lại theo sách ở K2 | độ tin cậy nội dung hiển thị và luận giải |
| K2 🔴 | Danh sách sách/nguồn tham khảo được ghi trong `sources` | KB cần ghi nguồn tham khảo cho từng mục. | bạn cung cấp danh sách | M4 |
| K3 ✅ | ~~Câu chủ đề 12 cung (`PALACE_TOPIC`)~~ | Đã thay bằng KB `cung.*` (M4). | — | — |
| AI1 🔴 | OpenAI: model, ngân sách token, ai cấp key? | SPEC §7.4: OpenAI qua adapter, `OPENAI_MODEL`, `OPENAI_REVIEW_MODEL`, model rẻ cho dev. | chọn model + mức chi/tháng; cấp key qua `.env.local` (không commit) | M5, Reviewer Agent |
| AI2 🟡 | Postgres cho cache luận giải chạy ở đâu? | SPEC §9: một bảng `interpretation_cache`. | **(a) Docker local khi dev + dịch vụ managed khi deploy** · (b) SQLite khi dev | M5 |

## D. Sản phẩm & vận hành

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| P1 🟡 | Tên chính thức, logo, domain | SPEC: "Tử Vi" là tên tạm; logo chưa có. | bạn quyết | header, metadata, SEO |
| P2 ⚪ | Danh sách "Mối quan hệ" trong form | Đang: Độc thân / Đang tìm hiểu / Đã kết hôn / Ly thân, ly hôn. Công việc là ô chữ tự do. | **(a) giữ** · (b) đổi danh sách | ngữ cảnh cho luận giải AI |
| P3 ⚪ | Asset trống đồng | `trong_dong_dong_son.svg` có metadata "Recraft AI" (đã ghi ở ATTRIBUTION). `trong_dong.svg` (PNG bọc SVG) không dùng. | **(a) giữ ghi chú, xóa `trong_dong.svg`** · (b) vẽ lại trống đồng | bản quyền / dung lượng |
| P4 ⚪ | Panel cung: chuyển sang dùng FactSheet của engine? | FE đang tự tính lại tam phương, sát tinh hội chiếu (trùng engine). | **(a) chuyển khi làm chip "căn cứ" ở M5** · (b) chuyển ngay | trùng logic hai nơi |
| P5 ⚪ | Cache `/api/chart` và giới hạn tần suất | SPEC: chart cacheable; rate limit cho `/api/interpret`. | **(a) làm cùng M5** · (b) làm ngay | hiệu năng, chi phí |
| P6 🟡 | Triển khai ở đâu? | SPEC chưa nói. Cần host Next.js + engine Python (+ Postgres ở M5). | vd Vercel + Fly.io/Render, hoặc một VPS Docker Compose | khi muốn cho người khác dùng |

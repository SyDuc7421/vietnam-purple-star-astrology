# Câu hỏi cần quyết định

Cập nhật 2026-10-22. Đã chốt E1–E3, P14, P18, R1, K1, K2, AI1, AI2, P3 và R2: **docs/decisions/007** (nguồn ở 006). Mỗi câu có phương án **đề xuất** (in đậm). Trả lời bằng mã câu (vd `E1: theo site`). Khi chốt thì ghi vào `docs/decisions/` và xóa khỏi đây.

Ưu tiên: 🔴 chặn milestone kế · 🟡 ảnh hưởng độ đúng lá số / nội dung · ⚪ có thể để sau.

## A. Lá số (engine)

| # | Câu hỏi | Bối cảnh | Phương án | Ảnh hưởng |
|---|---|---|---|---|
| E4 ⚪ | Múi giờ miền Bắc 1947–1959 | SPEC ghi "cần xác minh"; đang tạm giống miền Nam. | **(a) giữ tạm, chờ nguồn** · (b) +7 cả giai đoạn | rất ít lá số |
| E5 ⚪ | Tý muộn: có đổi can chi ngày/giờ sang hôm sau? | SPEC: đổi cả ngày âm lẫn can chi ngày. tuvidaiviet: đổi ngày âm nhưng giữ can chi ngày/giờ của ngày cũ. Vị trí sao không phụ thuộc can chi ngày. | **(a) giữ SPEC** · (b) theo site | chỉ dòng can chi ngày/giờ ở Thiên bàn |
| E6 ⚪ | Còn làm `tools/crosscheck/` và `school_profile.yaml` (SPEC §5.3.1)? | Đã chọn tuvidaiviet làm chuẩn; các biến thể trường phái (P15 Lưu Hà, P16 Tứ Hóa, P18 Cô/Quả) đang cố định theo site. | (a) làm, cho phép đổi trường phái bằng config · **(b) bỏ khỏi MVP, ghi lại SPEC** | công sức; khả năng đổi trường phái |
| E7 ✅ | Năm Nhâm: Hóa Khoa ở Tả Phù hay Thiên Phủ? | Hán văn 「壬梁紫府武宿是」 (卷二, 安身命例) cho Thiên Phủ; engine để Tả Phù (P16, decision 006: 4/5 nguồn). 39/40 ô Tứ Hóa còn lại khớp, gồm cả Canh. 府 và 辅 đồng âm, có thể là dị bản (chưa xác minh). Chi tiết E7–E14: `docs/research/2026-12-18-bang-tinh-han-van.md` | **Chốt 2026-12-19: giữ Tả Phù, đã ghi Hán văn vào decision 006.** **(a) giữ Tả Phù, ghi Hán văn vào decision 006** · (b) đổi sang Thiên Phủ | lá năm Nhâm, đại hạn can Nhâm (decision 011), rule có Hóa Khoa |
| E8 ✅ | Đắc tính chính tinh: khi bản dịch Việt và Hán văn khác nhau thì theo bên nào? | Decision 008 chốt "sách là chuẩn" nhưng dựa vào bản dịch, vốn có thêm nhiều ô hãm so với Hán văn. So bảng 庙旺 (卷二, 安身命例): 89/168 ô khớp, 22 ô lệch qua hãm, 23 ô lệch tốt↔giữa, 34 ô chỉ khác mã cùng nhóm. | **Chốt 2026-12-19: giữ bảng hiện tại, xét từng nhóm.** **(a) giữ bảng hiện tại, chỉ xét từng nhóm E9–E14** · (b) theo bảng 庙旺 toàn bộ, phải chọn mã cho 利益 và 不得地 | (b) đổi tới 79 ô, kéo theo KB star_palace, rule và câu phú xét đắc tính, golden |
| E9 ✅ | Thất Sát ở Mão, Dậu, Thìn, Tuất có hãm không? | Engine: hãm. Hán văn thống nhất không hãm: 「七杀 庙辰戌丑未寅申 旺子午卯酉 平巳亥 无陷」 (卷三, 论诸星同垣…), 「卯酉宫旺地，与武曲同度」 (卷二, 一 命宫), bảng 庙旺 卷二. Decision 008 giữ engine vì bản dịch tự mâu thuẫn (tr. 39), nhưng bản dịch cũng ghi không có hãm địa. Cùng sao: Sửu, Mùi engine Đ, Hán 庙; Tỵ, Hợi engine V, Hán 平. | **Chốt 2026-12-19: theo Hán văn (decision 008, mục 2026-12-19).** **(a) theo Hán văn: Mão Dậu V, Thìn Tuất M, Sửu Mùi M, Tỵ Hợi B** · (b) giữ hãm như lasotuvi/tuvidaiviet | 5,4% lá có Thất Sát ở Mệnh tại 8 chi này (2,7% ở 4 chi hãm); KB Thất Sát, rule `that_sat_quan_loc`, `quan_tu_tai_da` |
| E10 ✅ | Phá Quân ở Dần, Thân, Tỵ, Hợi có hãm không? | Engine hãm 6 chi (thêm Mão, Dậu). Hán văn chỉ hãm Mão, Dậu: 「破军 庙子午 旺辰戌丑未 陷卯酉」 (卷三, 论诸星同垣…); 「寅申宫得地，甲庚丁己生人财官格」 (卷二, 一 命宫); Tỵ, Hợi chỉ bảng 庙旺 卷二 ghi 平和. Bản dịch tr. 40 lại ghi hãm cả 6 chi. | **Chốt 2026-12-19: giữ hãm, đã ghi chỗ lệch vào decision 008.** **(a) giữ hãm theo bản dịch và lasotuvi/tuvidaiviet, ghi chỗ lệch vào decision 008** · (b) theo Hán văn: Dần Thân Đ, Tỵ Hợi B | 2,7% lá có Phá Quân ở Mệnh tại 4 chi này; KB Phá Quân, rule `nhat_sinh_co_ban`, `quan_tu_tai_da` |
| E11 ✅ | 12 ô khác engine hãm, Hán văn không hãm: theo bên nào? | Cự Môn Tỵ 「旺子午巳亥」, Thái Âm Dần 「旺寅酉戌」 (卷三, 论诸星同垣…); Tham Lang Mão Dậu 「卯酉宫利益，与紫微同度」, Liêm Trinh Mão Dậu 「卯酉宫和平，与破军同度」, Thiên Đồng Dậu 「卯酉宫和平，乙丙辛生人」 và Thìn Tuất 「辰戌宫和平，丙丁生人」, Thái Dương Thân 「申宫得地与巨门同度」 và Dậu 「酉宫和平」, Thiên Cơ Dần 「寅申宫得地与太阴同度」 (卷二, 一 命宫). Bản dịch ghi hãm ở 7/12 ô, không nêu 5 ô (Thiên Đồng Thìn Tuất, Thái Dương Thân Dậu, Thiên Cơ Dần). Hán văn tự mâu thuẫn ở Thiên Đồng Tuất, Thái Dương Dậu. | **Chốt 2026-12-19: giữ hãm.** **(a) giữ hãm, ghi chỗ lệch** · (b) theo bảng 庙旺 cả 12 ô · (c) chỉ đổi 3 ô bản dịch không nêu và Hán văn nhất quán: Thiên Đồng Thìn B, Thái Dương Thân Đ, Thiên Cơ Dần Đ | 7,7% lá có một trong 12 ô ở Mệnh; KB 7 sao, rule xét Nhật Nguyệt hãm |
| E12 ✅ | Thiên Lương: Thân vượng, Dậu hãm (engine) hay ngược lại? | Hán văn 「天梁 庙子午寅卯辰戌 旺丑未 地酉 陷申巳亥」 (卷三, 论诸星同垣…), 卷二 cùng ý ở cả hai nguồn. Bản dịch tr. 37 giống engine. | **Chốt 2026-12-19: giữ.** **(a) giữ** · (b) theo Hán văn: Thân H, Dậu Đ | 1,0% lá có ở Mệnh; KB Thiên Lương, rule `quan_tu_tai_da`, `tai_am_thien_di` |
| E13 ✅ | Các ô decision 008 đã chốt nhưng lệch Hán văn | Tử Vi Tý V, Hán 「平子」; Thiên Phủ Mão V, Hán 「地卯巳申亥」 (卷三, 论诸星同垣…), nhưng 「卯宫入庙，酉宫旺地」 (卷二, 一 命宫); Liêm Trinh Tý Ngọ V, Hán 「子午宫和平，与天相同度」 (卷二, 一 命宫), trái đính chính 2026-10-24. Cùng nhóm khác mã: Tử Vi Sửu Mùi, Thái Âm Sửu (V, Hán 庙), Thiên Phủ Thân (B, Hán 得地). | **Chốt 2026-12-19: giữ decision 008.** **(a) giữ decision 008** · (b) theo Hán văn: Tử Vi Tý B, Thiên Phủ Mão Đ, Liêm Trinh Tý Ngọ B và 4 ô cùng nhóm | 5,5% lá có ở Mệnh; Liêm Trinh Tý Ngọ kéo theo KB Liêm Tướng và câu phú `liem_tuong_mieu` |
| E14 ✅ | 45 ô lệch còn lại, không ô nào qua hãm | 15 ô tốt↔giữa: Tử Vi Mão Dậu Thìn Tuất, Thiên Cơ Thân, Thái Dương Sửu, Vũ Khúc Dần Thân, Thiên Đồng Dần, Thiên Phủ Dậu, Thái Âm Mùi Thân, Thiên Tướng Sửu Thìn Tuất; vd 「紫微 庙丑未午 旺寅申卯酉巳亥 平子 无陷」 (卷三, 论诸星同垣…). 30 ô chỉ khác mã cùng nhóm (M/V, Đ/B). Từng ô: mục 2.2, 2.3 của báo cáo. | **Chốt 2026-12-19: giữ.** **(a) giữ** · (b) đổi 15 ô tốt↔giữa · (c) đổi cả 45 ô | 15 ô: 8,4% lá có ở Mệnh, đổi nhóm KB; 30 ô: chủ yếu đổi chữ hiển thị |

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

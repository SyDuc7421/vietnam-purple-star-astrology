# Đối chiếu bảng tĩnh của engine với Hán văn 紫微斗數全書 卷一–三

2026-12-18 · chỉ báo cáo, không đổi code hay bảng · Task 5 của `docs/superpowers/plans/2026-12-18-rule-ground-truth.md`

## Tóm tắt

| Bảng | Số ô | Khớp | Lệch | Sách không nói |
|---|---|---|---|---|
| Tứ Hóa (10 can × 4) | 40 | 39 | 1 (Nhâm, Hóa Khoa) | 0 |
| Đắc tính (14 chính tinh × 12 chi), so với bảng 庙旺 卷二 | 168 | 89 (75 đúng mã, 14 gần) | 79 (34 cùng nhóm khác mã, 23 tốt↔giữa, 22 qua ranh giới hãm) | 0 |

So riêng với hai nguồn Hán còn lại:

| Nguồn | Khớp | Cùng nhóm khác mã | Tốt↔giữa | Qua hãm | Không nói |
|---|---|---|---|---|---|
| 卷二 一 命宫 | 85 | 33 | 18 | 23 | 9 |
| 卷三 论诸星同垣… | 75 | 30 | 13 | 8 | 42 |

- Patch P16 năm Canh đúng Hán văn. Năm Nhâm, Hán văn cho Hóa Khoa ở Thiên Phủ, engine đặt ở Tả Phù.
- `BRIGHTNESS_BOOK` làm engine gần Hán văn hơn: số ô lệch qua hãm từ 29 (bảng nền) còn 22. Trong 31 ô chính tinh: 25 khớp, 4 cùng nhóm khác mã, 2 lệch tốt↔giữa (Tử Vi Tý, Thiên Phủ Mão), 0 lệch qua hãm.
- Phá Quân: engine hãm ở 6 chi, Hán văn chỉ hãm ở Mão, Dậu.
- Thất Sát: engine hãm ở Mão, Dậu, Thìn, Tuất; cả ba nguồn Hán đều cho vượng hoặc miếu, 卷三 ghi 无陷.
- Quét 20.232 lá (1940–1999, cách 13 ngày, 12 giờ, nam): 13,7% lá có chính tinh ở Mệnh nằm ở ô lệch qua hãm; 25,9% nếu tính cả ô tốt↔giữa.

## Phương pháp

| Nguồn Hán | Vị trí | Độ phủ |
|---|---|---|
| Bảng 庙旺 7 bậc (nguồn so chính) | 卷二, 安身命例, bảng cuối mục | 168/168 ô |
| Dòng "X宫…" của từng sao | 卷二, 一 命宫 | 159/168 ô |
| Dòng "sao 庙… 旺… 陷…" | 卷三, 论诸星同垣各司所宜分别富贵贫贱夭寿 | 126/168 ô |
| Câu lẻ | 卷一, các mục 問…所主, 斗数骨髓赋, 十二宫诸星失陷… | chỉ dùng để tìm mâu thuẫn |

- Engine: giá trị hiệu lực đọc từ `build_chart`, đủ 168 ô (ưu tiên `BRIGHTNESS_BOOK`, rồi lasotuvi `DiaBan.py`, rồi `BRIGHTNESS_EXTRA` cho Thiên Phủ).
- Quy bậc: 庙=M, 旺=V, 得地=Đ, 平和=B, 落陷=H.
- Engine không có mã cho 利益 và 不得地 (diễn giải): 利益 coi là khớp gần với Đ, B; 不得地 khớp gần với B, H.
- Ba nhóm: tốt (M, V), giữa (Đ, B), hãm (H), như decision 008. Lệch khác nhóm đổi nhóm KB; lệch cùng nhóm chủ yếu đổi chữ hiển thị.
- Câu trong 「」 và các dòng trích của 卷二 一 命宫 đã kiểm bằng `classics.find`. Ô của bảng 庙旺 dẫn theo dòng chi và cột bậc, vì `find` nối liền các cột.

## 1. Tứ Hóa

Nguồn: 卷二, 安身命例, đoạn 安禄权科忌四星变化诀. Thứ tự chữ là Lộc, Quyền, Khoa, Kỵ; sách tự giải ví dụ 「如甲生人廉贞化禄、破军化权、武曲化科、太阳化忌是也」.

| Can | Hán | Lộc | Quyền | Khoa | Kỵ | Kết quả |
|---|---|---|---|---|---|---|
| Giáp | 「甲廉破武阳」 | Liêm Trinh | Phá Quân | Vũ Khúc | Thái Dương | khớp 4/4 |
| Ất | 「乙机梁紫月」 | Thiên Cơ | Thiên Lương | Tử Vi | Thái Âm | khớp 4/4 |
| Bính | 「丙同机昌廉贞」 | Thiên Đồng | Thiên Cơ | Văn Xương | Liêm Trinh | khớp 4/4 |
| Đinh | 「丁月同机巨门」 | Thái Âm | Thiên Đồng | Thiên Cơ | Cự Môn | khớp 4/4 |
| Mậu | 「戊贪月弼机」 | Tham Lang | Thái Âm | Hữu Bật | Thiên Cơ | khớp 4/4 |
| Kỷ | 「己武贪梁曲」 | Vũ Khúc | Tham Lang | Thiên Lương | Văn Khúc | khớp 4/4 |
| Canh | 「庚日武阴同」 | Thái Dương | Vũ Khúc | Thái Âm | Thiên Đồng | khớp 4/4 |
| Tân | 「辛巨阳曲昌」 | Cự Môn | Thái Dương | Văn Khúc | Văn Xương | khớp 4/4 |
| Nhâm | 「壬梁紫府武」 | Thiên Lương | Tử Vi | **Thiên Phủ** (engine: Tả Phù) | Vũ Khúc | **lệch Khoa** (E7) |
| Quý | 「癸破巨阴贪狼」 | Phá Quân | Cự Môn | Thái Âm | Tham Lang | khớp 4/4 |

Câu khác liên quan:

| Câu | Vị trí | Nhận xét |
|---|---|---|
| 「贪狼癸生人不宜，天同庚生人不宜，天机戊生人不宜，巨门丁生人不宜，太阳甲生人不宜，廉贞丙生人不宜，武曲壬生人不宜」 | 卷三, 论立命行限宫歌 | trùng Hóa Kỵ của 7 can, gồm Canh là Thiên Đồng |
| 「不宜六庚生人」 (nói về Thiên Đồng) | 卷一, 問天同星所主若何？ | hợp với Canh Kỵ Thiên Đồng |
| 「天同戌宫为反背，丁人化吉主大贵」, 「巨门辰戌为陷地，辛人化吉禄峥嵘」 | 卷一, 斗数骨髓赋 | hợp bảng: Đinh Đồng hóa Quyền, Tân Cự hóa Lộc |
| 「天同在戌化忌，丁生人遇吉，巨门在辰化忌辛生人返佳」 | 卷二, 一 命宫 | sách tự mâu thuẫn: theo bảng, Đinh không Kỵ Thiên Đồng, Tân không Kỵ Cự Môn |
| 「巨门辰宫化忌辛人命遇反为奇」 | 卷三, 论诸星同垣… | như trên; 卷一 viết 化吉, nên 化忌 có thể là lỗi chép (diễn giải) |

府 và 辅 đồng âm, nên 府 ở dòng Nhâm có thể là dị bản của 左辅; chưa xác minh.

## 2. Đắc tính 14 chính tinh

Mỗi ô: mã engine, bậc trong bảng 卷二, kết quả. `*` là ô lấy từ `BRIGHTNESS_BOOK`.
✓ khớp · ≈ khớp gần · ~ cùng nhóm khác mã · ≠ tốt↔giữa · ✗ qua ranh giới hãm. 得=得地, 利=利益, 平=平和, 不=不得地, 陷=落陷.

| Sao | Tý | Sửu | Dần | Mão | Thìn | Tỵ | Ngọ | Mùi | Thân | Dậu | Tuất | Hợi |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Tử Vi | V* 平 ≠ | V* 庙 ~ | M 旺 ~ | B 旺 ≠ | V 得 ≠ | M 旺 ~ | M 庙 ✓ | V* 庙 ~ | M 旺 ~ | B 旺 ≠ | V 得 ≠ | V* 旺 ✓ |
| Thiên Cơ | M* 庙 ✓ | H* 陷 ✓ | H 得 ✗ | M 旺 ~ | B* 利 ≈ | B* 平 ✓ | M* 庙 ✓ | H* 陷 ✓ | V 得 ≠ | M 旺 ~ | B* 利 ≈ | B* 平 ✓ |
| Thái Dương | H 陷 ✓ | Đ 不 ≠ | V 旺 ✓ | V 庙 ~ | V 旺 ✓ | M 旺 ~ | M 旺 ~ | Đ 得 ✓ | H 得 ✗ | H 平 ✗ | H 不 ≈ | H 陷 ✓ |
| Vũ Khúc | V 旺 ✓ | M 庙 ✓ | V 得 ≠ | Đ 利 ≈ | M 庙 ✓ | B* 平 ✓ | V 旺 ✓ | M 庙 ✓ | V 得 ≠ | Đ 利 ≈ | M 庙 ✓ | B* 平 ✓ |
| Thiên Đồng | V 旺 ✓ | H 不 ≈ | M 利 ≠ | Đ 平 ~ | H 平 ✗ | M* 庙 ✓ | H 陷 ✓ | H 不 ≈ | M 旺 ~ | H 平 ✗ | H 平 ✗ | M* 庙 ✓ |
| Liêm Trinh | V 平 ≠ | Đ 利 ≈ | V 庙 ~ | H 平 ✗ | B* 利 ≈ | H 陷 ✓ | V 平 ≠ | Đ 利 ≈ | V 庙 ~ | H 平 ✗ | B* 利 ≈ | H 陷 ✓ |
| Thiên Phủ | M 庙 ✓ | M* 庙 ✓ | M 庙 ✓ | V* 得 ≠ | V 庙 ~ | Đ 得 ✓ | M 旺 ~ | M* 庙 ✓ | B* 得 ~ | B 旺 ≠ | V 庙 ~ | Đ 得 ✓ |
| Thái Âm | V 庙 ~ | V* 庙 ~ | H 旺 ✗ | H 陷 ✓ | H 陷 ✓ | H 陷 ✓ | H 不 ≈ | Đ 不 ≠ | V 利 ≠ | M 旺 ~ | M 旺 ~ | M 庙 ✓ |
| Tham Lang | V* 旺 ✓ | M 庙 ✓ | Đ 平 ~ | H 利 ✗ | V 庙 ~ | H 陷 ✓ | V* 旺 ✓ | M 庙 ✓ | Đ 平 ~ | H 利 ✗ | V 庙 ~ | H 陷 ✓ |
| Cự Môn | V 旺 ✓ | H 不 ≈ | V 庙 ~ | M 庙 ✓ | H 陷 ✓ | H 旺 ✗ | V 旺 ✓ | H 不 ≈ | M* 庙 ✓ | M 庙 ✓ | H 陷 ✓ | V* 旺 ✓ |
| Thiên Tướng | V 庙 ~ | Đ 庙 ≠ | M 庙 ✓ | H 陷 ✓ | V 得 ≠ | Đ 得 ✓ | V 庙 ~ | Đ 得 ✓ | M 庙 ✓ | H 陷 ✓ | V 得 ≠ | Đ 得 ✓ |
| Thiên Lương | V 庙 ~ | V* 旺 ✓ | V 庙 ~ | V 庙 ~ | M 庙 ✓ | H 陷 ✓ | M 庙 ✓ | V* 旺 ✓ | V 陷 ✗ | H 得 ✗ | M 庙 ✓ | H 陷 ✓ |
| Thất Sát | M 旺 ~ | Đ 庙 ≠ | M 庙 ✓ | H 旺 ✗ | H 庙 ✗ | V 平 ≠ | M 旺 ~ | Đ 庙 ≠ | M 庙 ✓ | H 旺 ✗ | H 庙 ✗ | V 平 ≠ |
| Phá Quân | M 庙 ✓ | V 旺 ✓ | H 得 ✗ | H 陷 ✓ | V* 旺 ✓ | H 平 ✗ | M 庙 ✓ | V 旺 ✓ | H 得 ✗ | H 陷 ✓ | V* 旺 ✓ | H 平 ✗ |

Dòng nguyên văn của 卷三 (mục 论诸星同垣各司所宜分别富贵贫贱夭寿), dùng cho cột 卷三 ở các bảng dưới (贪狠 là chữ trong corpus):

| Sao | Dòng 卷三 |
|---|---|
| Tử Vi | 紫微 庙丑未午 旺寅申卯酉巳亥 平子 无陷 |
| Thiên Phủ | 天府 庙子丑未寅辰戌 旺午酉 地卯巳申亥 无陷 |
| Thiên Tướng | 天相 庙子午丑寅申 地辰戌巳亥未 陷卯酉 |
| Thiên Lương | 天梁 庙子午寅卯辰戌 旺丑未 地酉 陷申巳亥 |
| Thiên Đồng | 天同 庙巳亥 旺子申 陷午 |
| Thiên Cơ | 天机 庙子午 旺辰酉 陷丑未 |
| Thái Dương | 太阳 庙卯 旺寅辰巳午 陷子 |
| Thái Âm | 太阴 庙亥子丑 旺寅酉戌 陷卯辰巳 |
| Vũ Khúc | 武曲 庙辰戌丑未 旺子午 平巳亥 无失陷 |
| Tham Lang | 贪狠 庙辰戌丑未 旺子午 陷巳亥 |
| Liêm Trinh | 廉贞 庙寅申 利辰戌丑未 陷巳亥 |
| Cự Môn | 巨门 庙寅申卯酉 旺子午巳亥 陷辰戌 |
| Thất Sát | 七杀 庙辰戌丑未寅申 旺子午卯酉 平巳亥 无陷 |
| Phá Quân | 破军 庙子午 旺辰戌丑未 陷卯酉 |

### 2.1 Lệch qua ranh giới hãm (22 ô)

| Sao | Chi | Engine | Bảng 卷二 | 卷二 一 命宫 | 卷三 (bậc đọc ra) | Câu hỏi |
|---|---|---|---|---|---|---|
| Thiên Cơ | Dần | H | 得地 | 寅申宫得地与太阴同度 | không nói | E11 |
| Thái Dương | Thân | H | 得地 | 寅宫旺申宫得地与巨门同度 | không nói | E11 |
| Thái Dương | Dậu | H | 平和 | 卯宫庙酉宫和平 | không nói | E11 |
| Thiên Đồng | Thìn, Tuất | H | 平和 | 辰戌宫和平 | không nói | E11 |
| Thiên Đồng | Dậu | H | 平和 | 卯酉宫和平 | không nói | E11 |
| Liêm Trinh | Mão, Dậu | H | 平和 | 卯酉宫和平 | không nói | E11 |
| Thái Âm | Dần | H | 旺 | 子丑寅宫入庙 | 旺 | E11 |
| Tham Lang | Mão, Dậu | H | 利益 | 卯酉宫利益 | không nói | E11 |
| Cự Môn | Tỵ | H | 旺 | 巳亥旺宫单守 | 旺 | E11 |
| Thiên Lương | Thân | V | 落陷 | 寅宫入庙申宫陷地 | 落陷 | E12 |
| Thiên Lương | Dậu | H | 得地 | 卯宫入庙酉宫得地 | 得地 | E12 |
| Thất Sát | Mão, Dậu | H | 旺 | 卯酉宫旺地 | 旺 | E9 |
| Thất Sát | Thìn, Tuất | H | 庙 | 辰戌宫入庙 | 庙 | E9 |
| Phá Quân | Dần, Thân | H | 得地 | 寅申宫得地 | không nói | E10 |
| Phá Quân | Tỵ, Hợi | H | 平和 | 巳亥宫与武曲同度 (không ghi bậc) | không nói | E10 |

Phá Quân Tỵ, Hợi chỉ có bảng 庙旺 cho bậc 平和; hai nguồn kia không ghi bậc.

### 2.2 Lệch tốt↔giữa (23 ô)

| Sao | Chi | Engine | Bảng 卷二 | 卷二 一 命宫 | 卷三 (bậc đọc ra) | Câu hỏi |
|---|---|---|---|---|---|---|
| Tử Vi | Tý | V* | 平和 | 子宫喜丁己庚生人贵格 (không ghi bậc) | 平和 | E13 |
| Tử Vi | Mão, Dậu | B | 旺 | 卯酉宫贪狼同度 (không ghi bậc) | 旺 | E14 |
| Tử Vi | Thìn, Tuất | V | 得地 | 辰戌宫得地与天相同度 | không nói | E14 |
| Thiên Cơ | Thân | V | 得地 | 寅申宫得地与太阴同度 | không nói | E14 |
| Thái Dương | Sửu | Đ | 不得地 | 丑宫陷未宫得地与太阴同度 | không nói | E14 |
| Vũ Khúc | Dần, Thân | V | 得地 | 寅申宫得地 | không nói | E14 |
| Thiên Đồng | Dần | M | 利益 | 寅宫利申宫旺 | không nói | E14 |
| Liêm Trinh | Tý, Ngọ | V | 平和 | 子午宫和平 | không nói | E13 |
| Thiên Phủ | Mão | V* | 得地 | 卯宫入庙，酉宫旺地 | 得地 | E13 |
| Thiên Phủ | Dậu | B | 旺 | 卯宫入庙，酉宫旺地 | 旺 | E14 |
| Thái Âm | Mùi | Đ | 不得地 | 午宫陷未申宫利益 | không nói | E14 |
| Thái Âm | Thân | V | 利益 | 午宫陷未申宫利益 | không nói | E14 |
| Thiên Tướng | Sửu | Đ | 庙 | 丑宫入庙未宫得地 | 庙 | E14 |
| Thiên Tướng | Thìn, Tuất | V | 得地 | 辰戌宫得地 | 得地 | E14 |
| Thất Sát | Sửu, Mùi | Đ | 庙 | 丑未宫入庙 | 庙 | E9 |
| Thất Sát | Tỵ, Hợi | V | 平和 | 巳亥宫和平 | 平和 | E9 |

### 2.3 Cùng nhóm, khác mã (34 ô)

| Sao | Chi | Engine | Bảng 卷二 | 卷二 一 命宫 | 卷三 (bậc đọc ra) | Câu hỏi |
|---|---|---|---|---|---|---|
| Tử Vi | Sửu, Mùi | V* | 庙 | 丑未宫入庙与破军同度 | 庙 | E13 |
| Tử Vi | Dần, Thân | M | 旺 | 寅申宫旺地与天府同度 | 旺 | E14 |
| Tử Vi | Tỵ | M | 旺 | 巳亥宫旺地与七杀同度 | 旺 | E14 |
| Thiên Cơ | Mão | M | 旺 | 卯酉宫旺地与巨门同度 | không nói | E14 |
| Thiên Cơ | Dậu | M | 旺 | 卯酉宫旺地与巨门同度 | 旺 | E14 |
| Thái Dương | Mão | V | 庙 | 卯宫庙酉宫和平 | 庙 | E14 |
| Thái Dương | Tỵ | M | 旺 | 巳宫旺财官格。亥宫陷逢杀孤寡贫穷 | 旺 | E14 |
| Thái Dương | Ngọ | M | 旺 | 子宫陷午宫旺 | 旺 | E14 |
| Thiên Đồng | Mão | Đ | 平和 | 卯酉宫和平 | không nói | E14 |
| Thiên Đồng | Thân | M | 旺 | 寅宫利申宫旺 | 旺 | E14 |
| Liêm Trinh | Dần, Thân | V | 庙 | 寅宫和平，甲庚己生人贵格。申宫入庙甲庚戊生人贵格 | 庙 | E14 |
| Thiên Phủ | Thìn, Tuất | V | 庙 | 辰戌宫入庙 | 庙 | E14 |
| Thiên Phủ | Ngọ | M | 旺 | 子午宫与武曲同度 (không ghi bậc) | 旺 | E14 |
| Thiên Phủ | Thân | B* | 得地 | 寅宫入庙，申宫得地 | 得地 | E13 |
| Thái Âm | Tý | V | 庙 | 子丑寅宫入庙 | 庙 | E14 |
| Thái Âm | Sửu | V* | 庙 | 子丑寅宫入庙 | 庙 | E13 |
| Thái Âm | Dậu, Tuất | M | 旺 | 酉戌亥宫入庙 | 旺 | E14 |
| Tham Lang | Dần, Thân | Đ | 平和 | 寅申宫和平 | không nói | E14 |
| Tham Lang | Thìn, Tuất | V | 庙 | 辰戌宫入庙 | 庙 | E14 |
| Cự Môn | Dần | V | 庙 | 寅申宫入庙 | 庙 | E14 |
| Thiên Tướng | Tý, Ngọ | V | 庙 | 子午宫入庙 | 庙 | E14 |
| Thiên Lương | Tý | V | 庙 | 子午宫入庙 | 庙 | E14 |
| Thiên Lương | Dần | V | 庙 | 寅宫入庙申宫陷地 | 庙 | E14 |
| Thiên Lương | Mão | V | 庙 | 卯宫入庙酉宫得地 | 庙 | E14 |
| Thất Sát | Tý, Ngọ | M | 旺 | 子午宫旺地 | 旺 | E14 |

## 3. Hán văn tự mâu thuẫn

13 ô các nguồn Hán cho kết luận khác nhóm:

| Ô | Một bên | Bên kia | Engine |
|---|---|---|---|
| Thiên Cơ Tý, Ngọ | 庙 ở bảng 卷二, 卷二 一 命宫, 卷三; 「辰戌子午地，入廟有功名」 (卷一, 問天機所主如何？) | 「子午天机丑巨铃，此星落陷果为真」 (卷一, 十二宫诸星失陷破格诀) | M |
| Thiên Cơ Thìn, Tuất | 「辰戌宫利益与天梁同度」 (卷二, 一 命宫), bảng 利益 | 入廟 theo câu 卷一 trên; 卷三 cho Thìn 旺 | B |
| Thái Dương Dậu | 「卯宫庙酉宫和平」 (卷二, 一 命宫), bảng 平和 | 「酉逢机巨日无精」 (卷一, 十二宫诸星失陷贫贱论) | H |
| Thiên Đồng Tuất | 「辰戌宫和平，丙丁生人利达」 (卷二, 一 命宫), bảng 平和 | 「天同戌宫为反背」 (卷一, 斗数骨髓赋) | H |
| Liêm Trinh Dần | 庙 ở bảng và 卷三 | 「寅宫和平，甲庚己生人贵格」 (卷二, 一 命宫) | V |
| Thiên Phủ Mão | 得地 ở bảng và 卷三 | 「卯宫入庙，酉宫旺地」 (卷二, 一 命宫) | V |
| Thái Âm Mùi | 「午宫陷未申宫利益」 (卷二, 一 命宫) | 「以卯辰巳午未為陷地」 (卷一, 問太陰星所主若何？); bảng 不得地 | Đ |
| Cự Môn Thìn, Tuất | 「辰戌宫和平，癸辛生人主贵」 (卷二, 一 命宫) | 落陷 ở bảng và 卷三; 「巨门辰戌为陷地」 (卷一, 斗数骨髓赋) | H |
| Thất Sát Tỵ, Hợi | 平和 ở cả ba nguồn | 「贪杀巳亥居陷地」 (卷一, 十二宫诸星失陷贫贱论) | V |

Bốn ô khác chỉ lệch giữa 不得地 và 陷: Thái Dương Sửu, Tuất; Thái Âm Ngọ; Cự Môn Sửu.
Câu 「辰休戌囚贪贞陷」 (卷一, 十二宫诸星失陷贫贱论) mơ hồ nên không tính.

## 4. Bản dịch Việt khác Hán văn ở đâu

Decision 008 dựa vào danh sách từng sao trong bản dịch (`part-02.md`). Danh sách này cùng kiểu với dòng 卷三 nhưng khác nội dung, nhất là có thêm ô hãm. Chưa biết do ấn bản khác hay do dịch.

| Sao | Trang | Bản dịch khác Hán văn |
|---|---|---|
| Tử Vi | 21 | Tý vượng (Hán 平); Mão, Dậu bình (Hán 旺); Sửu, Mùi vượng (Hán 庙) |
| Thiên Đồng | 28 | thêm hãm Sửu, Mùi, Dậu; 卷三 chỉ 陷午 |
| Liêm Trinh | 29 | thêm hãm Mão, Dậu; thêm Tý, Ngọ, bậc tùy cách ngắt câu |
| Thái Âm | 31 | Dần hãm (Hán 旺) |
| Tham Lang | 32 | thêm hãm Mão, Dậu (bảng 利益) |
| Cự Môn | 34 | Tỵ hãm (Hán 旺); thêm hãm Sửu, Mùi (bảng 不得地) |
| Thiên Lương | 37 | Thân vượng, Dậu hãm (Hán 陷 và 地) |
| Thất Sát | 39 | Tý, Ngọ miếu; Mão, Dậu, Sửu, Mùi bình (Hán 旺, 庙); cũng ghi không có hãm địa |
| Phá Quân | 40 | thêm hãm Dần, Thân, Tỵ, Hợi; 卷三 chỉ 陷卯酉 |

Hai lý do trong decision 008 cần xem lại:

- **Thất Sát** được giữ theo engine vì bản dịch tự mâu thuẫn. Bốn ô engine để hãm thì Hán văn thống nhất là không hãm.
- **Liêm Trinh Tý, Ngọ** được đính chính thành miếu. Hán văn ghi 平和 (bảng; 「子午宫和平，与天相同度」, 卷二 一 命宫) và 卷三 không nêu hai chi này. Câu 「仲由威猛廉贞入庙遇将军」 (卷一, 斗数骨髓赋) không đủ để kết luận: 将军 cũng là tên một sao vòng Bác Sĩ (diễn giải).

## 5. Câu hỏi đã thêm vào `docs/open-questions.md`

| Mã | Nội dung | Số ô lệch |
|---|---|---|
| E7 | Hóa Khoa năm Nhâm | 1 (Tứ Hóa) |
| E8 | Chọn chuẩn đắc tính: bản dịch Việt hay Hán văn | chung |
| E9 | Thất Sát | 8 |
| E10 | Phá Quân Dần, Thân, Tỵ, Hợi | 4 |
| E11 | 12 ô engine hãm, Hán văn không hãm | 12 |
| E12 | Thiên Lương Thân, Dậu | 2 |
| E13 | Các ô decision 008 đã chốt mà lệch Hán văn | 8 |
| E14 | Các ô lệch nhẹ còn lại | 45 |

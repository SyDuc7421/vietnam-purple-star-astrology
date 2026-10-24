# 009 — Đắc tính phụ tinh theo Tử Vi Đẩu Số Toàn Thư

- Trạng thái: **đã chốt** (người dùng, 2026-10-24) · tiếp docs/decisions/008

## Bối cảnh
Đợt đối chiếu engine, rule, KB với sách (2026-10-24) so thêm bảng miếu hãm phụ tinh (part-03). Bốn sao lệch qua ranh giới hãm, và KB đã viết theo sách nên giao diện tự mâu thuẫn (vd Hóa Kỵ ở Tý hiện H, lời giải lại nói miếu).

## Quyết định
Sách là chuẩn (như 008): thêm vào `BRIGHTNESS_BOOK` mọi ô sách nêu rõ của 4 sao. Ô sách không nêu giữ bảng cũ (lasotuvi/tuvidaiviet).

| Sao | Ô theo sách | Nguồn |
|---|---|---|
| Hóa Kỵ | miếu Tý, Hợi; vượng Dần, Mão, Thân, Dậu | tr. 49 — sách dẫn lời người Việt; Trần Đoàn không nêu |
| Hóa Lộc | miếu Tý, Ngọ, Mão, Dậu | tr. 48 — phú nôm người Việt ("Tí Ngọ Mão Dậu là vùng tốt tươi") |
| Hỏa Tinh | miếu Dần, Ngọ, Tuất; bình Dậu, Sửu (Tị đã là đắc) | tr. 52 — bảng Trần Đoàn; hai ô miếu Tý, Mão của người Việt không dùng vì đã có bảng gốc |
| Thiên Hình | miếu Dần, Mão, Dậu, Tuất | tr. 55 — bài ca "Dần và Dậu Tuất, hoặc cung Mão tự nó sẽ sáng rực rỡ" |

Hệ quả: Hóa Kỵ chỉ còn hãm ở Tị, Ngọ (sách không nêu hai ô này; Thìn, Tuất, Sửu, Mùi giữ đắc). Ghi chú "đắc địa" của rule `hoa_ky_thu_menh` (levels M, V, Đ) nay khớp câu "Kỵ nhập miếu" mà rule dẫn.

**Không đổi** (sách tự mâu thuẫn hoặc người dịch bác):
- Văn Xương, Văn Khúc: người dịch ghi miếu hãm của Văn Xương "lung tung", bài ca, câu phú, bảng liệt kê mỗi chỗ một khác (tr. 42).
- Đà La ở Tị, Hợi: bảng ghi bình, câu phú kế bên "Đà La Tị, Hợi, Dần, Thân …" lại cho là xấu (tr. 51).
- Kình Dương ở Tý: bảng ghi vượng, câu phú "Kình Dương Tí, Ngọ, Mão, Dậu …" ghi hãm (tr. 50).
- Thiên Khốc, Thiên Hư: người dịch bác bảng Mão, Dậu, Thân của La Hồng Tiên, lấy Tý, Ngọ (tr. 57).
- Hóa Quyền (Dần, Mão, Tị, Hợi), Hóa Khoa (Hợi, Dần, Thân, Tị) theo phú nôm: chỉ lệch giữa bậc tốt và giữa, chưa đổi.

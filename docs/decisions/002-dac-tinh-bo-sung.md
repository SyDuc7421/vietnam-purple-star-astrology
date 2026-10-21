# 002 — Đắc tính bổ sung cho phụ tinh và Tứ Hóa (P9)

- Trạng thái: **lập từ 30 lá số tham chiếu, kiểm trên 6 lá số held-out** · 2026-10-22

Bảng miếu/vượng/đắc/hãm của lasotuvi chỉ có 13 chính tinh (thiếu Thiên Phủ) và 15 phụ tinh. Bổ sung từ golden (`engine/tests/golden/`, nguồn tuvidaiviet.com — docs/decisions/005). Trên 36 lá số không có xung đột: cùng sao, cùng cung luôn cùng đắc tính.

## Quy tắc (`engine/src/tuvi_engine/stars.py`)
1. **Ưu tiên bảng lasotuvi** (đã sửa Văn Xương/Khúc ở Mão, Thìn — P17).
2. **`BRIGHTNESS_EXTRA`** — bảng theo cung, lập từ golden:
   - Đủ ô: Lộc Tồn (8 cung có thể đóng), Hóa Lộc (12 cung), Tang Môn và Bạch Hổ (đắc Dần Mão Thân Dậu, hãm nơi khác).
   - Gần đủ: Thiên Phủ (thiếu Thân), Hóa Quyền (thiếu Tuất), Hóa Khoa (thiếu Tị; Ngọ nguồn không ghi đắc tính).
   - Ô chưa gặp để trống, không đoán.
3. **`HAM_NGOAI_DAC`**: Hóa Kỵ, Đại Hao, Tiểu Hao, Thiên Khốc, Thiên Hư, Thiên Diêu, Thiên Mã chỉ có đắc/hãm — ngoài các ô "Đ" của lasotuvi là hãm. Khớp mọi ô trên 36 lá số. Thiên Hình không theo quy tắc này (chỉ ghi đắc).

## Đã bác bỏ
- "Hóa Lộc/Quyền/Khoa lấy đắc tính của sao đi kèm": sai ở lá số 1994 (Hóa Quyền H đi với Phá Quân M).

## Cần làm
Ô còn trống (Thiên Phủ ở Thân, Hóa Quyền ở Tuất, Hóa Khoa ở Tị) sẽ được điền khi golden gặp.

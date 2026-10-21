# 002 — Đắc tính bổ sung cho phụ tinh và Tứ Hóa (P9)

- Trạng thái: **một phần, suy từ lá số tham chiếu** · 2026-10-22

Bảng miếu/vượng/đắc/hãm của lasotuvi chỉ có 13 chính tinh (thiếu Thiên Phủ) và 15 phụ tinh. Chưa có nguồn đầy đủ nên chỉ bổ sung những gì quan sát được trên `engine/tests/golden/` (2 lá số, nguồn tuvidaiviet.com nhập tay).

## Quy tắc đang dùng (`engine/src/tuvi_engine/stars.py`)
1. **Ưu tiên bảng lasotuvi.**
2. **`BRIGHTNESS_EXTRA`**: chỉ điền đúng các ô thấy trên tham chiếu:
   Thiên Phủ (Dần M), Lộc Tồn (Dần M, Tỵ Đ), Tang Môn (Thân Đ, Tý H), Bạch Hổ (Dần Đ, Ngọ H), Hóa Lộc (Ngọ H, Dậu H), Hóa Quyền (Tý H, Sửu Đ), Hóa Khoa (Tuất V, Dậu H). Ô khác để trống, không đoán.
3. **`HAM_NGOAI_DAC`**: Hóa Kỵ, Đại Hao, Tiểu Hao, Thiên Khốc, Thiên Hư, Thiên Diêu, Thiên Mã chỉ có đắc/hãm. Ngoài các ô "Đ" trong bảng lasotuvi thì là hãm. Đây là **suy luận**: mỗi sao có ≥ 1 ô hãm trên tham chiếu, chưa thấy ô trống. Thiên Hình không theo quy tắc này (tham chiếu để trống ở Thìn, Hợi).

## Đã bác bỏ
- "Hóa Lộc/Quyền/Khoa lấy đắc tính của sao đi kèm": khớp lá số 2026 nhưng sai ở lá số 1994 (Hóa Quyền H đi với Phá Quân M, Hóa Khoa V đi với Vũ Khúc M).

## Cần làm
Mỗi lá số golden mới sẽ lộ ô sai/thiếu; bổ sung bảng khi có nguồn (sách hoặc đối chiếu ≥ 2 site Nam phái).

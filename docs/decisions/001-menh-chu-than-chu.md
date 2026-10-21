# 001 — Mệnh chủ, Thân chủ (P2)

- Trạng thái: **đã chọn theo tham chiếu, còn tranh cãi** · 2026-10-22

## Vấn đề
lasotuvi gốc tra bảng bằng **can** năm (lỗi index), ra Lộc Tồn / Thiên Lương cho lá số mẫu. SPEC v0.3 ghi "Mệnh chủ theo chi cung Mệnh, Thân chủ theo chi năm sinh".

## Phương án
1. Mệnh chủ theo chi cung Mệnh, Thân chủ theo chi năm (SPEC v0.3, cũng là cách iztro).
2. Cả hai theo chi năm sinh.

## Đối chiếu
| Lá số | Cung Mệnh | Năm | Tham chiếu | PA 1 | PA 2 |
|---|---|---|---|---|---|
| 01/10/2026 giờ Sửu nam | Thân | Ngọ | Phá Quân / Hỏa Tinh | Liêm Trinh / Hỏa Tinh | **Phá Quân / Hỏa Tinh** |
| 23/04/1994 giờ Thân nam | Thân | Tuất | Lộc Tồn / Văn Xương | Liêm Trinh / Văn Xương | **Lộc Tồn / Văn Xương** |
| Lá số mẫu SPEC (01/10/2026 giờ Mão nữ) | Ngọ | Ngọ | Phá Quân / Hỏa Tinh | khớp | khớp |

## Chọn
PA 2 — khớp cả 3 lá số tham chiếu. Lá số mẫu trong SPEC có Mệnh và năm cùng chi Ngọ nên không phân biệt được hai phương án; SPEC đã sửa lại dòng P2.

## Cần làm
Đối chiếu thêm nguồn Nam phái khác (`tools/crosscheck/`) trước khi bỏ cờ tranh cãi.

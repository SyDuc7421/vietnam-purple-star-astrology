# 005 — Đối chiếu 36 lá số tuvidaiviet.com: patch P13–P17, Tứ Hóa, lỗi nguồn

- Trạng thái: **đã áp dụng** · 2026-10-22 — P14 (Canh, Tân) và P18 được chốt lại ở docs/decisions/007
- Nguồn: `tuvidaiviet.com/api/board` (người dùng xác nhận có quyền dùng). Lấy bằng `engine/tools/fetch_reference.py`: 34 lá số chọn trước theo độ phủ SPEC §10.1, tên giả, gọi tuần tự cách 3 giây. Không lưu dữ liệu thô vào repo.

## Kết quả
30 lá số đầu (28 qua API + 2 nhập tay) dùng để tìm lỗi và lập bảng đắc tính. 6 lá số sau (held-out) chỉ dùng để kiểm: khớp 100% không cần sửa thêm, trừ Cô Thần/Quả Tú năm Thìn (P18).

## Sửa trong lasotuvi
| ID | Nội dung | Bằng chứng |
|---|---|---|
| P13 | Năm Tị Dậu Sửu: Hỏa khởi Mão, Linh khởi Tuất (gốc đảo) | 6/6 lá số năm Tị/Dậu/Sửu |
| P14 | Khôi/Việt: Giáp Mậu Sửu, Ất Kỷ Tý, Bính Đinh Hợi, Canh Tân Dần, Nhâm Quý Mão | các năm Đinh, Mậu, Canh, Tân, Nhâm |
| P15 | Lưu Hà: Đinh ở Thân, Canh ở Thìn | các năm Đinh, Canh — **còn tranh cãi**, sách khác ghi ngược |
| P16 | Tứ Hóa Canh: Khoa Thái Âm, Kỵ Thiên Đồng ("Nhật Vũ Âm Đồng"); Nhâm: Khoa Tả Phù ("Lương Tử Tả Vũ") | các năm Canh, Nhâm — **biến thể trường phái** (SPEC §5.3.1) |
| P17 | Đắc tính Văn Xương/Văn Khúc: Mão hãm, Thìn đắc | mọi lá số có Xương/Khúc ở Mão, Thìn |
| P18 | Năm Thìn: Cô Thần ở Thìn, Quả Tú ở Dần | 5/5 lá số năm Thìn, nhất quán |

Ngoài lasotuvi: Thân chủ năm Tý là Hỏa Tinh (cặp Tý–Ngọ), gốc ghi Linh Tinh.

## Chọn theo nguồn dù khác bảng truyền thống (người dùng chốt 2026-10-22)
- **P18 Cô Thần / Quả Tú năm Thìn**: bảng truyền thống "Dần Mão Thìn: Tị/Sửu"; nguồn ra Thìn/Dần cho năm Thìn (Dần, Mão vẫn Tị/Sửu). Người dùng chọn khớp nguồn.
- **P15, P16**: giữ theo nguồn.

## Chỗ nguồn được đánh giá là sai (`known_diffs` trong golden, không sửa engine)
1. **Tuần năm Đinh Dậu (2017)**: nguồn ghi "Thìn, Tý"; Tuần luôn ở hai cung liền nhau, tuần Giáp Ngọ → Thìn–Tỵ. Lỗi gõ.

## Hành vi nguồn khác SPEC
Tý muộn (`hour=24`): nguồn sang ngày âm hôm sau nhưng giữ can chi ngày/giờ của ngày cũ. Engine theo SPEC (đổi cả hai, docs/decisions/004); golden Tý muộn không so can chi ngày/giờ. Vị trí sao không phụ thuộc can chi ngày nên không ảnh hưởng lá số.

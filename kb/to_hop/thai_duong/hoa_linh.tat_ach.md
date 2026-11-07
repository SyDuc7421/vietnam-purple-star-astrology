---
key: to_hop.thai_duong_hoa_linh.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (bài ca Thái Dương: tứ sát Kình Đà, Hỏa Linh vây thì đau mắt), tr.90 (Tật Ách: Thái Dương hay đau đầu; cùng Thái Âm thêm Tứ Sát thì tổn ở mắt); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', 'hoa_tinh:M'], dan: [linh_tinh]}}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H', 'hoa_tinh:M']}, note: thiếu Linh Tinh}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H'], dan: [linh_tinh], ngo: [hoa_tinh]}, note: Hỏa Linh đều ở ngoài cung}
---
**Tính chất:** Thái Dương thuộc hỏa, ở Tật Ách chủ đầu, mắt, nhiệt trong người. Hỏa Tinh, Linh Tinh cũng là hỏa: một sao bùng nhanh, một sao âm ỉ. Lửa chồng lên lửa nên sách xếp vào nhóm làm đau mắt; theo thông lệ còn thêm chứng nóng trong, nhức đầu. Thái Dương hãm thì lửa không có chỗ thoát, triệu chứng hay tái lại; miếu vượng thì bùng lên rồi qua nhanh.

**Biểu hiện:** Mắt dễ đỏ, khô, cộm, hay viêm khi thức khuya hoặc làm việc ngoài nắng; thị lực có thể giảm từng đợt. Hay nhức đầu, bốc hỏa, nổi mụn, nhiệt miệng khi căng thẳng. Hỏa Tinh nghiêng về các đợt cấp, đến nhanh; Linh Tinh nghiêng về khó chịu kéo dài, khó gọi tên. Người này cũng dễ bị bỏng nhẹ, nóng do va chạm với nhiệt, bếp, máy móc tỏa nhiệt.

**Cần lưu ý:** Nên giữ nhịp ngủ, uống đủ nước, hạn chế đồ cay nóng và rượu khi đang mệt. Đeo kính râm khi nắng gắt, nghỉ mắt khi dùng màn hình lâu; đi khám khi mắt đỏ, đau, mờ kéo dài hoặc nhức đầu thường xuyên. Cẩn thận với lửa, bếp, thiết bị nóng. Gặp thêm Kình Dương, Đà La hay Hóa Kỵ thì càng nên giữ mắt; có Thiên Lương, Thiên Giải hội về thì nhẹ hơn.

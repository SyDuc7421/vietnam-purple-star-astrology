---
key: to_hop.thien_tuong_sat_tinh.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thiên Tướng ở Tài Bạch bị Kình Đà, Hỏa Linh, Không Kiếp thì thành bại thất thường, tiền không tụ); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: mui, stars: {mui: ['thien_tuong:D', dia_khong], hoi: [hoa_tinh]}}
- {expect: false, at: mui, stars: {mui: ['thien_tuong:D', dia_khong]}, note: chỉ một sát tinh}
---
**Tính chất:** Thiên Tướng ở Tài Bạch vốn chủ đủ ăn đủ mặc, tiền đến từ việc được tin cậy. Có Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp trong cung và hội thêm ở tam phương thì sách cho là thành bại thất thường, tiền không tụ: kiếm được nhưng khó giữ thành vốn lâu dài. Thiên Tướng miếu vượng thì vẫn có thu nhập đều, chỉ hao ở khoản lớn; hãm thì lên xuống rõ hơn.

**Biểu hiện:** Thu nhập theo từng đợt, có lúc dư dả có lúc phải xoay. Tiền hay đi ra vì việc nghĩa: giúp người thân, bạn bè, cho vay rồi khó đòi, đứng ra gánh khoản chung. Không Kiếp nhiều thì dễ mất vào đầu tư theo lời rủ, hứa hẹn lãi cao; Kình Đà nhiều thì tiền kẹt vì tranh chấp, giấy tờ, công nợ dây dưa; Hỏa Linh nhiều thì chi tiêu bốc đồng, sửa chữa đột xuất.

**Cần lưu ý:** Nên giữ một khoản dự phòng riêng không đụng đến, tách tiền chung và tiền riêng rõ ràng. Cẩn trọng khi bảo lãnh, cho vay; có giấy tờ cho mọi khoản lớn. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì tiền đỡ thất thoát; gặp thêm Đại Hao, Tiểu Hao thì càng nên chặt tay chi.

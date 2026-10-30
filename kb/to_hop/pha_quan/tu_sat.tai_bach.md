---
key: to_hop.pha_quan_tu_sat.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Phá Quân ở Tài Bạch bị Dương Đà, Linh Hỏa, Không Kiếp nghèo khổ), tr.82 (phú nôm: Phá Quân ở Tài cung tiền lên xuống như nước suối); phần còn lại theo thông lệ']
book_notes:
- 'tr.81: Phá Quân ở Tài Bạch bị Dương Đà, Linh Hỏa, Không Kiếp, sách đoán nghèo khổ.'
scope: tai_bach
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['pha_quan:V', kinh_duong], tuat: [linh_tinh]}}
- {expect: false, at: thin, stars: {thin: ['pha_quan:V'], tuat: [linh_tinh], ty: [kinh_duong]}, note: sát tinh đều ở ngoài cung}
---
**Tính chất:** Phá Quân ở Tài Bạch vốn chủ tiền vào ra như nước, khó tụ. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh hội về thì sức hao càng mạnh: sách cho là túng thiếu, tiền khó đọng lại. Phá Quân ở Tý Ngọ vốn dễ kiếm tiền thì thành kiếm được mà mất cũng nhanh; hãm thì chật vật hơn.

**Biểu hiện:** Có khoản thu khá rồi lại có khoản chi đột xuất ngốn sạch: sửa chữa, phạt, đền bù, chữa bệnh, giúp người thân. Hay xuống tiền theo cơn hứng, làm ăn liều, đầu tư vội rồi lỗ. Dễ va chạm vì tiền: đòi nợ khó, bị quỵt, tranh chấp với đối tác. Thu nhập không đều, có tháng dư dả, có tháng phải vay.

**Cần lưu ý:** Nên có quy tắc chi tiêu rõ ràng, giữ khoản dự phòng tách riêng, không đụng vào khi hứng. Cân nhắc kỹ trước khi cho vay, bảo lãnh, góp vốn; xem kỹ giấy tờ. Có Lộc Tồn, Hóa Lộc, Thiên Phủ, Tả Phù, Hữu Bật hội về thì đỡ nhiều; thêm Địa Không, Địa Kiếp hay Đại Hao, Tiểu Hao thì càng khó giữ.

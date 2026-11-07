---
key: to_hop.thien_co_luong_loc_ma.tai_bach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.166 (phú nôm cung Tài: Cơ Lương Lộc Mã giàu như Thạch Sùng), tr.123 (Cơ Lương gặp Thiên Mã giàu có), tr.24 (Thiên Cơ hội Thiên Lương, Thái Âm, Thiên Đồng giỏi buôn bán); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_co
  - tam_phuong_has_any: [thien_luong]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
  - tam_phuong_has_any: [thien_ma]
tests:
- {expect: true, at: ty, stars: {ty: ['thien_co:M'], than: [thien_luong, loc_ton, thien_ma]}}
- {expect: false, at: ty, stars: {ty: ['thien_co:M'], than: [thien_luong, loc_ton]}, note: thiếu Thiên Mã}
- {expect: false, at: ty, stars: {ty: ['thien_co:M'], than: [thien_luong, thien_ma]}, note: thiếu Lộc Tồn, Hóa Lộc}
---
**Tính chất:** Phú nôm cung Tài có câu Thiên Cơ, Thiên Lương gặp Lộc, Mã thì giàu như Thạch Sùng; chỗ khác sách cũng nói Cơ Lương gặp Thiên Mã thì của nhiều. Thiên Cơ lo tính toán, Thiên Lương giữ nền nếp, Lộc Tồn hay Hóa Lộc là tiền, Thiên Mã là sự lưu thông: tiền sinh ra nhờ đi lại, buôn bán, xoay vòng. Theo thông lệ, khi Thiên Cơ hãm thì mức này giảm, tiền đến kèm nhiều lao tâm hơn.

**Biểu hiện:** Kiếm tiền tốt nhờ nắm thông tin, chênh lệch giá, mạng lưới quen biết: buôn bán, phân phối, dịch vụ, môi giới, tư vấn, những việc phải đi nhiều nơi. Nhạy với cơ hội, biết lúc nào nên vào, lúc nào nên rút. Thu nhập có thể lớn nhưng đến từ nhiều nguồn, nhiều chuyến; càng chịu khó chạy càng có.

**Cần lưu ý:** Tiền động thì cũng dễ đi; nên tách phần tích lũy, không đổ hết vào vòng quay mới. Làm ăn xa nên xem kỹ hợp đồng, giấy tờ. Gặp Địa Không, Địa Kiếp, Hóa Kỵ, hoặc Thiên Mã bị Tuần, Triệt thì cái lợi giảm nhiều, phải bôn ba hơn mà kết quả không như mong.

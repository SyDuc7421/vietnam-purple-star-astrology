---
key: to_hop.thien_luong_co_loc_ma.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.123 (Cơ Lương gặp Lộc Mã thì giàu có lớn), tr.166 (Cơ Lương Lộc Mã ở cung Tài giàu như Thạch Sùng); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_luong
  - tam_phuong_has_any: [thien_co]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
  - tam_phuong_has_any: [thien_ma]
tests:
- {expect: true, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', hoa_loc], than: [thien_ma]}}
- {expect: true, at: ty, stars: {ty: ['thien_luong:V'], than: ['thien_co:V', thien_ma, loc_ton]}}
- {expect: false, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', hoa_loc]}, note: thiếu Thiên Mã}
---
**Tính chất:** Thiên Lương giữ của chắc, Thiên Cơ tính toán linh hoạt, Lộc (Lộc Tồn hoặc Hóa Lộc) là nguồn tiền, Thiên Mã là sự lưu chuyển. Bốn yếu tố hội ở Tài Bạch, sách ví là giàu như Thạch Sùng: tiền sinh ra từ chỗ biết tính, biết đi, biết xoay đồng vốn, lại có Thiên Lương giữ lại không để tán.

**Biểu hiện:** Kiếm tiền tốt nhờ mưu tính và dịch chuyển: buôn bán xa, giao thương, vận tải, dịch vụ đi lại, tư vấn tài chính, môi giới. Có khả năng nhìn ra cơ hội ở nơi khác, thị trường khác. Thu nhập có nhiều nguồn, càng hoạt động càng sinh lợi; ngồi yên một chỗ thì tiền chậm hẳn. Thiên Lương miếu vượng thì giữ được của lâu bền; hãm thì tiền nhiều nhưng cũng chảy đi nhanh.

**Cần lưu ý:** Nên tận dụng sự năng động nhưng giữ sổ sách rõ ràng, tách tiền vốn với tiền tiêu. Thiên Cơ hay đổi ý: tránh xoay vốn quá nhiều hướng cùng lúc. Xem kỹ giấy tờ khi làm ăn xa. Gặp Địa Không, Địa Kiếp hoặc Đại Hao thì tiền đến rồi đi, nên giữ khoản dự phòng ổn định.

---
key: to_hop.tu_vi_thien_phu_kinh_duong.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.22 (Tử Phủ hội Kình Dương là tay buôn lớn), tr.151 (kinh thương Tử Phủ ngộ Kình Dương); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: tu_vi
  - tam_phuong_has_all: [thien_phu, kinh_duong]
tests:
- {expect: true, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M', kinh_duong]}}
- {expect: true, at: ty, stars: {ty: ['tu_vi:V'], thin: ['thien_phu:V'], ngo: [kinh_duong]}, note: Thiên Phủ ở tam hợp, Kình Dương xung chiếu}
- {expect: false, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M']}, note: thiếu Kình Dương}
- {expect: false, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', kinh_duong]}, note: không có Thiên Phủ trong tam phương}
---
**Tính chất:** Tử Vi chủ quyền, Thiên Phủ chủ kho; Kình Dương thêm sự sắc sảo, dám tranh. Sách xếp bộ này vào cách làm ăn buôn bán lớn; nếu Vũ Khúc đóng ở Thiên Di thì càng mạnh trên thương trường.

**Biểu hiện:** Nhạy với cơ hội, dám cạnh tranh giành phần, nhưng cũng biết giữ của, không phung phí. Hợp kinh doanh, thương mại, tài chính, quản lý vốn, điều hành doanh nghiệp hơn là đường công chức thuần túy. Trong làm ăn quyết liệt, mặc cả cứng, đôi khi gắt với đối tác, nhân viên; người ngoài thấy khó gần nhưng tin vào khả năng làm ra tiền.

**Cần lưu ý:** Kình Dương ở Tý, Ngọ, Mão, Dậu (hãm) thì cạnh tranh dễ thành va chạm, tranh chấp; nên rõ ràng hợp đồng, tìm hiểu kỹ trước khi ký kết. Thêm Đà La, Địa Không, Địa Kiếp thì vốn dễ hao, nên giữ khoản dự phòng. Có Lộc Tồn, Hóa Lộc hội về thì đường tài lộc phát mạnh.

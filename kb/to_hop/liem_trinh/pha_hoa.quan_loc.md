---
key: to_hop.liem_trinh_pha_hoa.quan_loc
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.154 (Phá Quân, Liêm Trinh gặp Hỏa Tinh thường gặp nạn vì nghề nghiệp), tr.29 (Liêm Trinh, Phá Quân, Hỏa Tinh ở hãm địa); phần còn lại theo thông lệ']
book_notes:
- 'tr.154: Phá Quân, Liêm Trinh gặp Hỏa Tinh sách cho là thường chết vì tai nạn nghề nghiệp.'
- 'tr.29: Liêm Trinh, Phá Quân, Hỏa Tinh ở hãm địa sách đoán bất thiện chung, tự ải'
scope: quan_loc
when:
  all:
  - palace_has: [liem_trinh, pha_quan]
  - tam_phuong_has_any: [hoa_tinh]
tests:
- {expect: true, at: dau, stars: {dau: ['liem_trinh:H', pha_quan, hoa_tinh]}}
- {expect: false, at: dau, stars: {dau: ['liem_trinh:H', pha_quan, linh_tinh]}, note: chỉ có Linh Tinh, sách nói Hỏa Tinh}
---
**Tính chất:** Quan Lộc có Liêm Trinh, Phá Quân (Mão, Dậu) chủ sự nghiệp thiên về võ, về việc nặng, việc đổi mới. Thêm Hỏa Tinh thì sách nói thẳng: dễ gặp rủi ro, thương tích từ chính nghề của mình. Nặng nhẹ tùy nghề có rủi ro thân thể hay không.

**Biểu hiện:** Hay làm những việc nhiều rủi ro: máy móc, điện, lửa, hóa chất, xây dựng, lái xe, cứu hộ, quân đội, kỹ thuật hiện trường. Tác phong làm việc nhanh, gấp, hay bỏ qua quy trình để kịp tiến độ. Sự nghiệp có nhiều cú rẽ đột ngột: bỏ chỗ này sang chỗ khác, dựng lên rồi phá đi. Va chạm với đồng nghiệp vì nóng tính cũng là chuyện thường.

**Cần lưu ý:** Tuân thủ quy trình an toàn, đủ đồ bảo hộ, không làm khi mệt hay vội. Kiểm tra điện, gas, máy móc định kỳ; tìm hiểu chế độ bảo hộ lao động nếu làm việc nặng. Nếu có thể, chọn vị trí quản lý, điều phối thay vì trực tiếp ở hiện trường nguy hiểm. Có Thiên Lương, Thiên Giải, Hóa Khoa hội về thì giảm rủi ro; thêm Kình Dương, Địa Kiếp thì nên cẩn trọng hơn nữa.

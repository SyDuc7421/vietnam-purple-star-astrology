---
key: to_hop.liem_trinh_xuong_khuc.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.44 (Xương Khúc cùng Liêm Trinh ở Tỵ Hợi gặp hình, mang tiếng vì quan tụng, hỏng khoa cử); phần còn lại theo thông lệ']
book_notes:
- 'tr.44: Xương Khúc cùng Liêm Trinh ở Tỵ, Hợi sách cho là bị hình ngục hoặc vì kiện tụng mà ô nhục.'
scope: quan_loc
when:
  all:
  - palace_has: liem_trinh
  - branch_in: [ti, hoi]
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: ti, stars: {ti: ['liem_trinh:H', tham_lang, van_xuong, van_khuc]}}
- {expect: false, at: ty, stars: {ty: ['liem_trinh:V', thien_tuong, van_xuong, van_khuc]}, note: không ở Tỵ Hợi}
---
**Tính chất:** Quan Lộc có Liêm Tham hãm ở Tỵ, Hợi lại gặp Văn Xương, Văn Khúc: sách cho là danh không thành, dễ vì giấy tờ, kiện tụng mà mất uy tín. Sao văn ở đây không nâng được công danh mà làm việc dễ vướng vào văn bản, hồ sơ.

**Biểu hiện:** Có năng lực soạn thảo, thuyết trình, đàm phán, hay được giao việc giấy tờ, hợp đồng, truyền thông. Nhưng sự nghiệp dễ chững lại vì bằng cấp không đúng chuyên môn, hồ sơ thiếu sót, hoặc bị đánh giá qua một văn bản, một phát ngôn sai. Có thể bị khiếu nại, thanh tra, phải giải trình; danh tiếng nghề nghiệp lên xuống theo những vụ việc như vậy.

**Cần lưu ý:** Nên đầu tư bằng cấp, chứng chỉ chính quy cho ngành mình theo. Lưu trữ hồ sơ, email, biên bản đầy đủ; không ký thay, không xác nhận điều mình không chắc. Tìm hiểu kỹ quy định trước khi nhận việc liên quan đến tiền, đất, hợp đồng lớn. Có Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì có người nâng đỡ; thêm Hóa Kỵ thì nên cẩn trọng gấp đôi.

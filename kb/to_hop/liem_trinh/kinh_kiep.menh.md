---
key: to_hop.liem_trinh_kinh_kiep.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.163 (Liêm, Địa Kiếp, Kình Dương một nơi ở Mão Dậu; Liêm Trinh ở Mão Dậu sát tinh hội tụ thì công danh khó thành); phần còn lại theo thông lệ']
book_notes:
- 'tr.163: Liêm Trinh, Địa Kiếp, Kình Dương cùng ở Mão, Dậu sách cho là cuộc đời tù lao.'
scope: menh
when:
  all:
  - branch_in: [mao, dau]
  - palace_has: [liem_trinh, kinh_duong, dia_kiep]
tests:
- {expect: true, at: dau, stars: {dau: ['liem_trinh:H', pha_quan, kinh_duong, dia_kiep]}}
- {expect: false, at: dau, stars: {dau: ['liem_trinh:H', pha_quan, kinh_duong], mao: [dia_kiep]}, note: Địa Kiếp không đồng cung}
---
**Tính chất:** Mệnh ở Mão, Dậu có Liêm Trinh, Phá Quân hãm, lại thêm Kình Dương và Địa Kiếp cùng cung: sát tinh dồn vào một chỗ. Sách xếp vào thế rất nặng về hình luật, và nói Liêm Trinh ở Mão, Dậu mà sát tinh hội tụ thì công danh khó thành.

**Biểu hiện:** Tính quyết liệt, liều, không chịu thua, dễ dùng sức hoặc mánh để giải quyết việc. Tiền bạc đến đi thất thường, hay dính vào những việc ở vùng xám của luật. Dễ có xung đột lớn với người khác, bị kiện hoặc bị xử lý kỷ luật; có giai đoạn mất tự do đi lại, bị ràng buộc bởi pháp lý hay nghĩa vụ. Công danh lên được một lúc rồi đổ vì chuyện ngoài lề.

**Cần lưu ý:** Nên chọn con đường làm ăn minh bạch dù chậm; tìm hiểu kỹ luật trước khi làm, không nhận lời việc mờ ám. Kiềm chế khi xung đột, tránh dùng sức. Chọn bạn bè, đối tác kỹ. Có Thiên Lương, Hóa Khoa, Thiên Giải, Giải Thần hội về thì có lối ra; thêm Thiên Hình, Hóa Kỵ thì càng phải giữ mình.

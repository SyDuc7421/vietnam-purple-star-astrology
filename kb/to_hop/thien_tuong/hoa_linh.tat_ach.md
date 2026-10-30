---
key: to_hop.thien_tuong_hoa_linh.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.35 (Thiên Tướng bị Hỏa Linh xung phá e thương tật); phần còn lại theo thông lệ']
book_notes:
- 'tr.35: Thiên Tướng có Hỏa Linh xung phá sách e mang tàn tật.'
scope: tat_ach
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_tuong:H', linh_tinh], dau: [liem_trinh, pha_quan, hoa_tinh]}}
- {expect: false, at: mao, stars: {mao: ['thien_tuong:H', linh_tinh], dau: [liem_trinh, pha_quan]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Thiên Tướng thuộc Thủy, ở Tật Ách vốn ít tai nạn, chủ yếu có chuyện về da. Hỏa Tinh, Linh Tinh là lửa: gặp đủ cả hai thì nước bị đốt nóng, sách nhắc riêng là cơ thể dễ bị tổn thương. Theo thông lệ, đây là thế dễ bị bỏng, va chạm đột ngột và các chứng nóng trong. Thiên Tướng hãm (Mão, Dậu) thì rõ hơn; miếu vượng thì thường nhẹ.

**Biểu hiện:** Dễ bị bỏng do nước sôi, bếp, đồ điện; dễ có sự cố bất ngờ khi vội vàng. Da là vùng nhạy: hay mẩn đỏ, nổi mụn, dị ứng, da khô nứt khi nóng trong hoặc căng thẳng. Có xu hướng nóng trong người, khó ngủ, hay khát, táo bón khi làm việc quá sức. Vết thương ngoài da dễ sưng, lâu lành hơn người khác.

**Cần lưu ý:** Nên cẩn thận với lửa, điện, nước nóng trong sinh hoạt; giữ bình tĩnh khi xử lý việc gấp. Ăn uống mát, uống đủ nước, ngủ đủ giấc. Da có biểu hiện kéo dài hay vết bỏng, vết thương không đỡ thì đi khám. Có Thiên Giải, Địa Giải, Giải Thần, Hóa Khoa hội về thì nhẹ đi nhiều; thêm Kình Dương, Đà La thì càng nên thận trọng.

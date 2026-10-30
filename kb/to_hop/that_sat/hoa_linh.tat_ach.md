---
key: to_hop.that_sat_hoa_linh.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.39 (Thất Sát trùng phùng Tứ Sát, lưng gù còng; chú thích: gặp Hỏa Linh ở hãm địa); phần còn lại theo thông lệ']
book_notes:
- 'tr.39: Thất Sát trùng phùng Tứ Sát sách đoán lưng gù còng, chú thích gặp Hỏa Linh ở hãm địa thì chết trận.'
scope: tat_ach
when:
  all:
  - palace_has: that_sat
  - brightness_in: {star: that_sat, levels: [H]}
  - palace_has_any: [hoa_tinh, linh_tinh]
  - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: thin, stars: {thin: ['that_sat:H', hoa_tinh], tuat: [linh_tinh]}}
- {expect: false, at: ty, stars: {ty: ['that_sat:M', hoa_tinh], ngo: [linh_tinh]}, note: Thất Sát miếu, không hãm}
- {expect: false, at: thin, stars: {thin: ['that_sat:H', hoa_tinh]}, note: thiếu Linh Tinh}
---
**Tính chất:** Thất Sát hãm ở Tật Ách vốn hay va chạm, thương tích nhỏ. Hỏa Tinh và Linh Tinh là lửa: nóng, đột ngột, bỏng rát. Sách nói Thất Sát gặp sát tinh dồn lại thì thân thể dễ tổn ở lưng, cột sống, dáng người dễ cong còng; chú thích nhấn vào Hỏa Linh khi Thất Sát hãm.

**Biểu hiện:** Lưng và cột sống là chỗ cần giữ: đau mỏi lưng sớm, dễ lệch tư thế, chấn thương khi mang vác hay vận động sai cách. Dễ bị bỏng, nóng trong, nổi mụn nhọt khi căng thẳng. Hay gặp sự cố bất ngờ trong lao động, nhất là việc gần lửa, điện, nhiệt.

**Cần lưu ý:** Nên tập giữ tư thế đúng khi ngồi lâu, khi mang vác; tập luyện cơ lưng đều đặn, khởi động kỹ trước khi vận động mạnh. Cẩn thận với lửa, điện, nước sôi. Đi khám khi đau lưng kéo dài hay tê lan xuống chân. Có Tử Vi, Lộc Tồn, Thiên Giải, Giải Thần hội về thì nhẹ; thêm Kình Dương, Đà La thì càng nên cẩn trọng khi làm việc nặng.

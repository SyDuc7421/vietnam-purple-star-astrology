---
key: to_hop.thai_am_kinh_da.tat_ach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thái Âm hãm ở Tật Ách gặp Kình Đà có bệnh mắt), tr.157 (Nhật Nguyệt gặp Kình Dương hay ốm đau dai dẳng); phần còn lại theo thông lệ']
book_notes: ['tr.31: Thái Âm hãm gặp ác sát xung phá thì tàn tật', 'tr.157: Nhật Nguyệt bị Kình Dương thì đau ốm suốt đời']
scope: tat_ach
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: thin, stars: {thin: ['thai_am:H', 'da_la:D']}}
- {expect: true, at: dau, stars: {dau: ['thai_am:M', 'kinh_duong:H']}}
- {expect: false, at: thin, stars: {thin: ['thai_am:H'], tuat: ['da_la:D']}, note: Đà La chỉ xung chiếu}
---
**Tính chất:** Thái Âm ở Tật Ách liên quan tới mắt, phần âm huyết, nội tiết và giấc ngủ. Kình Dương, Đà La cùng cung làm tổn và làm tắc phần này: sách nói Thái Âm hãm gặp Kình Đà thì có tật ở mắt, và câu phú khác cho rằng Nhật Nguyệt bị Kình Dương thì hay ốm đau dây dưa. Thái Âm hãm thì rõ, sớm; miếu vượng thì thường chỉ là mệt mỏi kéo dài, dễ hồi phục.

**Biểu hiện:** Mắt là chỗ cần để ý, nhất là khi Thái Âm hãm: dễ khô, mỏi, cận hoặc loạn, nhìn kém về đêm, dễ đau mắt khi thức khuya. Với Kình Dương có thể có va quẹt nhỏ, vết thương ở mặt hay quanh mắt; với Đà La thì bệnh vặt hay dai, khỏi chậm. Sức khỏe hay đi xuống khi căng thẳng, buồn phiền kéo dài, ngủ không đủ.

**Cần lưu ý:** Nên để ý mắt từ sớm: nghỉ mắt khi dùng màn hình lâu, đủ ánh sáng khi đọc, khám mắt định kỳ và đi khám khi thấy mờ, đau, đỏ kéo dài. Giữ giấc ngủ đều. Gặp thêm Hỏa Tinh, Linh Tinh thì nên cẩn thận hơn khi làm việc với vật sắc, nóng; có Thiên Giải, Địa Giải, Hóa Khoa hội về thì nhẹ đi.

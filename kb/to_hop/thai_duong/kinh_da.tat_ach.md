---
key: to_hop.thai_duong_kinh_da.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (Kình Dương, Đà La làm mắt mờ), tr.51 (Kình Đà đồng cung Thái Dương sinh tật ở mắt), tr.90 (Tật Ách: Thái Dương hay đau đầu; cùng Thái Âm thêm Tứ Sát thì tổn ở mắt), tr.157 (Thái Dương gặp Kình Dương hay đau ốm dai dẳng), tr.162 (Thái Dương ở Hợi gặp Kình hoặc Kỵ); phần còn lại theo thông lệ']
book_notes:
- 'tr.157: Thái Dương, Thái Âm bị Kình Dương thì sách đoán bệnh tật triền miên.'
- 'tr.162: Thái Dương ở Hợi gặp Kình Dương hoặc Hóa Kỵ, sách đoán yểu hoặc mù.'
scope: tat_ach
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thai_duong:H', 'da_la:H']}}
- {expect: true, at: mao, stars: {mao: ['thai_duong:V', 'kinh_duong:H']}}
- {expect: false, at: hoi, stars: {hoi: ['thai_duong:H'], mao: [kinh_duong]}, note: Kình Dương chỉ ở tam hợp, không đồng cung}
---
**Tính chất:** Ở Tật Ách, Thái Dương chủ đầu, mắt và phần dương khí. Kình Dương (tổn thương do va chạm, kim khí) hoặc Đà La (bệnh dây dưa, chậm khỏi) ngồi cùng thì sách nói thẳng: mắt dễ mờ, thể trạng hay đau ốm kéo dài. Thái Dương hãm (Hợi, Tý, Tuất, Thân, Dậu) thì rõ và sớm hơn; miếu vượng thì thường chỉ là mỏi mắt, nhức đầu khi quá sức.

**Biểu hiện:** Mắt là điểm yếu số một: giảm thị lực sớm, khô, đỏ, hay bị bụi, dị vật hoặc va chạm nhỏ vùng mắt, mặt. Kèm theo là nhức đầu, nóng trong, dễ mệt khi làm việc dưới nắng hoặc trước màn hình lâu. Có Đà La thì bệnh vặt hay kéo dài, khỏi chậm; có Kình Dương thì hay gặp vết thương nhỏ do dao kéo, dụng cụ.

**Cần lưu ý:** Nên để ý mắt từ sớm: đủ ánh sáng khi đọc, nghỉ mắt định kỳ, đeo kính bảo hộ khi làm việc với máy móc, kính râm khi nắng gắt. Đi khám mắt khi thấy mờ, đau, đỏ kéo dài và theo hết liệu trình để bệnh không dây dưa. Gặp thêm Hóa Kỵ, Hỏa Tinh, Linh Tinh thì càng nên cẩn thận; có Thiên Giải, Giải Thần, Thiên Lương hội về thì nhẹ đi.

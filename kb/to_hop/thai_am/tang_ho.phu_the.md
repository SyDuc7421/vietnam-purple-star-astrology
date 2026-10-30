---
key: to_hop.thai_am_tang_ho.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thái Âm hãm ở Thê cung hội Tang Môn, Bạch Hổ thì phải thận trọng với vợ); phần còn lại theo thông lệ']
book_notes:
- 'tr.31: Thái Âm hãm ở cung Thê hội Tang Môn, Bạch Hổ sách dặn thận trọng đối với vợ (ý lo cho người vợ).'
scope: phu_the
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - palace_has_any: [tang_mon, bach_ho]
  - tam_phuong_has_all: [tang_mon, bach_ho]
tests:
- {expect: true, at: thin, stars: {thin: ['thai_am:H', 'tang_mon:H'], tuat: ['bach_ho:H']}}
- {expect: false, at: thin, stars: {thin: ['thai_am:H', 'tang_mon:H']}, note: thiếu Bạch Hổ}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', 'bach_ho:H'], ti: ['tang_mon:H']}, note: Thái Âm miếu}
---
**Tính chất:** Thái Âm ở Phu Thê chỉ người phối ngẫu dịu dàng, sống nội tâm. Thái Âm hãm thì người ấy hay buồn, sức khỏe và tinh thần dễ chao đảo. Tang Môn mang nỗi buồn, Bạch Hổ mang va chạm, hao tổn; hai sao luôn xung chiếu nhau, khi gặp Thái Âm hãm ở đây thì sách dặn phải thận trọng, chăm lo cho người phối ngẫu.

**Biểu hiện:** Người phối ngẫu dễ mệt mỏi, hay ưu tư, có giai đoạn sức khỏe kém hoặc gặp chuyện buồn trong gia đình bên ấy. Hai vợ chồng dễ có những lần không khí nặng nề: một người lặng đi, người kia nóng lên. Chuyện nhỏ nói không khéo thành tổn thương lâu. Cũng có thể phải xa nhau một thời gian vì công việc hay chăm lo người nhà.

**Cần lưu ý:** Nên để ý tâm trạng và sức khỏe của người phối ngẫu, khuyến khích khám định kỳ khi có dấu hiệu mệt kéo dài; nói chuyện nhẹ nhàng, chia sẻ việc nhà. Có Thiên Hỷ, Hồng Loan, Hóa Khoa, Thiên Giải hội về thì không khí gia đình nhẹ hơn; thêm Kình Dương, Đà La thì va chạm rõ hơn.

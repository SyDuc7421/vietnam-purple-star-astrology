---
key: to_hop.vu_khuc_kinh_da.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (Vũ Khúc ngộ Dương Đà thì cô khắc); phần còn lại theo thông lệ']
book_notes:
- 'tr.26: Vũ Khúc gặp Kình Dương, Đà La sách đoán cô khắc.'
scope: menh
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: thin, stars: {thin: ['vu_khuc:M', kinh_duong]}}
- {expect: false, at: thin, stars: {thin: ['vu_khuc:M'], tuat: [da_la]}, note: Đà La chỉ ở đối cung}
---
**Tính chất:** Vũ Khúc vốn là sao cô, tính cứng và độc lập. Kình Dương hoặc Đà La đồng cung làm cái cứng thành sắc cạnh: sách cho là cô khắc, nghĩa là dễ sống lẻ loi, duyên với người thân mỏng.

**Biểu hiện:** Quen tự làm tự chịu, ít nhờ ai, ít bày tỏ. Nói năng thẳng, có lúc gắt, khiến người gần mình thấy khó gần. Quan hệ với cha mẹ, anh em, người phối ngẫu dễ có khoảng cách: không hẳn là xung đột, mà là mỗi người một hướng, ít thời gian bên nhau. Kình Dương thì va chạm ra mặt; Đà La thì âm ỉ, để bụng lâu.

**Cần lưu ý:** Nên tập nói lời mềm, chủ động hỏi han người thân, chia việc cho người khác thay vì ôm hết. Có Thiên Phủ, Lộc Tồn, Tả Phù, Hữu Bật hội về thì bớt cô; gặp thêm Hỏa Tinh, Linh Tinh thì tính càng nóng, cần giữ bình tĩnh.

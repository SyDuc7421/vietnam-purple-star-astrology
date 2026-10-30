---
key: to_hop.vu_khuc_tu_sat.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Vũ Khúc ở Thiên Di bị Dương Đà, Linh Hỏa dễ mang tiếng thị phi); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M', kinh_duong]}}
- {expect: false, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M'], ty: [kinh_duong]}, note: Kình Dương chỉ ở đối cung}
---
**Tính chất:** Vũ Khúc ở Thiên Di là người ra ngoài làm ăn mạnh tay, nên giữ thế tĩnh. Có Kình Dương, Đà La, Hỏa Tinh hoặc Linh Tinh đồng cung, sách cho là ở bên ngoài dễ mang tiếng thị phi: cái thẳng và nhanh của Vũ Khúc bị sát tinh biến thành va chạm.

**Biểu hiện:** Ở nơi làm việc, chỗ đông người dễ bị hiểu lầm là hống hách, khó chịu. Đàm phán, mua bán hay căng, có khi thành tranh cãi, lời qua tiếng lại. Kình Dương thì đụng độ trực diện; Đà La thì bị nói sau lưng, việc kéo dài; Hỏa Tinh, Linh Tinh thì nổi nóng nhất thời rồi hối hận. Đi xa nên để ý đi lại, giao thông.

**Cần lưu ý:** Bên ngoài nên nói chậm, giữ lời mềm, để người khác nói hết rồi mới đáp. Việc làm ăn với người lạ nên có giấy tờ rõ ràng. Có Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật hội về thì được người bênh vực; có Lộc Tồn, Hóa Lộc thì vẫn có lợi.

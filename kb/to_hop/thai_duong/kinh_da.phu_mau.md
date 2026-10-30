---
key: to_hop.thai_duong_kinh_da.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.51 (Kình Đà đồng cung Thái Dương, Thái Âm khắc cha mẹ), tr.86 (Phụ Mẫu: Thái Dương hãm thêm Kình Đà, Hỏa Linh, Không Kiếp khắc cả cha lẫn mẹ), tr.166 (Thái Dương hãm gặp hung tinh); phần còn lại theo thông lệ']
book_notes:
- 'tr.51: Kình Đà đồng cung Thái Dương, sách đoán khắc cha khắc mẹ.'
- 'tr.86: Thái Dương hãm ở Phụ Mẫu thêm Kình Đà, Hỏa Linh, Không Kiếp, sách đoán sớm khắc cả cha lẫn mẹ.'
- 'tr.166: Thái Dương hãm gặp hung tinh, sách đoán nếu không kiện tụng thì có tang cha.'
scope: phu_mau
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: than, stars: {than: ['thai_duong:H', 'da_la:H']}}
- {expect: true, at: ngo, stars: {ngo: ['thai_duong:M', 'kinh_duong:H']}}
- {expect: false, at: than, stars: {than: ['thai_duong:H'], ty: [kinh_duong]}, note: Kình Dương chỉ ở tam hợp, không đồng cung}
---
**Tính chất:** Thái Dương ở Phụ Mẫu chỉ người cha. Kình Dương hoặc Đà La ngồi cùng thì ánh sáng ấy bị chia cắt: sách xếp vào thế duyên với cha mẹ mỏng, và khi Thái Dương hãm thì không chỉ riêng cha mà cả mẹ cũng dễ xa cách. Kình Dương nghiêng về va chạm thẳng; Đà La nghiêng về hiểu lầm âm ỉ, kéo dài.

**Biểu hiện:** Trong nhà hay có không khí căng: cha nghiêm, nóng hoặc ít lời, con cái cũng cứng nên hai bên dễ đối đầu. Có thể từ nhỏ đã sống xa cha mẹ (cha mẹ đi làm xa, gửi ông bà, đi học sớm) hoặc cha mẹ bận chuyện riêng, giấy tờ, tranh chấp làm gia đình xáo trộn. Sự giúp đỡ từ cha mẹ có nhưng thường kèm điều kiện hoặc đến muộn. Thái Dương miếu vượng thì chủ yếu là bất đồng quan điểm, không đến mức xa hẳn.

**Cần lưu ý:** Nên giữ liên lạc đều, nói chuyện khi cả hai đã bình tĩnh và tránh tranh cãi chuyện tiền bạc, tài sản trong nhà. Có thể nhắc cha mẹ để ý sức khỏe, nhất là mắt và đầu. Có Thái Âm sáng, Hóa Khoa, Thiên Lương hội về thì quan hệ dịu lại; gặp thêm Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì khoảng cách rõ hơn.

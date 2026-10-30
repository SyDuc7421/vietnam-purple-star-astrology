---
key: to_hop.pha_quan_xuong_khuc.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân đi cặp Văn tinh thủ Mệnh làm kẻ bần sĩ), tr.156 (Phá Quân ở Thìn Tuất thủ Mệnh gặp Xương Khúc: hình khắc lục thân, bôn tẩu vất vả), tr.71 (Phá Quân Tý Ngọ gặp Văn Xương, Tả Hữu thì khảng khái, nhiều tiền); phần còn lại theo thông lệ']
book_notes:
- 'tr.156: Phá Quân Thìn Tuất thủ Mệnh gặp Xương Khúc, sách đoán hình khắc lục thân.'
scope: menh
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: thin, stars: {thin: ['pha_quan:V', van_xuong], ty: [van_khuc]}}
- {expect: false, at: thin, stars: {thin: ['pha_quan:V', van_xuong]}, note: thiếu Văn Khúc}
---
**Tính chất:** Văn Xương, Văn Khúc chủ học hành, chữ nghĩa, sự tinh tế; Phá Quân chủ phá cách, xông pha. Hai tính chất kéo về hai phía nên sách cho Phá Quân đi với Văn tinh thủ Mệnh là người có chữ mà khó giàu, kiểu học trò nghèo. Ở Thìn, Tuất sách nói rõ hơn: đời bôn tẩu vất vả, duyên với người thân mỏng.

**Biểu hiện:** Thông minh, đọc nhiều, có ý tưởng hay, nhưng khó biến chữ nghĩa thành tiền; hay theo đuổi việc mình thích hơn việc ra thu nhập. Dễ bất mãn với khuôn phép, lý tưởng cao mà thực tế không theo kịp. Hay đi xa học, làm, ít ở gần gia đình; giữa mình và người thân dễ có khoảng cách vì khác cách nghĩ.

**Cần lưu ý:** Nên chọn nghề dùng được cả chữ nghĩa lẫn sự xông xáo (viết, báo chí, giảng dạy, tư vấn, nghiên cứu ứng dụng) để tài năng có đầu ra. Chủ động giữ liên lạc với gia đình. Ở Tý, Ngọ có thêm Tả Phù, Hữu Bật thì sách lại cho là tốt, tiền bạc dư dả; có Hóa Lộc, Lộc Tồn hội về cũng đỡ phần thanh bần.

---
key: to_hop.thai_duong_hoa_ky.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (phú: Thái Dương Hóa Kỵ, mắt hay đau bất ngờ), tr.162 (Thái Dương ở Hợi gặp Kình hoặc Kỵ); phần còn lại theo thông lệ']
book_notes:
- 'tr.162: Thái Dương ở Hợi gặp Kình Dương hoặc Hóa Kỵ, sách đoán yểu hoặc mù.'
scope: tat_ach
when:
  all:
  - palace_has: [thai_duong, hoa_ky]
  - not: {tam_phuong_has_any: [thien_hinh]}
tests:
- {expect: true, at: ty, stars: {ty: ['thai_duong:H', 'hoa_ky:M']}}
- {expect: false, at: ty, stars: {ty: ['thai_duong:H', 'hoa_ky:M'], than: [thien_hinh]}, note: có Thiên Hình thì thuộc tổ hợp hinh_ky}
- {expect: false, at: ty, stars: {ty: ['thai_duong:H'], thin: [hoa_ky]}, note: Hóa Kỵ không đồng cung}
---
**Tính chất:** Hóa Kỵ đồng cung Thái Dương là sao chủ mắt bị che. Câu phú trong sách nói gọn: Thái Dương gặp Hóa Kỵ thì mắt hay đau bất ngờ. Khác với Kình Đà (va chạm) hay Hỏa Linh (nóng), Hóa Kỵ nghiêng về tắc, ứ, che mờ, hay tái phát. Thái Dương hãm (Tý, Hợi, Tuất, Thân, Dậu) thì dễ kéo dài; miếu vượng thì thường là đợt cấp rồi khỏi.

**Biểu hiện:** Mắt có những đợt khó chịu đến đột ngột: đỏ, sưng, nhìn mờ, chảy nước mắt, đau khi gặp ánh sáng mạnh, thường vào lúc làm việc quá sức hoặc căng thẳng kéo dài. Có thể kèm nhức đầu một bên, ngủ không sâu. Tâm lý lo nghĩ, để bụng (cũng là tính chất của Hóa Kỵ) làm triệu chứng nặng thêm.

**Cần lưu ý:** Không nên chủ quan khi mắt có biểu hiện lạ đến nhanh: đi khám sớm thay vì tự nhỏ thuốc rồi chờ. Giữ vệ sinh mắt, hạn chế dụi mắt, nghỉ mắt theo giờ khi làm việc màn hình, ngủ đủ. Tìm cách giải tỏa căng thẳng thay vì dồn nén. Có Hóa Khoa, Thiên Lương, Thiên Giải hội về thì nhẹ hơn; gặp thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì càng nên cẩn thận.

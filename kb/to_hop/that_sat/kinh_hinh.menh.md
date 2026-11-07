---
key: to_hop.that_sat_kinh_hinh.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.91 (Thiên Hình, Kình Dương ở Ngọ gặp Thất Sát), tr.163 (Thất Sát, Kình Dương ở Ngọ), tr.166 (Hình Kình ở Ngọ; Thất Sát Thìn Tuất gặp Hình Kình đảo điên); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.91, tr.166: Thiên Hình, Kình Dương ở Ngọ gặp Thất Sát sách đoán vào ngục.'
- 'tr.163: Thất Sát, Kình Dương ở Ngọ sách đoán tai ương thảm khốc.'
- 'tr.166: Thất Sát ở Thìn, Tuất gặp Thiên Hình, Kình Dương sách đoán đời đảo điên.'
scope: menh
when:
  all:
  - palace_has: that_sat
  - branch_in: [ngo, thin, tuat]
  - palace_has_any: [kinh_duong, thien_hinh]
  - tam_phuong_has_all: [kinh_duong, thien_hinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['that_sat:M', kinh_duong], tuat: [thien_hinh]}}
- {expect: true, at: tuat, stars: {tuat: ['that_sat:H', thien_hinh], ngo: [kinh_duong]}}
- {expect: false, at: ty, stars: {ty: ['that_sat:M', kinh_duong], than: [thien_hinh]}, note: Thất Sát ở Tý, không phải Ngọ, Thìn, Tuất}
- {expect: false, at: ngo, stars: {ngo: ['that_sat:M', kinh_duong]}, note: thiếu Thiên Hình}
---
**Tính chất:** Thất Sát, Kình Dương và Thiên Hình đều là sao cứng, mang tính sắc và tính phép tắc. Ba sao dồn lại, sách nhắc nhiều lần ở cung Ngọ (Kình Dương hãm ở đây nhưng sách nhắc nhiều tổ hợp ở cung này) và ở Thìn, Tuất (Thất Sát hãm): đời dễ có biến cố lớn liên quan va chạm và luật lệ. Ở Ngọ Thất Sát miếu, gan và có uy; ở Thìn, Tuất thì nặng về lên xuống thất thường.

**Biểu hiện:** Tính quyết liệt, thà gãy chứ không cong, dễ xung đột thẳng với người có quyền hoặc với quy định. Hay bị cuốn vào tranh chấp, kiện tụng, rắc rối giấy tờ do một lúc nóng giận hoặc vì đứng ra bênh người khác. Đời có những khúc rẽ đột ngột: đang lên thì vấp, phải làm lại từ đầu. Dễ có thương tích do vận động mạnh, va chạm.

**Cần lưu ý:** Nên tìm hiểu kỹ quy định trước khi làm, tránh lối tắt và các vụ việc mập mờ; ký kết gì cũng nên đọc kỹ. Kiềm chế khi xung đột, tránh dùng sức. Có Tử Vi, Lộc Tồn, Thiên Lương, Hóa Khoa hội về thì nhẹ đi nhiều; thêm Địa Kiếp, Hóa Kỵ thì càng nên thận trọng.

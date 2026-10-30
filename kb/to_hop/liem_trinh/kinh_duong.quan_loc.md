---
key: to_hop.liem_trinh_kinh_duong.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.30 (Liêm Trinh, Kình Dương ở Quan Lộc), tr.159 (Liêm Trinh bất đắc địa ở Quan Lộc gặp Hình, sát tinh); phần còn lại theo thông lệ']
book_notes:
- 'tr.30: Liêm Trinh gặp Kình Dương hãm ở Quan Lộc sách cho là thường bị gông cùm.'
- 'tr.159: Liêm Trinh bất đắc địa ở Quan Lộc gặp Hình, sát tinh sách cho là dễ bị hình ngục.'
scope: quan_loc
when:
  all:
  - palace_has: liem_trinh
  - brightness_in: {star: liem_trinh, levels: [D, B, H]}
  - tam_phuong_has_any: [kinh_duong]
tests:
- {expect: true, at: mao, stars: {mao: ['liem_trinh:H', pha_quan], mui: [kinh_duong]}}
- {expect: false, at: than, stars: {than: ['liem_trinh:V', kinh_duong]}, note: Liêm Trinh miếu vượng}
---
**Tính chất:** Liêm Trinh không ở đất miếu vượng thì sách nói "hóa khí thành tù", ở Quan Lộc lại gặp Kình Dương (sao hình, sao tranh đoạt) thì sách nhắc hai lần: sự nghiệp dễ vướng hình luật. Thêm Thiên Hình thì nặng hơn; Liêm Trinh miếu vượng thì không xét ở đây.

**Biểu hiện:** Công việc hay nằm sát lằn ranh quy định: thu chi, đấu thầu, hải quan, thuế, đất đai, quản lý kho, ngành có quyền xử phạt. Tác phong mạnh tay, làm nhanh để đạt chỉ tiêu, dễ bị cấp trên hoặc đối thủ nắm lỗi. Hay bị thanh tra, kiểm toán, khiếu nại; có lúc phải gánh trách nhiệm thay tập thể. Môi trường cạnh tranh gắt, đồng nghiệp ganh nhau.

**Cần lưu ý:** Làm đúng quy trình dù chậm; mọi chỉ đạo quan trọng nên có văn bản. Lưu hồ sơ, chứng từ đầy đủ, không ký thay, không nhận khoản ngoài lương không rõ ràng. Tìm hiểu kỹ trách nhiệm pháp lý của vị trí mình trước khi nhận. Có Hóa Khoa, Thiên Lương, Thiên Giải hội về thì dễ được minh oan; thêm Thiên Hình, Hóa Kỵ thì nên đặc biệt thận trọng.

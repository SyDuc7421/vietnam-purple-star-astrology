---
key: to_hop.thien_tuong_liem_kinh.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.35 (Thiên Tướng gặp Liêm Trinh, Kình Dương hay chuốc hình phạt), tr.159 (Mệnh Thiên Tướng gặp Liêm Trinh, Kình Dương hội hiệp); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.35, tr.159: Thiên Tướng gặp Liêm Trinh, Kình Dương sách đoán khó tránh tù tội, hình phạt, chỉ nên theo đường tu hành.'
scope: menh
when:
  all:
  - {palace_has: thien_tuong}
  - any:
    - tam_phuong_has_all: [liem_trinh, kinh_duong]
    - giap: [liem_trinh, kinh_duong]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_tuong:V', liem_trinh, kinh_duong]}}
- {expect: true, at: dau, stars: {dau: ['thien_tuong:H'], mao: [liem_trinh, pha_quan], suu: [kinh_duong]}, note: Liêm Trinh xung chiếu, Kình Dương tam hợp}
- {expect: false, at: ngo, stars: {ngo: ['thien_tuong:V', liem_trinh], mui: [kinh_duong]}, note: Kình Dương ngoài tam phương}
---
**Tính chất:** Thiên Tướng là ấn, Liêm Trinh mang tính kỷ luật, ràng buộc, Kình Dương là sự cứng rắn, va chạm. Ba sao gặp nhau khiến cái ấn dễ bị kéo vào chuyện phép tắc, quy trách nhiệm: sách đặt tổ hợp này vào thế bất lợi về mặt pháp lý, khác hẳn với khi Thiên Tướng gặp Thiên Hình, Liêm Trinh (cách võ quý). Sách có hai chỗ: một chỗ chú là hai sao giáp bên Thiên Tướng, một chỗ nói hội hiệp, nên ở đây xét cả hai.

**Biểu hiện:** Hay rơi vào vị trí phải chịu trách nhiệm thay người khác: ký duyệt, giữ con dấu, đứng tên. Tính thẳng, bênh người, không chịu lùi nên dễ thành đối đầu với cấp trên hoặc cơ quan quản lý. Dễ vướng khiếu nại, tranh chấp hợp đồng, kỷ luật nơi làm việc, chuyện giấy tờ kéo dài. Một số người chọn môi trường kỷ luật cao (quân đội, an ninh, pháp lý) hoặc đời sống tâm linh, và thấy hợp hơn.

**Cần lưu ý:** Nên đọc kỹ, tìm hiểu kỹ trước khi ký kết hay đứng tên giúp ai; giữ hồ sơ, chứng từ rõ ràng. Tránh tranh hơn thua bằng lời nặng. Có Hóa Khoa, Thiên Giải, Địa Giải, Tả Phù, Hữu Bật hội về thì việc rắc rối thường được gỡ; thêm Đà La, Hóa Kỵ thì dây dưa lâu hơn.

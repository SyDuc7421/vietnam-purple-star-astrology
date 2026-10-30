---
key: to_hop.pha_quan_duong_linh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.41 (Phá Quân cùng Kình Dương, Linh Tinh ở Quan Lộc suốt đời vay mượn), tr.165 (phú nôm: Phá, Hao, Linh, Nhẫn cung Quan), tr.79 (Phá Quân ở Quan Lộc bị Dương Đà, Hỏa Linh thì bình thường); phần còn lại theo thông lệ']
book_notes:
- 'tr.41, tr.165: Phá Quân cùng Kình Dương, Linh Tinh ở Quan Lộc, sách đoán suốt đời vay mượn, gặp thêm Tham Lang hãm thì đi ăn xin.'
scope: quan_loc
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [kinh_duong, linh_tinh]
  - tam_phuong_has_all: [kinh_duong, linh_tinh]
tests:
- {expect: true, at: dau, stars: {dau: ['pha_quan:H', 'liem_trinh:H', kinh_duong], suu: [linh_tinh]}}
- {expect: false, at: dau, stars: {dau: ['pha_quan:H', 'liem_trinh:H', kinh_duong], suu: [hoa_tinh]}, note: Hỏa Tinh thay vì Linh Tinh}
---
**Tính chất:** Phá Quân ở Quan Lộc vốn hợp việc xông pha, đổi mới. Kình Dương (cứng, tranh đoạt) và Linh Tinh (âm ỉ, bất ngờ) cùng hội, sách cho là sự nghiệp khó đứng vững, lúc nào cũng thiếu trước hụt sau, phải vay mượn để xoay. Phá Quân hãm thì nặng; miếu vượng thì công danh chỉ ở mức bình thường.

**Biểu hiện:** Làm việc gì cũng phải bỏ vốn trước, thu về chậm, nên hay phải ứng trước, vay ngắn để xoay vòng. Nơi làm việc dễ va chạm, cạnh tranh gay gắt, bị người khác tranh công. Hay đổi hướng nghề nghiệp giữa chừng nên vốn kinh nghiệm bị đứt quãng. Tự kinh doanh thì dòng tiền căng, dễ vướng nợ nhà cung cấp, đối tác.

**Cần lưu ý:** Nên tránh mở rộng bằng vốn vay khi dòng tiền chưa vững; làm công ăn lương, có thu nhập đều thường hợp hơn giai đoạn đầu. Tìm hiểu kỹ trước khi ký hợp đồng góp vốn. Có Hóa Lộc, Hóa Quyền, Lộc Tồn, Văn Xương, Văn Khúc hội về thì đỡ nhiều; gặp thêm Thiên Hình, Hóa Kỵ, Đại Hao, Tiểu Hao thì càng nên giữ an toàn tài chính.

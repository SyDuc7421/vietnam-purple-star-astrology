---
key: to_hop.pha_quan_liem_trinh_hoa_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.154 (Phá Liêm gặp Hỏa Tinh, tai nạn vì nghề nghiệp), tr.40 (Phá Quân cùng Liêm Trinh, Hỏa Linh đồng độ vất vả bôn ba), tr.79 (Phá Quân cùng Liêm Trinh ở Quan Lộc không hợp đường văn); phần còn lại theo thông lệ']
book_notes:
- 'tr.154: Phá Quân, Liêm Trinh gặp Hỏa Tinh, sách đoán thường chết vì tai nạn nghề nghiệp.'
scope: quan_loc
when:
  all:
  - palace_has_all: [pha_quan, liem_trinh]
  - tam_phuong_has_any: [hoa_tinh]
tests:
- {expect: true, at: dau, stars: {dau: ['pha_quan:H', 'liem_trinh:H'], mao: [hoa_tinh]}}
- {expect: false, at: dau, stars: {dau: ['pha_quan:H', 'liem_trinh:H'], mao: [linh_tinh]}, note: Linh Tinh thay vì Hỏa Tinh}
---
**Tính chất:** Phá Quân cùng Liêm Trinh ở Quan Lộc (Mão, Dậu, cả hai đều hãm) chủ nghề nghiệp vất vả, không hợp đường văn, hợp việc tay chân, kỹ thuật, công trình. Gặp Hỏa Tinh, sách nhắc riêng rủi ro phát sinh ngay trong công việc: lửa, nhiệt, máy móc, va chạm.

**Biểu hiện:** Hay làm những việc có yếu tố nguy hiểm: xây dựng, cơ khí, điện, bếp, lái xe, vận hành máy, lực lượng vũ trang. Tính nóng, làm nhanh, dễ bỏ qua quy trình để cho xong việc. Nơi làm việc dễ có sự cố, va chạm với người cùng làm. Công việc nhiều biến động, đổi chỗ làm, đổi nghề nhiều lần.

**Cần lưu ý:** Nên tuân thủ quy trình an toàn lao động, dùng đồ bảo hộ đầy đủ, không làm khi mệt hay vội; cẩn thận với lửa, điện, hóa chất, máy móc. Nếu được chọn, nghề có môi trường an toàn hơn sẽ đỡ lo. Có Thiên Giải, Giải Thần, Hóa Khoa, Lộc Tồn hội về thì nhẹ; thêm Linh Tinh, Kình Dương, Địa Không, Địa Kiếp thì càng nên cẩn trọng.

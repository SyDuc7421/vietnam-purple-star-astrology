---
key: to_hop.cu_mon_kinh_duong_hoa_linh.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.69 (bài ca Cự Môn: thủ Mệnh gặp Kình Dương, Linh Tinh, Hỏa Tinh thì việc khó thành, tính nóng nảy), tr.151 (Cự, Phá, Kình Dương tính ngang ngược); phần còn lại theo thông lệ']
book_notes:
- 'tr.156: Cự Môn, Hỏa Tinh, Kình Dương sách đoán chung thân dễ tự tìm cái chết.'
- 'tr.69: nữ Mệnh gặp thế này sách cho là cô độc (câu theo giới tính, không đưa vào).'
scope: menh
when:
  all:
  - palace_has: cu_mon
  - tam_phuong_has_any: [kinh_duong]
  - tam_phuong_has_any: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['cu_mon:V', kinh_duong], tuat: [hoa_tinh]}}
- {expect: true, at: thin, stars: {thin: ['cu_mon:H', linh_tinh], tuat: [kinh_duong]}}
- {expect: false, at: ngo, stars: {ngo: ['cu_mon:V', kinh_duong]}, note: thiếu Hỏa Tinh, Linh Tinh}
---
**Tính chất:** Cự Môn ở Mệnh gặp Kình Dương cùng Hỏa Tinh hoặc Linh Tinh: lời nói (Cự Môn) cộng thêm cái cứng, sắc (Kình Dương) và cái nóng, bùng phát (Hỏa Linh). Bài ca Cự Môn cho thế này là việc gì cũng khó suôn, người tính gấp, dễ đảo lộn. Cự Môn miếu vượng thì là người quyết liệt, dám nói; hãm thì dễ thành bốc đồng.

**Biểu hiện:** Nóng giận nhanh, phản ứng trước khi nghĩ, nói ra rồi mới hối. Hay đổi ý, kế hoạch dễ bị chính mình làm hỏng vào phút cuối. Trong công việc dễ va chạm với cấp trên, đồng nghiệp vì tranh lý. Khi bế tắc thì dồn nén, bí bách, khó tìm người để giãi bày.

**Cần lưu ý:** Tập thói quen chờ một nhịp trước khi trả lời hay quyết việc; các việc quan trọng nên viết ra, bàn với người tin cậy. Lúc căng thẳng kéo dài nên tìm người nói chuyện hoặc nhờ người có chuyên môn hỗ trợ tinh thần. Có Hóa Khoa, Thiên Lương, Tả Phù, Hữu Bật hội về thì tính hòa hơn; thêm Đà La, Hóa Kỵ thì càng dễ vướng thị phi.

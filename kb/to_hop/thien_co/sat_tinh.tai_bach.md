---
key: to_hop.thien_co_sat_tinh.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Thiên Cơ ở Tài Bạch lao tâm tính toán mới có tiền, gặp Dương Đà, Linh Hỏa hao vốn), tr.166 (phú nôm cung Tài: Thiên Cơ lực phí tâm tàn); phần còn lại theo thông lệ']
book_notes:
- 'tr.80: Thiên Cơ ở Tài Bạch gặp Kình Đà, Hỏa Linh sách đoán phá sản.'
scope: tai_bach
when:
  all:
  - palace_has: thien_co
  - any:
    - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: tuat, stars: {tuat: ['thien_co:B', 'thien_luong:M', da_la]}}
- {expect: true, at: tuat, stars: {tuat: ['thien_co:B', 'thien_luong:M'], thin: [linh_tinh], ngo: [kinh_duong]}, note: hai sát tinh chiếu về}
- {expect: false, at: tuat, stars: {tuat: ['thien_co:B', 'thien_luong:M'], thin: [linh_tinh]}, note: chỉ một sát tinh xung chiếu}
---
**Tính chất:** Thiên Cơ ở Tài Bạch là tiền đến từ tính toán, lao tâm. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách cho dễ hao vốn lớn: sự tính toán bị đẩy thành vội, liều, hoặc vướng người khác chen vào phần lợi. Thiên Cơ hãm thì áp lực tiền bạc kéo dài; miếu vượng thì vẫn kiếm được nhưng khó giữ.

**Biểu hiện:** Thu nhập đến từng đợt, có lúc khá rồi hụt. Hay xoay vốn, rải tiền vào nhiều việc nhỏ cùng lúc; dễ thiệt vì quyết định vội, vì đối tác thiếu minh bạch, vì khoản cho vay hay bảo lãnh khó đòi. Tiền ra cho sửa chữa, sự cố bất ngờ cũng nhiều, nên cảm giác làm mãi mà không dư.

**Cần lưu ý:** Giữ một khoản dự phòng riêng, không dồn vốn vào một việc; xem kỹ giấy tờ, cẩn trọng khi cho vay, đứng ra bảo lãnh. Ưu tiên nguồn thu đều từ chuyên môn hơn những việc may rủi. Có Lộc Tồn, Hóa Lộc, Thiên Lương hội về thì đỡ hao; thêm Địa Không, Địa Kiếp thì càng nên chặt chẽ trong chi tiêu.

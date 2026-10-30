---
key: to_hop.that_sat_hoa_duong.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (gặp Hỏa Tinh thì Thất Sát thêm uy thế, gặp hung tinh thì làm nghề sát sinh), tr.39 (Thất Sát gặp Hỏa Tinh, Kình Dương); phần còn lại theo thông lệ']
book_notes:
- 'tr.39: Thất Sát gặp Hỏa Tinh, Kình Dương sách đoán nghèo và hèn, làm nghề đồ tể hoặc sai nha hung hãn.'
scope: menh
when:
  all:
  - palace_has: that_sat
  - palace_has_any: [hoa_tinh, kinh_duong]
  - tam_phuong_has_all: [hoa_tinh, kinh_duong]
tests:
- {expect: true, at: ngo, stars: {ngo: ['that_sat:M', kinh_duong], dan: [hoa_tinh]}}
- {expect: false, at: ngo, stars: {ngo: ['that_sat:M', kinh_duong]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Thất Sát vốn mang uy của võ tướng. Hỏa Tinh làm cái uy ấy bốc lên nhanh và nóng, Kình Dương thêm phần sắc, thẳng tay. Sách cho rằng gặp cả hai thì Thất Sát mất chỗ tiết chế: sức mạnh dồn vào việc tay chân nặng, việc phải cứng rắn với người khác, khó lên được chỗ quý hiển. Thất Sát miếu (Dần, Thân, Tý, Ngọ) thì còn thành người làm việc gan, được nể; hãm thì dễ thành nóng nảy, chật vật.

**Biểu hiện:** Tính nóng, quyết nhanh, nói là làm, ít chịu nghe can. Hợp những việc cần gan và tay nghề cứng: lao động nặng, thực thi, bảo vệ, cơ khí, chế biến. Tiền bạc thường đến bằng sức lực, khó tích lũy vì hay chi theo hứng hoặc vì nóng giận mà bỏ dở. Dễ va chạm với người xung quanh, bị cho là thô.

**Cần lưu ý:** Nên tập nói chậm lại một nhịp, tránh giải quyết việc bằng nóng giận. Học thêm một nghề có kỹ thuật để sức mạnh có chỗ dùng bền. Giữ an toàn khi làm việc với máy, lửa, vật sắc. Có Tử Vi, Lộc Tồn, Hóa Lộc, Hóa Quyền hội về thì uy dùng đúng chỗ, đời khá hơn hẳn.

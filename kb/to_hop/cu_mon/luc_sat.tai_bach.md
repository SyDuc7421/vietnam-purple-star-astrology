---
key: to_hop.cu_mon_luc_sat.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn ở Tài Bạch hay bị cạnh tranh), tr.81 (Cự Môn ở Tài Bạch gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì hao nghiệp); phần còn lại theo thông lệ']
book_notes:
- 'tr.81: sách cho là phá nghiệp.'
scope: tai_bach
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ngo, stars: {ngo: ['cu_mon:V', dia_khong], tuat: [dia_kiep]}}
- {expect: false, at: ngo, stars: {ngo: ['cu_mon:V', dia_khong]}, note: chỉ một sát tinh}
---
**Tính chất:** Cự Môn ở Tài Bạch đã chủ cạnh tranh, tiền dễ hao vì tính toán không kỹ. Có sát tinh tại cung và hội thêm sát tinh, sách cho là dễ hao cả cơ nghiệp: tiền mất không chỉ do chi tiêu mà do tranh chấp, đầu tư sai, bị lừa hoặc bị kéo vào nợ người khác. Cự Môn hãm thì nặng hơn.

**Biểu hiện:** Làm ra tiền được nhưng hay mất từng khoản lớn một lúc: một vụ hợp tác đổ vỡ, một khoản cho vay không đòi được, một lần tin lời bạn. Có thể vướng tranh chấp tiền bạc với người thân, đối tác. Tâm lý muốn gỡ nhanh sau khi mất lại dễ dẫn tới mất thêm.

**Cần lưu ý:** Nên tách bạch tiền làm ăn và tiền gia đình, luôn giữ khoản dự phòng không đụng tới. Xem kỹ giấy tờ, tìm hiểu kỹ trước khi ký, hạn chế bảo lãnh và cho vay. Khi đã thua lỗ thì dừng lại xem xét thay vì cố gỡ. Có Hóa Lộc, Lộc Tồn, Hóa Khoa, Thiên Phủ chiếu thì giữ được nhiều; thêm Hóa Kỵ thì càng nên thận trọng.

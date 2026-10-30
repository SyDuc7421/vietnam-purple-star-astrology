---
key: to_hop.cu_mon_luc_sat.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Cự Môn ở Thiên Di ra ngoài lao tâm, hay gặp thị phi; thêm Địa Không, Địa Kiếp, Kình Dương, Đà La, Hỏa Tinh, Linh Tinh càng xấu); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['cu_mon:H', dia_kiep], tuat: [hoa_tinh]}}
- {expect: false, at: thin, stars: {thin: ['cu_mon:H'], tuat: [hoa_tinh], ty: [dia_kiep]}, note: không có sát tinh trong cung}
- {expect: false, at: thin, stars: {thin: ['cu_mon:H', dia_kiep]}, note: chỉ một sát tinh}
---
**Tính chất:** Cự Môn ở Thiên Di đã chủ ra ngoài hay bị dị nghị, phải lao tâm. Có sát tinh đóng tại cung và thêm sát tinh hội về, sách cho là càng xấu: chuyện thị phi bên ngoài không còn là lời ra tiếng vào mà dễ thành va chạm, tranh chấp, hao tổn. Cự Môn hãm thì nặng hơn.

**Biểu hiện:** Đi làm ăn xa, đổi chỗ ở, đi công tác hay gặp người khó chơi, bị hiểu lầm, có khi bị đổ lỗi thay. Hợp tác với người lạ dễ vỡ vì bất đồng lời nói. Đi lại hay gặp trục trặc nhỏ: lỡ chuyến, mất đồ, giấy tờ thiếu. Ở môi trường mới thường mất thời gian lâu mới được tin.

**Cần lưu ý:** Ở nơi lạ nên ít nói, quan sát trước, giữ giấy tờ và hành lý cẩn thận. Thỏa thuận với đối tác bên ngoài nên có văn bản, tìm hiểu kỹ trước khi ký. Có Hóa Lộc, Hóa Khoa, Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật hội về thì gặp người giúp; có Hóa Kỵ thêm vào thì nên tránh tranh cãi nơi đông người.

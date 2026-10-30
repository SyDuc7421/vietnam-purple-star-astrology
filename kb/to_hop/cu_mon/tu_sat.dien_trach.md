---
key: to_hop.cu_mon_tu_sat.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn ở Điền Trạch phá nghiệp cũ), tr.89 (Cự Môn ở Điền Trạch gặp Tứ Sát thì khó có đất cắm dùi); phần còn lại theo thông lệ']
book_notes:
- 'tr.89: sách cho là không có tấc đất cắm dùi.'
scope: dien_trach
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['cu_mon:H', kinh_duong], than: [linh_tinh]}}
- {expect: false, at: thin, stars: {thin: ['cu_mon:H', kinh_duong], than: [dia_kiep]}, note: Địa Kiếp không thuộc Tứ Sát}
---
**Tính chất:** Tứ Sát là Kình Dương, Đà La, Hỏa Tinh, Linh Tinh. Cự Môn ở Điền Trạch vốn khó giữ nghiệp cũ; có sát tinh đóng tại cung và thêm sát tinh hội về, sách cho rất khó có nhà đất riêng. Cự Môn hãm thì nặng hơn; miếu vượng thì chậm mà vẫn có.

**Biểu hiện:** Nhà ở hay biến động: chuyển chỗ nhiều lần, ở thuê lâu, hoặc nhà có nhưng vướng tranh chấp, sửa chữa liên miên. Của cha mẹ để lại dễ chia nhỏ, bán đi, có khi thành chuyện bất hòa trong họ. Mua nhà dễ gặp vấn đề giấy tờ, quy hoạch, hàng xóm. Trong nhà hay hỏng vặt điện nước.

**Cần lưu ý:** Nên tích lũy từ từ, ưu tiên chỗ ở ổn định hơn là đầu tư nhà đất. Mọi giao dịch nên tìm hiểu kỹ pháp lý, có người am hiểu cùng xem giấy tờ. Bảo trì điện, nước, bếp trong nhà định kỳ. Có Hóa Lộc, Lộc Tồn, Thái Dương sáng, Thiên Phủ chiếu thì đỡ nhiều; thêm Địa Không, Địa Kiếp thì càng nên thận trọng.

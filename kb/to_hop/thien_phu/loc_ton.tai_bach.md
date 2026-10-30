---
key: to_hop.thien_phu_loc_ton.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.30 (Thiên Phủ gặp Lộc Tồn, Vũ Khúc giàu to), tr.31 (Thiên Phủ, Lộc Tồn, Xương Khúc tiền của dư dả; Thiên Phủ ở Tài Bạch có Lộc Tồn, Tả Hữu cũng giàu); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_phu
  - tam_phuong_has_any: [loc_ton]
tests:
- {expect: true, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', loc_ton]}}
- {expect: true, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M'], than: [loc_ton]}, note: Lộc Tồn ở tam hợp}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', kinh_duong]}, note: thiếu Lộc Tồn}
---
**Tính chất:** Thiên Phủ là kho, Lộc Tồn là lộc giữ được. Sách cho Thiên Phủ gặp Lộc Tồn (nhất là thêm Vũ Khúc) là giàu lớn; có Văn Xương, Văn Khúc thì tiền của dư dả. Ở Tài Bạch, hai sao cùng tính giữ của nên tài chính vững hơn hẳn.

**Biểu hiện:** Kiếm tiền đều, chắc, ít bấp bênh; biết để dành, tích lũy lâu thành vốn lớn. Hợp việc liên quan tài chính, kho quỹ, quản lý tài sản, kinh doanh ổn định lâu năm. Hay có thêm nguồn thu từ tài sản sẵn có như cho thuê, tiền lãi. Chi tiêu cẩn thận, có lúc bị người nhà cho là chặt chẽ quá.

**Cần lưu ý:** Giữ của tốt nhưng đừng để tiền nằm im quá lâu vì ngại; tìm hiểu kỹ trước khi đầu tư. Khi người thân vay mượn, nói rõ từ đầu để tránh mất lòng. Có Vũ Khúc, Văn Xương, Văn Khúc, Tả Phù, Hữu Bật hội về thì càng thịnh; gặp Địa Không, Địa Kiếp hay Tuần, Triệt thì lộc bớt.

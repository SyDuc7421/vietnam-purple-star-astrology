---
key: to_hop.vu_khuc_loc_ma.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc gặp Lộc Mã phát tài nơi xa), tr.81 (Vũ, Lộc, Thiên Mã chiếu cung Tài); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [loc_ton, hoa_loc, thien_ma]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
  - tam_phuong_has_any: [thien_ma]
tests:
- {expect: true, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', loc_ton], than: [thien_ma]}}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', loc_ton]}, note: thiếu Thiên Mã}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M'], thin: [hoa_loc], than: [thien_ma]}, note: Lộc và Mã đều ở ngoài cung}
---
**Tính chất:** Vũ Khúc là sao tài, đóng Tài Bạch đã là đúng chỗ. Có Lộc (Lộc Tồn hoặc Hóa Lộc) cho nguồn tiền và Thiên Mã cho sự di chuyển hội về, sách cho là phát tài, nhất là tiền kiếm ở nơi xa. Vũ Khúc miếu vượng thì của tụ được; đắc, bình thì vào nhiều mà cũng phải chi nhiều.

**Biểu hiện:** Tiền đến từ việc đi lại, giao thương, làm ăn khác vùng: buôn bán liên tỉnh, xuất nhập khẩu, vận chuyển, công việc phải đi công tác thường xuyên. Càng năng động, chịu mở rộng địa bàn thì thu nhập càng tăng; ngồi một chỗ thì tài lộc chậm lại. Dòng tiền thường lưu chuyển nhanh, vốn quay vòng liên tục chứ ít khi nằm im.

**Cần lưu ý:** Tiền chạy nhanh thì dễ thiếu sổ sách: nên tách bạch vốn làm ăn với tiền chi tiêu, giữ một khoản dự phòng. Gặp Địa Không, Địa Kiếp hay Tuần, Triệt thì lộc giảm, nên làm chắc từng bước; có thêm Tả Phù, Hữu Bật thì có người phụ giúp quản tiền.

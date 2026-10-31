---
key: to_hop.thien_phu_quyen_loc.dien_trach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thiên Phủ ở Tài Bạch, Điền Trạch được quyền lộc tụ về thì giàu), tr.89 (Thiên Phủ ở Điền Trạch nhiều đất cát); quyền lộc hiểu là hai trong Hóa Quyền, Hóa Lộc, Lộc Tồn theo thông lệ; phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: dien_trach
when:
  all:
  - palace_has: thien_phu
  - count_at_least: {stars: [hoa_quyen, hoa_loc, loc_ton], min: 2, where: tam_phuong}
tests:
- {expect: true, at: suu, stars: {suu: ['thien_phu:M'], ti: [hoa_quyen], dau: [loc_ton]}, note: Quyền, Lộc Tồn ở tam hợp}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M'], dau: [hoa_loc], thin: [loc_ton]}, note: Lộc Tồn ở cung ngoài tam phương}
---
**Tính chất:** Thiên Phủ ở Điền Trạch vốn chủ nhà đất; sách gộp Tài Bạch và Điền Trạch trong câu Thiên Phủ được quyền lộc tụ về thì giàu. Hiểu theo thông lệ là có ít nhất hai trong Hóa Quyền, Hóa Lộc, Lộc Tồn hội về. Lộc làm nhà đất sinh lợi, Hóa Quyền cho quyền đứng tên, quyết định về tài sản.

**Biểu hiện:** Có khả năng sở hữu nhà đất sớm hoặc tăng dần theo thời gian, đôi khi ở nhiều nơi. Thường là người đứng ra quản tài sản chung của gia đình, dòng họ. Nhà đất có thể thành nguồn thu như cho thuê, mở cửa hàng tại nhà. Gia đình nề nếp, nhà cửa khang trang, chịu chi cho chỗ ở.

**Cần lưu ý:** Nắm quyền tài sản chung thì nên rõ ràng giấy tờ, bàn bạc với người thân để tránh hiềm khích. Tìm hiểu kỹ pháp lý trước khi ký. Có Tả Phù, Hữu Bật hội về thì bền; gặp Tuần, Triệt, Địa Không, Địa Kiếp thì có lúc kẹt giấy tờ hoặc phải bán bớt.

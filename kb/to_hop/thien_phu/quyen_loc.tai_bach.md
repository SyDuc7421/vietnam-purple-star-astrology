---
key: to_hop.thien_phu_quyen_loc.tai_bach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thiên Phủ ở Tài Bạch, Điền Trạch được quyền lộc tụ về thì giàu), tr.81 (Thiên Phủ ở Tài Bạch cùng Liêm Trinh, Vũ Khúc thêm Quyền Lộc là phú ông); quyền lộc hiểu là hai trong Hóa Quyền, Hóa Lộc, Lộc Tồn theo thông lệ; phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has: thien_phu
  - count_at_least: {stars: [hoa_quyen, hoa_loc, loc_ton], min: 2, where: tam_phuong}
tests:
- {expect: true, at: tuat, stars: {tuat: ['liem_trinh:B', 'thien_phu:V', hoa_loc], dan: [loc_ton]}, note: Hóa Lộc đồng cung, Lộc Tồn ở tam hợp}
- {expect: true, at: tuat, stars: {tuat: ['liem_trinh:B', 'thien_phu:V'], thin: [hoa_quyen], ngo: [loc_ton]}, note: Quyền và Lộc Tồn chiếu về}
- {expect: false, at: tuat, stars: {tuat: ['liem_trinh:B', 'thien_phu:V', hoa_loc]}, note: chỉ có Hóa Lộc}
---
**Tính chất:** Sách cho Thiên Phủ ở Tài Bạch, Điền Trạch được Hóa Quyền, Hóa Lộc tụ về thì giàu; cùng Vũ Khúc hoặc Liêm Trinh thêm Quyền Lộc là phú ông. Hiểu theo thông lệ là có ít nhất hai trong Hóa Quyền, Hóa Lộc, Lộc Tồn hội về. Lộc làm nguồn thu dồi dào, Hóa Quyền cho quyền quyết định với tiền bạc; đặt trên cái kho vững của Thiên Phủ nên tiền vừa đến vừa giữ được.

**Biểu hiện:** Thường nắm quyền chi tiêu, quản ngân sách trong gia đình hoặc nơi làm việc. Thu nhập tăng theo vị trí: càng có trách nhiệm càng nhiều lộc. Hợp làm chủ, quản lý tài chính, kinh doanh có quy mô. Giỏi đàm phán giá cả, giữ thế chủ động trong giao dịch, được đối tác nể.

**Cần lưu ý:** Quyền với tiền đi kèm trách nhiệm: nên minh bạch sổ sách, tách bạch tiền chung tiền riêng. Tránh vì tự tin mà dồn hết vào một chỗ. Có Vũ Khúc, Tả Phù, Hữu Bật hội về thì càng vững; gặp Hóa Kỵ, Địa Không, Địa Kiếp thì có lúc tranh chấp, hao hụt, cần xem kỹ giấy tờ.

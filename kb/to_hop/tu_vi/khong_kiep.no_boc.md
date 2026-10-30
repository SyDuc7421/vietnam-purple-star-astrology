---
key: to_hop.tu_vi_khong_kiep.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Tử Vi ở Nô Bộc bị Không Kiếp: dễ chuốc oán, bị phản); phần còn lại theo thông lệ']
book_notes:
- 'tr.87: Tử Vi ở Nô Bộc bị Không Kiếp sách cho dễ chiêu oán thù, bị phản bội.'
scope: no_boc
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: ty, stars: {ty: ['tu_vi:V', dia_kiep], thin: [dia_khong]}}
- {expect: false, at: ty, stars: {ty: ['tu_vi:V', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Địa Không, Địa Kiếp làm hụt, làm vỡ. Tử Vi ở Nô Bộc vốn đã là vị trí sái, uy quyền bị chia ra ngoài; gặp thêm Không Kiếp thì sách cho là dễ chuốc oán thù, bị người dưới phản lại.

**Biểu hiện:** Giúp người mà bị phụ; cất nhắc người rồi người đó quay sang cạnh tranh. Cộng sự rời đi mang theo khách hàng, ý tưởng, bí quyết. Cho bạn mượn tiền khó đòi, đòi thì mất lòng. Nhóm đang làm tốt bỗng tan vì một hiểu lầm về quyền lợi. Mình thường không thấy trước vì quá tin, hoặc vì nghĩ vị thế của mình đủ giữ người.

**Cần lưu ý:** Nói rõ quyền lợi, trách nhiệm từ đầu để tránh oán về sau; hợp đồng rõ, phân quyền, giữ bảo mật thông tin quan trọng. Cẩn trọng khi cho vay, bảo lãnh cho bạn bè, cấp dưới. Lộc Tồn, Hóa Khoa, Tả Phù, Hữu Bật hội về thì phần phản phúc nhẹ hơn; thêm Kình Dương, Đà La thì tranh chấp dễ thành căng thẳng.

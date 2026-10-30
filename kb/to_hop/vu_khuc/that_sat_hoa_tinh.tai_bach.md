---
key: to_hop.vu_khuc_that_sat_hoa_tinh.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (Vũ Khúc đồng cung Thất Sát, Hỏa Tinh vì tiền bạc mà bị hại), tr.80 (Vũ Khúc cùng Thất Sát ở Tài Bạch); phần còn lại theo thông lệ']
book_notes:
- 'tr.26: Vũ Khúc, Thất Sát, Hỏa Tinh đồng cung sách cho vì tiền mà bị hại.'
scope: tai_bach
when:
  all:
  - palace_has_all: [vu_khuc, that_sat, hoa_tinh]
tests:
- {expect: true, at: dau, stars: {dau: ['vu_khuc:D', 'that_sat:H', hoa_tinh]}}
- {expect: false, at: dau, stars: {dau: ['vu_khuc:D', 'that_sat:H']}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Vũ Khúc cùng Thất Sát ở Tài Bạch là tay trắng làm nên, tiền kiếm bằng sức và sự liều. Hỏa Tinh đồng cung làm mọi thứ nhanh và gắt hơn: tiền đến nhanh, rủi ro cũng đến nhanh. Sách cho tổ hợp này là vì tiền mà chuốc họa.

**Biểu hiện:** Thu nhập theo đợt, có lúc được món lớn rồi lại mất vì một quyết định vội. Hay bị cuốn vào đầu tư nóng, vay mượn để xoay vốn, hoặc va chạm gay gắt với đối tác về phân chia lợi nhuận. Tiền bạc dễ là nguyên nhân bất hòa với người thân, bạn bè.

**Cần lưu ý:** Giữ một khoản dự phòng không đụng tới, không dùng tiền vay cho việc mạo hiểm. Việc làm chung nên có hợp đồng, sổ sách rõ ràng; tránh đứng ra bảo lãnh. Gặp thêm Kình Dương, Đà La thì rủi ro tăng, nên chậm lại; có Lộc Tồn, Hóa Lộc thì có của tích lại được.

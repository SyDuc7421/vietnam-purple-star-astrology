---
key: to_hop.chung_van_khuc_hoa_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.72 (Văn Khúc thủ Mệnh gặp Hóa Kỵ, Hỏa Tinh: giỏi biện thuyết, tam phương có ác sát thì dễ chiêu hung họa); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - {palace_has: van_khuc}
  - palace_has_any: [hoa_ky, hoa_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["van_khuc", "hoa_ky"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["van_khuc"]}}
---
**Tính chất:** Sách cho Văn Khúc gặp Hóa Kỵ hoặc Hỏa Tinh ở Mệnh là người biện thuyết giỏi, nhưng tam phương có ác sát thì lời nói dễ đem họa. Chữ nghĩa ở đây có độ sắc và độ gắt.

**Biểu hiện:** Tranh luận giỏi, phản bác nhanh, hợp với nghề cần lý lẽ. Lời nói có thể làm người khác nhớ lâu, cả khen lẫn oán. Dễ vướng chuyện vì đã viết hay đã nói ra.

**Cần lưu ý:** Nên đọc lại trước khi gửi những gì liên quan đến người khác, và tìm hiểu kỹ trước khi ký. Khi đang nóng thì tránh viết công khai.

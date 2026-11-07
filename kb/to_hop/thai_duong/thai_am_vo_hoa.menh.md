---
key: to_hop.thai_duong_thai_am_vo_hoa.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.65-66 (Nhật Nguyệt ở Sửu Mùi, tam phương không có Khoa Quyền Lộc: phúc mỏng, dù có cát tinh kết quả cũng chẳng ra gì), tr.76 (phú nôm: Nhật Nguyệt đồng cung Sửu Mùi là người khó hiển đạt về công danh); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.66: thêm sát tinh xung phá thì suốt đời bần cùng']
scope: menh
when:
  all:
  - palace_has_all: [thai_duong, thai_am]
  - not:
      tam_phuong_has_any: [hoa_khoa, hoa_quyen, hoa_loc]
tests:
- {"expect": true, "at": "mui", "stars": {"mui": ["thai_duong:D", "thai_am:D"]}}
- {"expect": false, "at": "mui", "stars": {"mui": ["thai_duong:D", "thai_am:D", "hoa_quyen"]}}
---
**Tính chất:** Sách nói khá rõ về Nhật Nguyệt ở Sửu, Mùi khi tam phương không có Khoa, Quyền, Lộc: sách cho là phần nền kém đầy đặn, cát tinh cũng khó đỡ, và phú nôm thêm rằng khó hiển đạt về công danh. Hai sao ở đây chỉ vượng hoặc đắc nên không quá sáng.

**Biểu hiện:** Có năng lực nhiều mặt nhưng khó nổi bật ở mặt nào, hay thấy mình làm nhiều mà ít được công nhận. Dễ do dự, đổi hướng giữa cái mình thích và cái an toàn. Thành quả có thể đến chậm hơn bạn bè cùng lứa.

**Cần lưu ý:** Có thể đặt mục tiêu theo năng lực thực, không theo danh vị. Tập trung vào một chuyên môn sâu, và tìm môi trường đánh giá bằng kết quả cụ thể.

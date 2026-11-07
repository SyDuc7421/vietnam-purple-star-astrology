---
key: to_hop.thai_duong_thai_am_khoa_quyen_loc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.65-66 (Nhật Nguyệt ở Sửu Mùi thủ Mệnh: điều kiện là tam phương có Khoa, Quyền, Lộc); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - palace_has_all: [thai_duong, thai_am]
  - tam_phuong_has_any: [hoa_khoa, hoa_quyen, hoa_loc]
tests:
- {"expect": true, "at": "suu", "stars": {"suu": ["thai_duong:D", "thai_am:V", "hoa_khoa"]}}
- {"expect": false, "at": "suu", "stars": {"suu": ["thai_duong:D", "thai_am:V"]}}
---
**Tính chất:** Với Nhật Nguyệt đồng cung ở Sửu, Mùi, sách đặt điều kiện rõ: tam phương phải có Hóa Khoa, Hóa Quyền hoặc Hóa Lộc. Sách chỉ nói vế không có thì kém; thế này có điều kiện đó, nên ở đây suy ra là hai sao có chỗ để phát huy.

**Biểu hiện:** Vừa hướng ngoại vừa hướng nội, làm được cả việc đối ngoại lẫn việc tỉ mỉ. Sự nghiệp đi lên nhờ một điểm tựa rõ: bằng cấp, quyền hạn hoặc nguồn tiền.

**Cần lưu ý:** Nên chọn một hướng chính để khỏi bị kéo giữa hai phía. Dùng đúng thế mạnh mà Hóa đó đem lại: Khoa thì học vấn, Quyền thì vị trí, Lộc thì kinh doanh.

---
key: to_hop.liem_trinh_thien_phu.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Thiên Phủ cùng Liêm Trinh ở Thiên Di: giữa lúc thiên hạ hoang mang mà hoạt động thì dễ phát tài, thường là tay buôn lớn); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: thien_di
when:
  all:
  - palace_has_all: [liem_trinh, thien_phu]
tests:
- {"expect": true, "at": "thin", "stars": {"thin": ["liem_trinh", "thien_phu"]}}
- {"expect": false, "at": "thin", "stars": {"thin": ["liem_trinh"]}}
---
**Tính chất:** Sách cho Thiên Phủ cùng Liêm Trinh ở Thiên Di là lúc người khác hoang mang thì mình dễ có tiền. Ở Thìn, Tuất Thiên Phủ vượng giữ của, Liêm Trinh bình lo xoay xở.

**Biểu hiện:** Biết tính toán khi có biến động, có quan hệ để tìm được cơ hội. Có thể làm việc buôn bán ở nhiều nơi.

**Cần lưu ý:** Có quan hệ rộng thì càng cần tách bạch tiền công và tiền riêng. Xem kỹ hợp đồng khi thị trường xáo động vì lúc đó dễ có người giấu thông tin.

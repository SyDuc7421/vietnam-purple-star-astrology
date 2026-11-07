---
key: to_hop.thien_co_thai_am.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thái Âm cùng Thiên Cơ ở Tài Bạch: tay trắng làm giàu; Thái Âm nhập miếu tiền bạc đầy kho); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has_all: [thien_co, thai_am]
  - brightness_in:
      star: thai_am
      levels: [M, V]
tests:
- {"expect": true, "at": "than", "stars": {"than": ["thien_co:V", "thai_am:V"]}}
- {"expect": false, "at": "dan", "stars": {"dan": ["thien_co:H", "thai_am:H"]}}
---
**Tính chất:** Sách cho Thái Âm cùng Thiên Cơ ở Tài Bạch là tay trắng làm giàu. Cặp này ở Thân đều vượng, nên sự tính toán của Thiên Cơ và cái giữ của Thái Âm đi với nhau.

**Biểu hiện:** Bắt đầu từ ít vốn, tích lũy dần bằng tính toán kỹ, thường từ các nghề chăm chút, tư vấn, kinh doanh nhỏ rồi lớn dần. Giỏi thấy được khoản chi nào có thể cắt.

**Cần lưu ý:** Hai sao hay đổi nên cần giữ kỷ luật tích lũy khi thu nhập tăng. Đừng vội mở rộng khi nền còn mỏng.

---
key: to_hop.thien_co_cu_mon_mao.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Cự Môn cùng Thiên Cơ ở Quan Lộc tại Mão: rất tốt); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: quan_loc
when:
  all:
  - branch_in: [mao]
  - palace_has_all: [thien_co, cu_mon]
tests:
- {"expect": true, "at": "mao", "stars": {"mao": ["thien_co", "cu_mon"]}}
- {"expect": false, "at": "dau", "stars": {"dau": ["thien_co", "cu_mon"]}}
---
**Tính chất:** Sách phân biệt: Cự Môn cùng Thiên Cơ ở Quan Lộc tại Mão thì rất tốt, tại Dậu thì hay mà khó bền. Sách không nêu lý do, và hai sao ở hai cung này đều miếu nên độ sáng không giải thích được khác biệt.

**Biểu hiện:** Giỏi dùng lời nói và phân tích để lập nghiệp: luật, giảng dạy, tư vấn, truyền thông, bán hàng phức tạp. Sự nghiệp đi lên nhờ tiếng nói có trọng lượng.

**Cần lưu ý:** Cự Môn vẫn dễ gây thị phi nơi làm việc; nên giữ lời nói có căn cứ và ghi lại các thỏa thuận quan trọng.

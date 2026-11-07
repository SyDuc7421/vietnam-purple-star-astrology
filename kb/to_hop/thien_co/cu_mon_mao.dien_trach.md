---
key: to_hop.thien_co_cu_mon_mao.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (Thiên Cơ cùng Cự Môn ở Điền Trạch tại Mão: nhiều ruộng vườn nhà cửa); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: dien_trach
when:
  all:
  - branch_in: [mao]
  - palace_has_all: [thien_co, cu_mon]
tests:
- {"expect": true, "at": "mao", "stars": {"mao": ["thien_co", "cu_mon"]}}
- {"expect": false, "at": "dau", "stars": {"dau": ["thien_co", "cu_mon"]}}
---
**Tính chất:** Cùng một cặp sao mà sách chia theo cung: Thiên Cơ, Cự Môn tại Mão thì nhiều nhà đất, tại Dậu thì khó giữ. Sách không nêu lý do, và hai sao ở Mão hay Dậu đều miếu nên độ sáng không giải thích được khác biệt này.

**Biểu hiện:** Biết tìm hiểu trước khi mua, chọn được vị trí có giá trị. Có thể có hơn một nơi ở hoặc tài sản đất đai qua thời gian.

**Cần lưu ý:** Cự Môn vẫn dễ sinh chuyện lời qua tiếng lại, nên giấy tờ nhà đất cần rõ ràng từ đầu và xem kỹ ranh giới, quyền sở hữu với hàng xóm hay người thân.

---
key: to_hop.chung_thien_luong.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (phú nôm: Phụ Mẫu hội Thiên Lương: cha mẹ cùng được an vui); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.87: nguyên câu nói cha mẹ cùng thọ; Thiên Lương hãm bị Tứ Sát thì vào viện mồ côi hoặc làm con nuôi']
scope: phu_mau
when:
  all:
  - brightness_in:
      star: thien_luong
      levels: [M, V]
      where: tam_phuong
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_y"], "thin": ["thien_luong:M"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_y"], "thin": ["thien_luong:H"]}, "note": "Thiên Lương hãm"}
- {"expect": false, "at": "ty", "stars": {"ty": ["da_la"], "thin": ["thien_luong:M"]}, "note": "Tứ Sát ở cung"}
---
**Tính chất:** Phú nôm cho Phụ Mẫu hội Thiên Lương là cha mẹ cùng an vui. Thiên Lương là sao che chở; ở đây xét Thiên Lương sáng trong tam phương và cung không có Tứ Sát, vì sách dặn Thiên Lương hãm gặp Tứ Sát là vế xấu.

**Biểu hiện:** Cha mẹ hoặc người lớn trong nhà biết giữ nếp, được họ hàng kính trọng. Lúc gia đình có việc thường có người đứng ra khuyên giải. Con học được sự tử tế từ nhà.

**Cần lưu ý:** Nên tận dụng lời khuyên của người lớn trong những việc lớn, nhưng vẫn tự quyết. Khi cha mẹ có tuổi, sắp xếp để cha mẹ có bạn bè và sinh hoạt riêng.

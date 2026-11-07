---
key: to_hop.chung_loc_ton_cat.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Lộc Tồn ở Quan Lộc gặp cát tinh: văn võ đều hay, thuộc cách tài quan song mỹ); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: quan_loc
when:
  all:
  - {palace_has: loc_ton}
  - count_at_least:
      stars: [van_xuong, van_khuc, ta_phu, huu_bat, thien_khoi, thien_viet, hoa_khoa, hoa_quyen]
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["loc_ton", "van_xuong"], "thin": ["thien_khoi"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["loc_ton", "van_xuong"]}}
---
**Tính chất:** Sách cho Lộc Tồn ở Quan Lộc gặp cát tinh là tài quan song mỹ: có chức và có tiền đi cùng nhau. Ở đây xét ít nhất hai cát tinh hội về trong tam phương.

**Biểu hiện:** Công việc có thu nhập ổn định gắn với vị trí: lương, phụ cấp, quyền lợi rõ ràng. Hợp với tổ chức lớn, chuyên môn được trả cao. Tiền đến đều hơn là đến đột ngột.

**Cần lưu ý:** Lộc Tồn có tính giữ nên dễ ngại rủi ro và ngại đổi chỗ; nên xem lại định kỳ xem mình có đang bị trả thấp so với thị trường. Kình Dương, Đà La luôn kề hai bên nên cần giữ lời nói và tránh tranh chấp quyền lợi với đồng nghiệp.

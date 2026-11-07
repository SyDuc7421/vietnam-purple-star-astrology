---
key: to_hop.chung_hoa_quyen_cat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.75 (Hóa Quyền cần các sao tốt phù trợ thì sự nghiệp hiên ngang, đảm lượng hơn người); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - {palace_has: hoa_quyen}
  - count_at_least:
      stars: [van_xuong, van_khuc, ta_phu, huu_bat, thien_khoi, thien_viet]
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["hoa_quyen", "ta_phu"], "ngo": ["thien_viet"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["hoa_quyen", "ta_phu"]}}
---
**Tính chất:** Sách cho Hóa Quyền cần có sao tốt phù trợ mới thành sự nghiệp hiên ngang, đảm lượng hơn người. Ở đây xét có ít nhất hai cát tinh trong tam phương, nên quyền có người và có học vấn đỡ.

**Biểu hiện:** Dám nhận trách nhiệm, thường được giao phần quyết định. Có người giúp thực hiện nên làm được việc lớn. Người khác tìm đến để xin ý kiến cuối cùng.

**Cần lưu ý:** Có quyền thì dễ quen ra lệnh; nên giữ thói quen hỏi người làm trực tiếp. Tách việc và người khi góp ý để giữ đội ngũ.

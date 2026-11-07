---
key: to_hop.chung_hoa_linh_tu_phu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.74 (Hỏa Tinh, Linh Tinh ở miếu địa cần có Tham Lang, Tử Vi, Thiên Phủ hội tụ thì thành uy quyền); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - palace_has_any: [hoa_tinh, linh_tinh]
  - any:
    - brightness_in:
        star: hoa_tinh
        levels: [M, V, D]
    - brightness_in:
        star: linh_tinh
        levels: [M, V, D]
  - tam_phuong_has_any: [tham_lang, tu_vi, thien_phu]
tests:
- {"expect": true, "at": "ngo", "stars": {"ngo": ["hoa_tinh:M"], "tuat": ["tham_lang"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["hoa_tinh:H"], "thin": ["tham_lang"]}}
---
**Tính chất:** Sách cho Hỏa Tinh, Linh Tinh ở miếu địa (ở đây tính cả đắc) tại Mệnh cần Tham Lang, Tử Vi, Thiên Phủ hội tụ thì mới thành uy quyền. Sao lửa có chỗ dựa thì tính nóng thành sức quyết đoán.

**Biểu hiện:** Nhanh, dám quyết, chịu được áp lực, người khác phải nể. Hợp với công việc cần phản ứng nhanh hoặc đứng mũi chịu sào. Có thể nổi lên nhanh ở một giai đoạn.

**Cần lưu ý:** Tính nóng dễ làm mất lòng người vào lúc không cần. Nên có một người dám nói thật với mình, và chờ một lúc trước khi trả lời điều khiến mình giận.

---
key: to_hop.chung_quyen_loc.tu_tuc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.93 (phú nôm: Quyền, Lộc ở Tử Tức: con hiển vinh); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tu_tuc
when:
  all:
  - palace_has_any: &id001 [hoa_quyen, hoa_loc, loc_ton]
  - count_at_least:
      stars: *id001
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["hoa_quyen"], "thin": ["hoa_loc"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["hoa_quyen"]}, "note": "chỉ có một sao"}
- {"expect": false, "at": "ty", "stars": {"thin": ["hoa_quyen"], "than": ["hoa_loc"]}, "note": "không sao nào trong cung"}
---
**Tính chất:** Phú nôm nói "Quyền Lộc" ở Tử Tức thì con hiển đạt. Ở đây hiểu là có ít nhất hai trong Hóa Quyền, Hóa Lộc, Lộc Tồn hội về, một sao nằm ngay trong cung. Quyền cho bản lĩnh, Lộc cho thuận lợi về của cải.

**Biểu hiện:** Con có năng lực, sớm tự lập, có thể đạt vị trí hoặc thu nhập tốt. Việc con làm dễ có của, và con có chính kiến, thích tự quyết. Về sau con có thể là chỗ dựa cho cha mẹ.

**Cần lưu ý:** Con có chính kiến nên cha mẹ nên hỏi ý thay vì quyết thay. Nên dạy con quản lý tiền từ sớm.

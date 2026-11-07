---
key: to_hop.chung_hinh_hao.tu_tuc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.92 (phú nôm: Hình, Hao ở Tử Tức: hiếm hoi; có quý tinh thì lại đông con); phần còn lại theo thông lệ']
scope: tu_tuc
when:
  all:
  - {palace_has: thien_hinh}
  - palace_has_any: [dai_hao, tieu_hao]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_hinh", "tieu_hao"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_hinh"]}}
---
**Tính chất:** Phú nôm cho Thiên Hình gặp Hao ở Tử Tức là đường con cái hiếm hoi, nhưng thêm rằng quý tinh chiếu tới thì đổi khác. Hình làm khó, Hao làm hụt, còn cát tinh giải bớt.

**Biểu hiện:** Có thể ít con hoặc có con muộn. Sự chăm sóc con tốn tiền hơn dự tính; đôi khi quan hệ với con khá nghiêm, ít mềm mỏng.

**Cần lưu ý:** Nên tính trước chi phí học hành và sức khỏe của con. Có quý tinh hội về (theo thông lệ gồm Thiên Khôi, Thiên Việt) thì nhẹ hơn. Với con, nên bớt phê phán và tăng trò chuyện.

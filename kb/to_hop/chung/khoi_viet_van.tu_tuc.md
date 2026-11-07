---
key: to_hop.chung_khoi_viet_van.tu_tuc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.93 (phú nôm: Khôi, Việt, văn tinh ở Tử Tức: con đỗ đạt đứng đầu); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tu_tuc
when:
  all:
  - palace_has_any: [thien_khoi, thien_viet, van_xuong, van_khuc]
  - count_at_least:
      stars: [thien_khoi, thien_viet, van_xuong, van_khuc]
      min: 2
      where: tam_phuong
  - tam_phuong_has_any: [thien_khoi, thien_viet]
  - tam_phuong_has_any: [van_xuong, van_khuc]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_khoi"], "thin": ["van_xuong"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_khoi"]}}
---
**Tính chất:** Phú nôm cho Khôi Việt gặp văn tinh ở Tử Tức là con đỗ đạt đứng đầu. Khôi Việt là cơ hội, người nâng đỡ; Xương Khúc là học vấn, nên con vừa học được vừa gặp người dẫn đường.

**Biểu hiện:** Con học tốt, thi cử thuận, dễ gặp thầy hay, được chọn vào lớp hoặc chương trình tốt. Đường sự nghiệp của con thường đi qua bằng cấp và các kỳ xét tuyển.

**Cần lưu ý:** Dù có thế tốt, đừng đặt kỳ vọng thành áp lực. Nên đầu tư đúng năng khiếu của con, để con theo đuổi môn mình thật sự thích. Cùng bài phú cũng có câu nói Xương Khúc ở Tử Tức thì con ham chơi, nên con học dễ cũng cần được rèn tính kỷ luật.

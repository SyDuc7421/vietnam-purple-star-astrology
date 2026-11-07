---
key: to_hop.thien_dong_cat_tinh.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.66-67 (Thiên Đồng thủ Mệnh gặp cát tinh: thông minh, lanh lợi, làm gì cũng dễ lọt); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - {palace_has: thien_dong}
  - not:
      brightness_in:
        star: thien_dong
        levels: [H]
  - count_at_least:
      stars: [van_xuong, ta_phu, huu_bat, thien_khoi, thien_viet, van_khuc]
      min: 2
      where: tam_phuong
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["thien_dong:V", "van_khuc"], "thin": ["thien_khoi"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["thien_dong:V", "van_khuc"]}}
- {"expect": false, "at": "ngo", "stars": {"ngo": ["thien_dong:H", "van_khuc"], "tuat": ["thien_khoi"]}, "note": "Thiên Đồng hãm"}
---
**Tính chất:** Sách cho Thiên Đồng gặp cát tinh là thông minh, lanh lợi, làm gì cũng dễ lọt. Ở đây xét Thiên Đồng không hãm, có ít nhất hai trong Xương, Khúc, Tả, Hữu, Khôi, Việt hội về; phần hiền trở thành lợi thế giao tiếp.

**Biểu hiện:** Được người khác quý và giúp một cách tự nhiên. Học nhanh, nói chuyện dễ nghe, ít có kẻ thù. Cơ hội thường đến qua người quen.

**Cần lưu ý:** Vì mọi thứ khá thuận nên dễ thiếu động lực vươn xa. Nên tự đặt mục tiêu có thời hạn, và đừng để người khác quyết thay chỉ vì mình ngại.

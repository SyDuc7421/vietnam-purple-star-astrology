---
key: to_hop.chung_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.71-72 (Văn Xương thủ Mệnh ở vượng cung: chí lớn tài cao, văn học tinh thông; Văn Khúc thủ Mệnh: tướng mạo đường đường, chí khí hiên ngang); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - any:
    - brightness_in:
        star: van_xuong
        levels: [M, V, D]
    - brightness_in:
        star: van_khuc
        levels: [M, V, D]
  - not:
      palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, hoa_ky]
tests:
- {"expect": true, "at": "thin", "stars": {"thin": ["van_xuong:D"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["van_xuong:H"]}, "note": "Văn Xương hãm"}
- {"expect": false, "at": "thin", "stars": {"thin": ["van_xuong:D", "hoa_ky"]}}
---
**Tính chất:** Sách cho Văn Xương, Văn Khúc thủ Mệnh là chí lớn tài cao, có tướng mạo và chí khí. Sách chỉ khen Văn Xương khi ở vượng cung; hai sao này cao nhất là đắc nên ở đây xét khi sao đắc và cung không có Tứ Sát hay Hóa Kỵ.

**Biểu hiện:** Có khiếu chữ nghĩa hoặc ăn nói, thích học, hay được đánh giá cao trong môi trường có bằng cấp. Làm việc có thẩm mỹ, chú ý cách trình bày. Cả khi không có chính tinh, học vấn vẫn là điểm tựa rõ.

**Cần lưu ý:** Giỏi nói và viết nên đôi khi chuộng hình thức hơn kết quả. Nên đi kèm một kỹ năng thực hành và đừng dừng ở mức biết nhiều mà không làm.

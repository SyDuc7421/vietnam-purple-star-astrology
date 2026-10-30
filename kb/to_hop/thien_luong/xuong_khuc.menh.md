---
key: to_hop.thien_luong_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (hội Xương Khúc, Tả Hữu quyền vị lớn), tr.38 (Thiên Lương, Văn Xương ở miếu vượng hiển đạt), tr.70 (bài ca: hội Tả Hữu Xương Khúc phú quý), tr.156 (Văn Khúc gặp Thiên Lương ở Ngọ hoặc chiếu từ Tý quý hiển), tr.160 (Cơ Lương gặp Xương Khúc thì nhanh nhạy); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [M, V]}
  - tam_phuong_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M'], ty: [van_khuc]}}
- {expect: true, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', van_xuong]}}
- {expect: false, at: hoi, stars: {hoi: ['thien_luong:H', van_xuong]}, note: Thiên Lương hãm}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M'], mui: [van_khuc]}, note: Văn Khúc ngoài tam phương}
---
**Tính chất:** Thiên Lương sáng ở Mệnh vốn chín chắn, giỏi lý lẽ. Gặp Văn Xương hoặc Văn Khúc thì thêm chữ nghĩa, khả năng diễn đạt: sách nhiều lần khen tổ hợp này là hiển đạt nhờ học vấn, văn chương. Ở Ngọ có Văn Khúc đồng cung hoặc từ Tý chiếu lên được sách xếp vào bậc quý hiển; cùng Thiên Cơ ở Thìn, Tuất mà gặp Xương Khúc thì nhanh nhạy, biến báo giỏi.

**Biểu hiện:** Học hành thuận, thi cử dễ đỗ; viết, nói có sức thuyết phục, hợp nghề giảng dạy, nghiên cứu, pháp chế, tư vấn, biên tập, quản lý hành chính. Được nể vì hiểu biết hơn là vì tiền; danh tiếng đến từ chuyên môn, bằng cấp, bài viết. Đủ cả Xương lẫn Khúc thì tiếng tốt rộng hơn, có Tả Phù, Hữu Bật thêm vào thì có người giúp đưa lên vị trí lãnh đạo.

**Cần lưu ý:** Nên đầu tư vào bằng cấp, chứng chỉ và sản phẩm viết vì đó là đường tiến chính. Tránh thói lý thuyết, nói hay mà chậm làm. Gặp Kình Dương, Đà La, Hóa Kỵ thì cẩn thận lời viết ra giấy, dễ thành chuyện thị phi; ký giấy tờ nên đọc kỹ.

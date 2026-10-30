---
key: to_hop.thien_tuong_xuong_khuc.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Tướng ở Quan Lộc cùng Xương Khúc, Tả Hữu hiển vinh), tr.35 (hội Xương Khúc vị đến công khanh); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thien_tuong:V', tu_vi, van_khuc], ngo: [van_xuong]}}
- {expect: false, at: tuat, stars: {tuat: ['thien_tuong:V', tu_vi, van_khuc], suu: [van_xuong]}, note: Văn Xương ngoài tam phương}
---
**Tính chất:** Ở Quan Lộc, Thiên Tướng chủ quyền chức, kỷ cương; Văn Xương, Văn Khúc chủ học vấn, văn bằng, giấy tờ. Hội nhau thì sách cho là hiển vinh: con đường sự nghiệp đi bằng chữ nghĩa và uy tín chuyên môn. Thiên Tướng miếu vượng thì chức vị bền; hãm (Mão, Dậu) thì vẫn có danh nghề nhưng thăng tiến chậm, hay đổi chỗ.

**Biểu hiện:** Hợp nghề cần bằng cấp, chứng chỉ và văn bản: hành chính, pháp chế, giáo dục, nghiên cứu, kiểm toán, biên tập, ngoại giao, tư vấn chính sách. Thăng tiến qua thi tuyển, đánh giá năng lực, sáng kiến viết thành văn hơn là qua quan hệ. Thường được giao soạn quy định, chuẩn hóa quy trình, đào tạo người mới. Danh tiếng trong nghề đến từ sản phẩm có tên mình: bài viết, đề án, hồ sơ chuẩn.

**Cần lưu ý:** Nên đầu tư bằng cấp, chứng chỉ đúng lúc vì đó là đòn bẩy chính. Tránh sa vào giấy tờ mà chậm việc thực. Gặp Hóa Kỵ thì văn bản dễ bị bắt lỗi, nên rà soát kỹ trước khi ký, gửi; có Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì danh càng rõ.

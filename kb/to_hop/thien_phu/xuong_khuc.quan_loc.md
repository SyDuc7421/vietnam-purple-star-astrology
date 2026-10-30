---
key: to_hop.thien_phu_xuong_khuc.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (cung Quan Lộc: Văn Xương cùng Thiên Phủ, Văn Khúc giàu sang đều có), tr.31 (Thiên Phủ, Xương Khúc, Tả Hữu đỗ đạt cao); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_phu
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: mui, stars: {mui: ['thien_phu:M', van_xuong], suu: [van_khuc]}, note: Văn Khúc xung chiếu}
- {expect: false, at: mui, stars: {mui: ['thien_phu:M'], suu: [van_xuong, van_khuc]}, note: Xương Khúc đều ở ngoài cung}
---
**Tính chất:** Ở Quan Lộc, sách cho Văn Xương cùng Thiên Phủ, Văn Khúc là được cả giàu lẫn sang. Thiên Phủ giữ nền ổn định cho sự nghiệp, Xương Khúc thêm học vấn và khả năng văn bản, nên con đường đi lên thường qua chuyên môn và uy tín hơn là qua mạo hiểm.

**Biểu hiện:** Hợp các nghề cần chữ nghĩa và quản lý: hành chính, tài chính kế toán, ngân hàng, luật, giáo dục, xuất bản, nghiên cứu. Hay được giao soạn thảo quy chế, hồ sơ quan trọng, đại diện đơn vị trong việc giấy tờ. Thăng tiến đều nhờ bằng cấp và sự cẩn trọng; công việc vừa có thu nhập ổn vừa có tiếng. Có thiên hướng gắn bó lâu một nơi, xây vị trí vững.

**Cần lưu ý:** Đừng ngại nhận việc mới đòi hỏi thuyết trình, thuyết phục; cập nhật kiến thức đều đặn để không bị tụt lại. Có Tả Phù, Hữu Bật, Hóa Khoa, Hóa Quyền hội về thì chức vị rõ; gặp Hóa Kỵ thì cẩn thận văn bản, hợp đồng, nên đọc kỹ trước khi ký.

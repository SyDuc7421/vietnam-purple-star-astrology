---
key: to_hop.thien_co_van_khuc.quan_loc
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Thiên Cơ nhập miếu ở Quan Lộc hội Văn Khúc làm lương thần); phần còn lại theo thông lệ']
book_notes: ['tr.78: sách nói Thiên Cơ miếu hội Văn Khúc có thấy Kình Đà, Hỏa Linh mới tốt']
scope: quan_loc
when:
  all:
  - palace_has: thien_co
  - brightness_in: {star: thien_co, levels: [M, V]}
  - tam_phuong_has_any: [van_khuc]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_co:M', cu_mon], hoi: [van_khuc]}}
- {expect: false, at: suu, stars: {suu: ['thien_co:H', van_khuc]}, note: Thiên Cơ hãm}
- {expect: false, at: mao, stars: {mao: ['thien_co:M', cu_mon]}, note: thiếu Văn Khúc}
---
**Tính chất:** Sách cho Thiên Cơ miếu vượng ở Quan Lộc hội Văn Khúc là người được bề trên tin dùng, vào hàng bề tôi giỏi. Mưu lược của Thiên Cơ có Văn Khúc giúp phần lời lẽ, văn bản và tài ứng đối, nên cái giỏi được người khác nhìn thấy và trọng dụng.

**Biểu hiện:** Sự nghiệp đi lên nhờ khả năng trình bày, soạn thảo, thuyết phục. Hợp vai trợ lý cấp cao, thư ký điều hành, cố vấn chính sách, pháp chế, truyền thông, phân tích, giảng dạy. Hay được giao những việc khó cần người vừa khéo nói vừa chín chắn. Chức vị thường đến từ uy tín chuyên môn và sự tin cậy hơn là từ tranh giành; càng ở gần người ra quyết định càng phát huy.

**Cần lưu ý:** Giữ sự chừng mực và trung thực, vì tài ăn nói dễ bị nghi là khéo miệng. Văn Khúc hãm hoặc gặp Hóa Kỵ thì nên cẩn trọng với văn bản, lời hứa, cam kết. Có Hóa Quyền, Hóa Khoa, Văn Xương cùng hội về thì vị trí vững hơn; gặp Địa Không, Địa Kiếp thì công việc dễ đổi chỗ, nên giữ quan hệ tốt với người cũ.

---
key: to_hop.thai_am_thai_duong_xuong_khuc_ta_huu.quan_loc
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thái Âm ở Quan Lộc hội cùng Thái Dương, Xương Khúc, Tả Hữu thì làm tới bậc tam phẩm); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes: ['tr.79: Thái Âm hãm sách cho kiêu căng, phá ngang, khó hiển đạt']
scope: quan_loc
when:
  all:
  - palace_has: thai_am
  - tam_phuong_has_any: [thai_duong]
  - tam_phuong_has_all: [van_xuong, van_khuc]
  - tam_phuong_has_any: [ta_phu, huu_bat]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thai_am:M', van_xuong], mao: ['thai_duong:V', van_khuc], mui: [ta_phu]}}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', van_xuong], mao: ['thai_duong:V', van_khuc]}, note: thiếu Tả Phù, Hữu Bật}
---
**Tính chất:** Thái Âm ở Quan Lộc chủ công việc ổn định, có tiếng thanh liêm, hợp việc nhà nước hay tổ chức lớn. Sách nói khi hội đủ Thái Dương, Văn Xương, Văn Khúc và Tả Phù hoặc Hữu Bật thì có thể lên tới chức vị khá cao. Thái Dương cho danh và sự công khai, Xương Khúc cho học vấn và giấy tờ, Tả Hữu cho người giúp sức; ghép lại là thế thăng tiến bằng năng lực và được nâng đỡ.

**Biểu hiện:** Hợp các vị trí quản lý hành chính, giáo dục, tài chính công, pháp chế, ngoại giao, nơi cần cả chuyên môn lẫn uy tín. Thăng tiến theo bậc thang rõ ràng, nhờ bằng cấp, thành tích và người đỡ đầu. Có đồng nghiệp, cấp dưới sẵn lòng hỗ trợ; công việc ít bị gián đoạn lớn. Thái Âm miếu vượng thì bền và kín đáo; Sách dặn Thái Âm hãm thì khó hiển đạt, nên khi đó đường tiến chậm và không chắc.

**Cần lưu ý:** Nên đi đường bài bản: học thêm, lấy chứng chỉ, xây quan hệ công việc lâu dài, giữ tiếng tốt. Có thêm Hóa Khoa, Hóa Quyền thì càng vững; gặp Hóa Kỵ, Địa Không, Địa Kiếp thì đề phòng thị phi, giấy tờ sai sót, nên làm việc có văn bản rõ ràng.

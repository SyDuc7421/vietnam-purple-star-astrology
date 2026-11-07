---
key: to_hop.thien_dong_ta_huu_van_xuong.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.28 (Thiên Đồng gặp Tả Hữu, Văn Xương, Thiên Lương thì quý hiển), tr.67 (Thiên Đồng gặp cát tinh phò trợ thì thông minh, việc gì cũng dễ thành); phần còn lại theo thông lệ']
book_notes: ['tr.28: sách nói riêng cho người tuổi Nhâm, Ất']
scope: menh
when:
  all:
  - palace_has: thien_dong
  - palace_has_any: [ta_phu, huu_bat, van_xuong]
  - tam_phuong_has_all: [ta_phu, huu_bat, van_xuong]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_dong:M', ta_phu], mao: [huu_bat], mui: [van_xuong]}}
- {expect: false, at: hoi, stars: {hoi: ['thien_dong:M', ta_phu], mao: [huu_bat]}, note: thiếu Văn Xương}
---
**Tính chất:** Thiên Đồng cho tính hiền, dễ hợp, nhưng hay thiếu lực đẩy. Tả Phù, Hữu Bật là người giúp sức, Văn Xương là học vấn, giấy tờ, chữ nghĩa. Ba sao này cùng hội về thì cái hiền của Thiên Đồng có chỗ dựa và có công cụ: sách cho là quý hiển. Có Thiên Lương hội chiếu thì càng đủ. Thiên Đồng miếu vượng thì rõ nhất; hãm thì vẫn được nâng đỡ nhưng thành tựu vừa phải.

**Biểu hiện:** Học tốt, viết và trình bày gọn, dễ thi cử, lấy bằng cấp. Ở tập thể thường được mến, được giới thiệu, được giao việc điều phối, làm cầu nối. Con đường đi lên nhờ uy tín và các mối quan hệ tốt hơn là nhờ tranh giành. Hợp công việc hành chính, giáo dục, tư vấn, văn phòng, nơi cần người chu đáo, đáng tin.

**Cần lưu ý:** Được người giúp nhiều dễ thành quen dựa; nên tự đặt mục tiêu và tự đi bước quyết định. Giữ chữ tín trong giấy tờ, cam kết. Gặp thêm Hóa Kỵ, Kình Dương, Đà La thì vẫn có danh nhưng hay vướng lời ra tiếng vào; có Hóa Khoa thì tiếng tốt càng bền.

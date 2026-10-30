---
key: to_hop.tu_vi_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.21 (Tử Vi đi với Văn Xương thi đỗ, với Văn Khúc được ban thưởng), tr.22 (Tử Vi, Xương Khúc phú quý khả kỳ); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', van_xuong], tuat: [van_khuc]}}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', van_xuong]}, note: thiếu Văn Khúc}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M'], tuat: [van_xuong], ty: [van_khuc]}, note: Xương Khúc đều ở ngoài cung}
---
**Tính chất:** Văn Xương, Văn Khúc là sao của học vấn, thi cử, văn chương, lời nói. Sách cho Tử Vi đi với Văn Xương thì thi đỗ, đi với Văn Khúc thì được trọng dụng, ban thưởng; hội đủ cả hai thì giàu sang có thể chờ. Quyền của Tử Vi có chữ nghĩa đi kèm nên bền và được nể.

**Biểu hiện:** Học hành, thi cử, bằng cấp thuận; nói và viết có sức thuyết phục, có phong thái lịch lãm. Dễ được trọng dụng ở những vị trí cần cả uy lẫn văn: quản lý giáo dục, hành chính, pháp chế, truyền thông, ngoại giao, tư vấn. Được người trên để ý qua bài viết, bài nói, hồ sơ chỉn chu.

**Cần lưu ý:** Văn Xương ở Dần, Ngọ, Tuất hoặc Văn Khúc ở Ngọ, Tuất (hãm) thì chữ nghĩa nhiều mà thực hành ít, nên chú trọng kết quả thực. Có Tả Phù, Hữu Bật, Hóa Khoa thì danh càng rõ; gặp Hóa Kỵ, Kình Dương, Đà La thì dễ vướng thị phi vì giấy tờ, lời nói, nên đọc kỹ văn bản trước khi ký.

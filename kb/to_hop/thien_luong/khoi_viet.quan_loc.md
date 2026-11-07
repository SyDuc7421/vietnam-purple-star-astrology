---
key: to_hop.thien_luong_khoi_viet.quan_loc
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Lương miếu ở Ngọ hội Tả Hữu, Khôi Việt là tài văn võ); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: quan_loc
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [M]}
  - tam_phuong_has_all: [thien_khoi, thien_viet]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M', thien_khoi], dan: [thien_viet]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M', thien_khoi]}, note: thiếu Thiên Việt}
- {expect: false, at: hoi, stars: {hoi: ['thien_luong:H'], mao: [thien_khoi], ti: [thien_viet]}, note: Thiên Lương hãm}
---
**Tính chất:** Thiên Khôi, Thiên Việt là hai sao quý nhân, chủ thi cử, được người trên nâng đỡ. Thiên Lương miếu ở Quan Lộc có uy tín, chuyên môn; sách có một câu chung cho Thiên Lương miếu ở Ngọ hội Tả Hữu, Khôi Việt là người có tài văn võ; ở đây tách riêng Khôi Việt và mở rộng sang Thìn, Tuất. Khác Tả Hữu (người giúp ngang hàng, cấp dưới), Khôi Việt nghiêng về người trên tiến cử.

**Biểu hiện:** Hay được cấp trên, thầy, người có vị thế để ý và giới thiệu vào vị trí tốt; thi tuyển, xét chọn, đấu thầu dễ đỗ. Có những bước ngoặt nghề nghiệp đến từ một người dẫn đường. Hợp làm trong cơ quan nhà nước, tổ chức lớn, học thuật, nơi có hệ thống thăng tiến rõ ràng. Bản thân sau này cũng thường làm người nâng đỡ lớp sau.

**Cần lưu ý:** Nên giữ quan hệ tốt, biết ơn với người đã giúp mình và chủ động tìm người hướng dẫn trong nghề. Đừng quá trông vào sự tiến cử mà lơi chuyên môn. Gặp Hóa Kỵ hoặc Đà La thì quan hệ với cấp trên dễ có hiểu lầm, nên báo cáo rõ ràng; có thêm Hóa Khoa, Văn Xương thì đường thi cử, bằng cấp càng thuận.

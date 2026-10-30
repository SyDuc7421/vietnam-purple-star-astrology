---
key: to_hop.pha_quan_loc_ma.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân, Tham Lang gặp Lộc Mã), tr.165 (phú nôm: Phá, Tham, Lộc Mã giao nhau); phần còn lại theo thông lệ']
book_notes:
- 'tr.40, tr.165: Phá Quân, Tham Lang gặp Lộc Mã, sách đoán đàn ông lãng đãng, đàn bà đa dâm.'
scope: menh
when:
  all:
  - palace_has: pha_quan
  - tam_phuong_has_any: [tham_lang]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
  - tam_phuong_has_any: [thien_ma]
tests:
- {expect: true, at: dan, stars: {dan: ['pha_quan:H', thien_ma], ngo: [tham_lang], tuat: [that_sat], than: [loc_ton]}}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H'], ngo: [tham_lang], tuat: [that_sat], than: [loc_ton]}, note: thiếu Thiên Mã}
---
**Tính chất:** Phá Quân và Tham Lang luôn hội nhau trong tam hợp, một sao ưa đổi mới, một sao ưa hưởng thụ. Gặp thêm Lộc (Lộc Tồn hoặc Hóa Lộc) và Thiên Mã, tiền đến và cơ hội đi xa đều có, nên sách cho là người lãng đãng, khó giữ mình, ham vui ham lạ, tình cảm dễ lăng nhăng.

**Biểu hiện:** Năng động, kiếm tiền khá nhờ đi lại, buôn bán, giao thiệp rộng. Có tiền là muốn trải nghiệm: du lịch, ăn chơi, mua sắm, quen người mới. Ít chịu gắn bó lâu với một chỗ ở, một công việc, một mối quan hệ. Duyên với người khác giới nhiều, dễ vướng chuyện tình cảm phức tạp, ghen tuông, mang tiếng.

**Cần lưu ý:** Nên đặt giới hạn cho chi tiêu hưởng thụ, giữ một phần thu nhập lại sau mỗi chuyến làm ăn. Trong tình cảm nên rõ ràng, giữ lời hứa để tránh rắc rối. Có Thiên Lương, Hóa Khoa, Văn Xương, Văn Khúc hội về thì tính phóng khoáng thành sự cởi mở có chừng mực; thêm Đào Hoa, Hồng Loan, Thiên Diêu thì càng nên giữ mình.

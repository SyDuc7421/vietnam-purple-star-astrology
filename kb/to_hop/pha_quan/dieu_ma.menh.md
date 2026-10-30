---
key: to_hop.pha_quan_dieu_ma.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.165 (phú nôm: Phá Quân, Diêu, Mã họp vào là phường du đãng); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [thien_dieu, thien_ma]
  - tam_phuong_has_all: [thien_dieu, thien_ma]
tests:
- {expect: true, at: than, stars: {than: ['pha_quan:H', thien_ma], ty: [thien_dieu]}}
- {expect: false, at: than, stars: {than: ['pha_quan:H', thien_ma]}, note: thiếu Thiên Diêu}
---
**Tính chất:** Phá Quân ưa phá khuôn; Thiên Diêu chủ ham vui, sắc dục, mê đắm; Thiên Mã chủ đi lại, xê dịch. Ba sao họp ở Mệnh, phú nôm cho là người du đãng: thích rong ruổi, khó ràng buộc, dễ sa vào cuộc vui.

**Biểu hiện:** Ghét bị gò bó, thích tự do đi lại, dễ bỏ nhà, bỏ việc để theo một cuộc chơi, một chuyến đi, một người mới gặp. Bạn bè đông, phần nhiều là bạn chơi. Có duyên, dễ được người khác giới để ý, nhưng ít khi gắn bó lâu. Tiền kiếm được thường tiêu vào vui chơi, rượu, các mối quan hệ. Việc làm hay chọn theo sở thích, ngắn hạn, tự do.

**Cần lưu ý:** Nên chọn bạn bè có chọn lọc, tránh xa môi trường cờ bạc, rượu chè. Có thể biến tính ưa xê dịch thành nghề (du lịch, vận tải, kinh doanh lưu động) để có đầu ra chính đáng. Có Thiên Lương, Hóa Khoa, Lộc Tồn, Tả Phù, Hữu Bật hội về thì tính phóng túng được kiềm; thêm Đào Hoa, Hồng Loan, Hóa Kỵ thì càng nên giữ mình.

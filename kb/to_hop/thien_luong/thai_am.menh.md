---
key: to_hop.thien_luong_thai_am.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thiên Lương ở Dậu, Thái Âm ở Tỵ là kẻ phiêu bạt), tr.152 (Thái Âm hãm gặp Thiên Lương thì cô hàn, phiêu lãng nơi xa), tr.165 (Thái Âm hãm gặp Lương càng gian truân); phần còn lại theo thông lệ']
book_notes:
- 'tr.152: Thái Âm hãm gặp Thiên Lương ở thân mệnh, sách nói cô hàn phiêu lãng, mê tửu sắc nơi đất khách.'
scope: menh
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [H]}
  - brightness_in: {star: thai_am, levels: [H], where: tam_phuong}
tests:
- {expect: true, at: dau, stars: {dau: ['thien_luong:H', 'thai_duong:H'], ti: ['thai_am:H']}}
- {expect: false, at: hoi, stars: {hoi: ['thien_luong:H'], mui: ['thai_am:D']}, note: Thái Âm không hãm}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M'], dan: ['thai_am:H']}, note: Thiên Lương miếu}
---
**Tính chất:** Thái Âm luôn hội về tam hợp với Thiên Lương. Khi cả hai cùng mờ (Thiên Lương ở Dậu cùng Thái Dương, Thái Âm ở Tỵ), sách gọi là người phiêu bồng: Thiên Lương mất sức che chở, Thái Âm mất phần êm ấm, ổn định của gia đạo, nên đời dễ trôi dạt.

**Biểu hiện:** Sớm rời nhà, sống xa quê, hay chuyển nơi làm, nơi ở; có giai đoạn cảm thấy lẻ loi dù quanh mình đông người. Tình cảm dễ đến nhanh đi nhanh, khó gắn bó lâu. Tiền đến không đều, tích lũy chậm. Có xu hướng tìm khuây khỏa trong các cuộc vui, rượu bia, quan hệ xã giao khi buồn.

**Cần lưu ý:** Nên chủ động giữ liên lạc với gia đình và một nhóm bạn tin cậy để có chỗ dựa. Lập thói quen tiết kiệm đều, dù ít. Để ý mức độ vui chơi, không để thú vui thành gánh nặng sức khỏe, tiền bạc. Có Hóa Lộc, Lộc Tồn, Tả Phù, Hữu Bật hội về thì phần phiêu bạt hóa thành đi xa lập nghiệp; gặp thêm Thiên Mã, Đà La thì càng khó yên.

---
key: to_hop.tham_lang_song_hao.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang hội Song Hao: mọi việc thành hư hoa), tr.163 (phú nôm: Song Hao hội Tham Lang); Đại Hao, Tiểu Hao luôn xung chiếu nhau; phần còn lại theo thông lệ']
book_notes:
- 'tr.163: phú nôm cho Song Hao hội Tham Lang là đa dâm.'
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {expect: true, at: ngo, stars: {ngo: ['tham_lang:V', 'dai_hao:H'], ty: ['tieu_hao:H']}}
- {expect: false, at: ngo, stars: {ngo: ['dai_hao:H'], ty: ['tham_lang:V', 'tieu_hao:H']}, note: Tham Lang ở đối cung, không thủ Mệnh}
---
**Tính chất:** Đại Hao và Tiểu Hao luôn đối nhau, nên khi một sao ở Mệnh thì sao kia xung chiếu. Tham Lang thủ Mệnh gặp Song Hao, sách cho là mọi việc dễ thành hư hoa: ham muốn của Tham Lang gặp sao hao tán nên làm nhiều, khoe nhiều mà đọng lại ít.

**Biểu hiện:** Chuộng hình thức, chi nhiều cho ăn mặc, tiệc tùng, đồ đẹp, những thứ để người khác nhìn thấy. Hay mở đầu nhiều việc, hứa hẹn lớn nhưng thiếu sức theo đến cùng. Tiền vào ra nhanh, khó tích lũy. Đời sống tình cảm dễ phóng túng, nhiều mối mà ít bền.

**Cần lưu ý:** Nên chọn ít việc mà làm đến nơi, ghi chép chi tiêu và để riêng một khoản không đụng tới. Trước khi khoe hay hứa, nên tự hỏi mình làm được tới đâu. Có Lộc Tồn, Hóa Lộc hoặc Tuần, Triệt thì đỡ hao; thêm Địa Không, Địa Kiếp thì tiền càng khó giữ.

---
key: to_hop.thien_luong_ta_huu.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thái Dương miếu vượng ở Phu Thê cùng Thiên Lương, thêm Tả Hữu thì người phối ngẫu hiền, thông minh, giỏi giang); phần còn lại theo thông lệ']
scope: phu_the
when:
  all:
  - palace_has_all: [thien_luong, thai_duong]
  - brightness_in: {star: thai_duong, levels: [M, V]}
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_luong:V', 'thai_duong:V', ta_phu], hoi: [huu_bat]}}
- {expect: false, at: mao, stars: {mao: ['thien_luong:V', 'thai_duong:V', ta_phu]}, note: thiếu Hữu Bật}
- {expect: false, at: dau, stars: {dau: ['thien_luong:H', 'thai_duong:H', huu_bat], ti: [ta_phu]}, note: Thái Dương hãm}
---
**Tính chất:** Thiên Lương cùng Thái Dương ở Phu Thê chỉ có ở Mão, Dậu; ở Mão Thái Dương sáng nên người phối ngẫu đứng đắn, cởi mở, có trách nhiệm. Thêm Tả Phù, Hữu Bật hội về, sách cho là người phối ngẫu hiền, thông minh, giỏi giang: không chỉ tốt tính mà còn có năng lực, gánh được việc nhà lẫn việc ngoài.

**Biểu hiện:** Người phối ngẫu thường có nghề nghiệp vững, được người ngoài nể; là chỗ dựa thực sự khi mình bận hay gặp khó. Hai người dễ thành một "đội" cùng làm: góp ý công việc cho nhau, cùng lo chuyện con cái, gia đình hai bên. Hôn nhân thường được bạn bè, người thân ủng hộ, có người giúp đỡ vun vào. Nhược điểm nhỏ: cả hai đều thích lo cho người khác nên đôi khi ôm nhiều việc ngoài, ít thời gian riêng.

**Cần lưu ý:** Nên ghi nhận năng lực của người phối ngẫu, chia việc nhà và quyết định chung một cách công bằng. Dành thời gian riêng cho hai người, đừng để việc của người khác lấn hết. Gặp thêm Hóa Kỵ, Kình Dương, Đà La thì tính cứng của cả hai dễ va nhau, nên mềm lời khi bất đồng.

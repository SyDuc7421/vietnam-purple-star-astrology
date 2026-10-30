---
key: to_hop.thai_duong_kinh_duong.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.163 (phú nôm: Thái Dương cùng Kình Dương ở Ngọ thủ Mệnh là người uy hùng như tướng), tr.26 (Kình Dương làm mắt mờ); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - branch_in: [ngo]
  - palace_has: [thai_duong, kinh_duong]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_duong:M', 'kinh_duong:H']}}
- {expect: false, at: ngo, stars: {ngo: ['thai_duong:M'], ty: [kinh_duong]}, note: Kình Dương ở đối cung, không đồng cung}
- {expect: false, at: mao, stars: {mao: ['thai_duong:V', 'kinh_duong:H']}, note: không ở Ngọ}
---
**Tính chất:** Thái Dương ở Ngọ là lúc mặt trời đứng bóng, sáng nhất. Kình Dương ở Ngọ tuy hãm nhưng gặp ánh sáng mạnh như vậy thì cái sắc, cái dữ của nó được dùng vào việc: sách phú nôm cho người Mệnh này có uy, dáng dấp như võ tướng. Đây là thế cương đi với cương, mạnh nhưng không mềm.

**Biểu hiện:** Người quyết đoán, dám đứng mũi chịu sào, có sức kéo người khác theo mình; hợp với việc cần cầm quân, chỉ huy, xử lý khủng hoảng, cạnh tranh, kỹ thuật dùng dụng cụ sắc bén. Lời nói có trọng lượng nhưng nhiều khi quá thẳng, làm người dưới ngại. Nóng lên thì quyết nhanh, có lúc vội. Kình Dương vẫn là sát tinh nên mắt, đầu và các vết thương nhỏ do va chạm là chỗ cần giữ.

**Cần lưu ý:** Uy nên đi kèm lắng nghe: hỏi ý người khác trước khi chốt việc lớn của tập thể sẽ giữ được người lâu. Tránh để tính thắng thua kéo vào tranh chấp không cần thiết. Giữ mắt khi làm việc ngoài nắng, với máy móc. Có Hóa Quyền, Hóa Khoa, Tả Phù, Hữu Bật hội về thì uy đi kèm danh chính; gặp thêm Hỏa Tinh, Linh Tinh, Hóa Kỵ thì dễ thành nóng vội, va chạm.

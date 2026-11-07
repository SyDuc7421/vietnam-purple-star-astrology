---
key: to_hop.thai_duong_kinh_da.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.26 (bài ca Thái Dương: gặp Kình Dương, Đà La thì mắt mờ), tr.51 (Kình Đà đồng cung Thái Dương, Thái Âm sinh tật ở mắt); phần còn lại theo thông lệ']
book_notes: ['tr.51: Kình, Đà gặp Nhật Nguyệt thì khắc vợ con hoặc chồng con; đồng cung thì mục tật hoặc khắc cha mẹ']
scope: menh
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [kinh_duong, da_la]
  - not: {all: [{branch_in: [ngo]}, {palace_has: kinh_duong}]}
tests:
- {expect: true, at: thin, stars: {thin: ['thai_duong:V', 'kinh_duong:D']}}
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', 'da_la:D']}}
- {expect: false, at: thin, stars: {thin: ['thai_duong:V'], mao: ['kinh_duong:H']}, note: Kình Dương ở cung bên cạnh, không đồng cung}
- {expect: false, at: ngo, stars: {ngo: ['thai_duong:M', 'kinh_duong:H']}, note: Thái Dương cùng Kình Dương ở Ngọ thuộc tổ hợp kinh_duong}
---
**Tính chất:** Thái Dương là ánh sáng; Kình Dương, Đà La đồng cung là hai sát tinh gây va chạm và trì kéo. Sách nhắc khá rõ: Thái Dương ngồi cùng Kình hoặc Đà thì phần chịu thiệt trước hết là đôi mắt, và nhiệt huyết của Thái Dương dễ biến thành nóng nảy. Thái Dương miếu vượng thì nhẹ, chủ yếu là tính gắt; hãm thì cả sức khỏe lẫn việc đều nặng nề hơn.

**Biểu hiện:** Người làm việc hăng, muốn nhanh, gặp cản trở là bực, lời nói ra thẳng và sắc nên dễ đụng chạm với người xung quanh. Có Kình Dương thì hay tranh thắng thua công khai; có Đà La thì ấm ức để trong lòng, việc hay bị kéo dài, làm đi làm lại. Mắt dễ mỏi, nên để ý thị lực, mỏi khô mắt, hoặc từng va quệt, tổn thương nhẹ quanh mắt, mặt.

**Cần lưu ý:** Nên tập hạ giọng khi tranh luận, để việc qua một đêm rồi hãy trả lời. Đeo kính bảo hộ khi làm việc với máy móc, bụi; khám mắt định kỳ và đi khám ngay khi thấy mờ, đỏ, đau kéo dài. Có Lộc Tồn, Hóa Khoa, Tả Phù, Hữu Bật hội về thì bớt va chạm; gặp thêm Hóa Kỵ, Thiên Hình thì càng nên giữ mắt.

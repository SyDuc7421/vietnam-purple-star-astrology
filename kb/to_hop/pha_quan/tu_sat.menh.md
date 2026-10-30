---
key: to_hop.pha_quan_tu_sat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.40 (Phá Quân hãm gặp Tứ Sát xung phá), tr.71–72 (Phá Quân hãm thêm sát tinh bỏ tổ nghiệp đi xa); phần còn lại theo thông lệ']
book_notes:
- 'tr.40: Phá Quân hãm gặp Tứ Sát xung phá, sách đoán phá nghiệp ly hương, tàn tật.'
- 'tr.71–72: Phá Quân ở Thân cung gặp Dương Đà, Linh Hỏa xung phá, sách đoán thương tàn, yểu chiết, chỉ nên đi tu.'
scope: menh
when:
  all:
  - palace_has: pha_quan
  - brightness_in: {star: pha_quan, levels: [H]}
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: than, stars: {than: ['pha_quan:H', kinh_duong], ty: [hoa_tinh]}}
- {expect: false, at: than, stars: {than: ['pha_quan:H', kinh_duong]}, note: chỉ một sát tinh}
- {expect: false, at: ngo, stars: {ngo: ['pha_quan:M', kinh_duong], tuat: [hoa_tinh]}, note: Phá Quân miếu}
---
**Tính chất:** Phá Quân hãm thủ Mệnh vốn tính bốc đồng, đời nhiều biến động. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh xung phá thì sức phá của Phá Quân không còn được kiềm: sách cho là dễ hao tán cơ nghiệp gia đình, phải rời quê lập nghiệp, thân thể hay gặp thương tích. Càng nhiều sát tinh tụ về càng rõ.

**Biểu hiện:** Sớm rời nhà, sống xa quê, đổi chỗ ở nhiều lần. Của cha mẹ để lại khó giữ, thường phải tự làm lại từ đầu. Tính khí cứng, dễ đối đầu, quyết định theo cơn giận rồi phải gánh hậu quả. Hay làm việc nặng, nhiều rủi ro nên tay chân dễ có sẹo, chấn thương.

**Cần lưu ý:** Tự lập sớm thường lại hợp; nên tích lũy từng bước thay vì đặt cược lớn. Khi giận nên tạm dừng trước khi nói hay làm. Để ý an toàn lao động, đi lại; đi khám khi có chấn thương kéo dài. Có Lộc Tồn, Hóa Lộc, Hóa Quyền, Hóa Khoa hội về thì sách cho là vẫn có lúc làm nên; có Thiên Giải, Giải Thần thì nhẹ bớt.

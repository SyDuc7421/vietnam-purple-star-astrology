---
key: to_hop.thai_am_tu_sat.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Thái Âm hãm ở Điền Trạch thêm Kình Đà, Hỏa Linh thì cả đời chỗ ở trôi nổi); phần còn lại theo thông lệ. Điều kiện: ít nhất hai trong bốn sát tinh ở tam phương']
scope: dien_trach
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: mao, stars: {mao: ['thai_am:H', 'kinh_duong:H'], mui: ['linh_tinh:H']}}
- {expect: false, at: mao, stars: {mao: ['thai_am:H', 'kinh_duong:H']}, note: chỉ một sát tinh}
- {expect: false, at: hoi, stars: {hoi: ['thai_am:M', 'da_la:H'], mao: ['hoa_tinh:D']}, note: Thái Âm miếu}
---
**Tính chất:** Thái Âm là sao chủ nhà cửa, nhưng hãm thì sức giữ yếu. Kình Dương, Đà La làm hao, làm vướng; Hỏa Tinh, Linh Tinh làm biến động nhanh. Sách nói Thái Âm hãm ở Điền Trạch thêm các sát tinh này thì chỗ ở trôi nổi suốt đời. Càng nhiều sát tinh hội về thì càng hay đổi chỗ; có cát tinh đi kèm thì thường chỉ là một giai đoạn dài phải thuê nhà, ở nhờ.

**Biểu hiện:** Hay chuyển nhà vì công việc, hợp đồng thuê, hoàn cảnh gia đình; khó gắn bó lâu với một chỗ. Nhà ở dễ có hỏng hóc phải sửa (thấm dột, điện nước), hàng xóm hoặc chủ nhà khó tính. Tài sản thừa kế, nhà chung với người thân dễ bị chia nhỏ, tranh cãi hoặc phải bán đi. Mua nhà thường đến muộn và vất vả.

**Cần lưu ý:** Nên tích lũy dần, chuẩn bị kỹ trước khi mua hay thuê dài hạn: kiểm tra giấy tờ, hiện trạng nhà, điều khoản hợp đồng. Để ý an toàn điện, bếp trong nhà khi có Hỏa Tinh, Linh Tinh. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật hội về thì về sau vẫn có chỗ ở ổn định.

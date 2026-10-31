---
key: to_hop.thai_am_kinh_da.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thái Âm rất sợ Kình Đà đồng cung; Thái Âm gặp Kình Đà thì người xa, của mất), tr.147 (Mệnh ở Mão có Thái Âm gặp Kình Dương là cách không trọn vẹn); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: mao, stars: {mao: ['thai_am:H', 'kinh_duong:H']}}
- {expect: true, at: hoi, stars: {hoi: ['thai_am:M', 'da_la:H']}}
- {expect: false, at: mao, stars: {mao: ['thai_am:H'], dau: ['kinh_duong:H']}, note: Kình Dương chỉ xung chiếu, không đồng cung}
---
**Tính chất:** Thái Âm là sao của sự tích góp, êm dịu và tình cảm gia đình. Sách nói Thái Âm rất sợ Kình Dương, Đà La ngồi cùng cung, và tóm gọn hệ quả là "người xa, của mất": cái tích lũy bị cắt (Kình Dương) hoặc bị bào mòn chậm (Đà La). Thái Âm hãm, nhất là ở Mão gặp Kình Dương, thì sách cho là cách không trọn vẹn, dù có sao tốt cũng khó hoàn toàn êm; Thái Âm miếu vượng thì nhẹ hơn, thường chỉ là những lần hao hụt và xa cách có thể gượng lại.

**Biểu hiện:** Bề ngoài hiền, kín đáo nhưng trong lòng hay căng thẳng, dễ tự ái, nghĩ nhiều rồi bất ngờ phản ứng gắt. Tiền vào được nhưng hay có khoản ra ngoài dự tính: cho mượn khó đòi, chi vì người thân, mua sắm theo cảm xúc. Quan hệ thân thiết (mẹ, người phối ngẫu, bạn lâu năm) dễ có giai đoạn xa nhau vì công việc, chỗ ở hoặc vì những lần im lặng kéo dài.

**Cần lưu ý:** Nên tách riêng một khoản tiết kiệm không đụng tới, cân nhắc kỹ khi cho vay hoặc đứng ra bảo lãnh. Khi buồn bực nên nói ra sớm thay vì cất giữ. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật hội về thì phần hao hụt được bù lại; gặp thêm Hỏa Tinh, Linh Tinh thì biến động rõ hơn.

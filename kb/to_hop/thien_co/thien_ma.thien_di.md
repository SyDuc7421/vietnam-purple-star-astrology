---
key: to_hop.thien_co_thien_ma.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.167 (phú nôm: Cơ Mã ở Thiên Di hãm, nhàn thì long đong đông tẩu tây trì), tr.63 (Thiên Cơ tại Tỵ là nhàn cung); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: [thien_co, thien_ma]
  - any:
    - brightness_in: {star: thien_co, levels: [H]}
    - branch_in: [ti]
tests:
- {expect: true, at: dan, stars: {dan: ['thien_co:H', thai_am, thien_ma]}}
- {expect: true, at: ti, stars: {ti: ['thien_co:B', thien_ma]}, note: Tỵ là nhàn cung của Thiên Cơ}
- {expect: false, at: than, stars: {than: ['thien_co:V', thai_am, thien_ma]}, note: Thiên Cơ vượng}
- {expect: false, at: dan, stars: {dan: ['thien_co:H', thai_am], than: [thien_ma]}, note: Thiên Mã xung chiếu, không đồng cung}
---
**Tính chất:** Thiên Cơ là sao động, Thiên Mã là sao di chuyển. Hai sao cùng đóng Thiên Di khi Thiên Cơ hãm (Dần) hoặc ở nhàn cung (Tỵ), phú nôm tả là long đong, chạy đông chạy tây. Hai sao cùng động mà Thiên Cơ không đắc thế nên đi nhiều mà ít đọng lại.

**Biểu hiện:** Thường xuyên đổi chỗ ở, nơi làm, đi công tác xa; công việc gắn với đi lại như vận tải, bán hàng lưu động, mở thị trường, dự án nhiều nơi. Ở mỗi nơi không lâu, quen biết rộng nhưng mỏng. Mệt vì di chuyển, ít thời gian cho bản thân và gia đình. Đổi hướng nhanh nên có lúc bỏ dở việc đang sắp thành.

**Cần lưu ý:** Nên đặt một chỗ dựa ổn định (chỗ ở, nghề chính) rồi mới mở rộng; tính trước chi phí đi lại, giữ sức khi phải di chuyển liên tục. Có Lộc Tồn, Hóa Lộc đi cùng Thiên Mã thì sự bôn ba sinh ra tiền; gặp Đà La, Hóa Kỵ hay Tuần, Triệt thì trắc trở hơn, nên kiểm tra kỹ lịch trình và giấy tờ.

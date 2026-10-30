---
key: to_hop.thien_luong_kinh_da.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (Thiên Lương rất kỵ Kình Dương, Đà La xung phá, dễ mang tiếng xấu); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M', kinh_duong]}}
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M'], ty: [kinh_duong], tuat: [da_la]}, note: Kình Đà cùng chiếu về}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M'], tuat: [da_la]}, note: chỉ một mình Đà La chiếu}
---
**Tính chất:** Thiên Lương thủ Mệnh là sao che chở, trọng danh dự và lẽ phải. Sách nói Thiên Lương không ngại nhiều hung tinh, nhưng rất kỵ Kình Dương, Đà La xung phá: hai sao này làm cái tốt của Thiên Lương bị hiểu sai, sinh tiếng xấu. Kình Dương làm lời nói thẳng thành gắt; Đà La làm việc kéo dài, dây dưa.

**Biểu hiện:** Hay đứng ra phân xử, góp ý, can thiệp chuyện người khác vì muốn giúp, nhưng cách làm cứng hoặc chậm khiến người ta cho là xen vào, áp đặt. Dễ bị mang tiếng oan, bị đồn đại sai về động cơ; có lúc vướng vào chuyện thị phi nơi làm việc vì bênh một bên. Thiên Lương miếu vượng thì danh tiếng tổn hại ít, rồi cũng sáng tỏ; hãm thì tiếng xấu dai dẳng hơn.

**Cần lưu ý:** Chỉ góp ý khi được hỏi, nói rõ lý do và giữ chứng cứ khi đứng ra làm chứng hay hòa giải. Tránh nhận bảo đảm cho việc của người khác khi chưa nắm rõ. Có Hóa Khoa, Văn Xương, Văn Khúc hội về thì danh tiếng được giữ; gặp thêm Hóa Kỵ thì chuyện thị phi rõ hơn.

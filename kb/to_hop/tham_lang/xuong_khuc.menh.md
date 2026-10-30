---
key: to_hop.tham_lang_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang tụ cùng Xương Khúc: nhiều hư ít thực), tr.165 (phú nôm: Tham Lang ở Dần, Thân hội Văn Xương phải lo chuyện kiện tụng); phần còn lại theo thông lệ']
book_notes:
- 'tr.165: phú nôm cho Tham Lang ở Dần, Thân hội Văn Xương là phải lo chuyện tụng đình.'
- 'tr.156: Tham Lang, Văn Xương ở Mệnh tại Tỵ, Hợi thêm Hóa Kỵ hay sát tinh thì sách đoán rất nặng (tan xương nát thịt).'
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: thin, stars: {thin: ['tham_lang:V', van_xuong], tuat: [van_khuc]}}
- {expect: false, at: thin, stars: {thin: ['tham_lang:V', van_xuong]}, note: thiếu Văn Khúc}
---
**Tính chất:** Văn Xương, Văn Khúc là sao văn chương, ăn nói; Tham Lang là sao ham muốn, đào hoa. Hội đủ Xương Khúc, ít nhất một sao ngay trong Mệnh, sách cho là "nhiều hư ít thực": tài lời nói, vẻ ngoài và ý tưởng vượt quá việc làm được.

**Biểu hiện:** Ăn nói hay, viết lách, thuyết trình, quảng cáo, bán hàng giỏi; dễ gây ấn tượng ban đầu. Nhiều dự định, hay nói trước điều chưa làm nên dễ bị cho là hứa suông. Đào hoa thêm phần lãng mạn, nhiều thơ văn, nhiều mối cảm tình. Ở Dần, Thân, sách còn nhắc dễ vướng tranh chấp vì lời nói, giấy tờ.

**Cần lưu ý:** Nên biến lời nói thành sản phẩm cụ thể: viết, dạy, truyền thông, tiếp thị là nơi tổ hợp này phát huy. Hứa ít, làm đủ; giấy tờ, hợp đồng nên đọc kỹ trước khi ký. Có Hóa Khoa, Hóa Quyền thì thực tài tăng; thêm Hóa Kỵ hay Kình Dương, Đà La thì dễ thị phi, nên thận trọng lời nói.

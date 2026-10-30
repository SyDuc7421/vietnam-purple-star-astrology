---
key: to_hop.thien_co_ac_sat.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.24 (Thiên Cơ đồng cung nhiều ác sát); phần còn lại theo thông lệ']
book_notes:
- 'tr.24: Thiên Cơ đồng cung với nhiều ác sát, sách ví như phường trộm vặt (cẩu du thử thiết).'
scope: menh
when:
  all:
  - palace_has: thien_co
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: palace}
tests:
- {expect: true, at: suu, stars: {suu: ['thien_co:H', kinh_duong, hoa_tinh]}}
- {expect: true, at: ty, stars: {ty: ['thien_co:M', hoa_tinh, linh_tinh]}}
- {expect: false, at: suu, stars: {suu: ['thien_co:H', kinh_duong], mui: [hoa_tinh]}, note: chỉ một sát tinh đồng cung, Hỏa Tinh xung chiếu}
---
**Tính chất:** Thiên Cơ là sao mưu trí. Khi chính cung Mệnh có thêm từ hai sát tinh trở lên (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh) thì trí khôn bị kéo về mưu mẹo nhỏ, lối tắt; sách nói nặng về sự gian vặt. Thiên Cơ hãm (Sửu, Mùi, Dần) thì rõ hơn; miếu vượng thì thường chỉ là tính lanh, lắm mánh.

**Biểu hiện:** Nhanh nhạy, giỏi tìm kẽ hở, thích cách làm nhanh, ăn xổi. Dễ bị cuốn vào chuyện lách quy định, tính lợi nhỏ trước mắt mà mất lòng tin của người khác. Tính nóng, nói nhanh làm vội, dễ va chạm. Hay đổi việc, đổi chỗ nên khó tích lũy uy tín lâu dài.

**Cần lưu ý:** Đem sự lanh lợi vào việc chính đáng (kỹ thuật, sửa chữa, xử lý tình huống, đàm phán) thì thành điểm mạnh. Nên giữ minh bạch tiền bạc, giấy tờ, tránh nhận việc mập mờ dù lợi trước mắt. Có Hóa Khoa, Thiên Lương, Văn Xương, Văn Khúc hội về thì tính khí được kìm lại; thêm Hóa Kỵ thì dễ mang tiếng thị phi.

---
key: to_hop.thai_am_kinh_da.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.31 (Thái Âm gặp Kình Đà thì người xa, của mất), tr.81 (Thái Âm miếu ở Tài Bạch tiền đầy kho, hãm thì khó tụ); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [kinh_duong, da_la]
tests:
- {expect: true, at: ty, stars: {ty: ['thai_am:V', thien_dong, 'kinh_duong:H']}}
- {expect: true, at: thin, stars: {thin: ['thai_am:H', 'da_la:D']}}
- {expect: false, at: ty, stars: {ty: ['thai_am:V', thien_dong], thin: ['da_la:D']}, note: Đà La ở tam hợp, không đồng cung}
---
**Tính chất:** Thái Âm ở Tài Bạch là cách giữ tiền, tích lũy dần, hợp với thu nhập đều và tài sản tích trữ. Kình Dương hoặc Đà La ngồi cùng cung là đúng điều sách gọi là "của mất": Kình Dương làm tiền ra theo từng đợt lớn, đột ngột; Đà La làm tiền rò rỉ, kéo dài, vướng víu. Thái Âm miếu vượng thì vẫn có của, chỉ là phải giữ vất vả; Thái Âm hãm thì khó để dành.

**Biểu hiện:** Tiền hay bị kẹt ở chỗ khác: cho người quen mượn, góp vốn chung, đặt cọc rồi lỡ việc. Dễ có tranh chấp nhỏ về tiền với người thân hoặc người làm ăn cùng (Kình Dương), hoặc khoản nợ, khoản phải thu dây dưa lâu (Đà La). Chi tiêu chịu ảnh hưởng cảm xúc: lúc buồn mua sắm, lúc lo thì siết chặt quá mức. Thu nhập từ công việc ổn định thì giữ được hơn tiền làm ăn ngắn hạn.

**Cần lưu ý:** Nên giữ một khoản dự phòng riêng, ghi chép rõ khi cho mượn, xem kỹ giấy tờ trước khi góp vốn hay ký cam kết tài chính. Có Lộc Tồn, Hóa Lộc hội về thì phần hao được bù; thêm Địa Không, Địa Kiếp thì càng nên thận trọng với các khoản đầu tư chưa rõ ràng.

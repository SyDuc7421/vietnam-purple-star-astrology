---
key: to_hop.liem_trinh_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.44 (Xương Khúc cùng Liêm Trinh ở Tỵ Hợi gặp hình, mang tiếng vì quan tụng, hỏng khoa cử), tr.155 (Xương Khúc hội Liêm Trinh ở Tỵ Hợi); phần còn lại theo thông lệ']
book_notes:
- 'tr.44: Xương Khúc cùng Liêm Trinh ở Tỵ, Hợi sách cho là bị hình ngục hoặc vì kiện tụng mà ô nhục.'
- 'tr.155: Mệnh Tỵ, Hợi có Liêm Trinh gặp Xương Khúc sách cho là dễ chết non.'
scope: menh
when:
  all:
  - palace_has: liem_trinh
  - branch_in: [ti, hoi]
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang, van_khuc], mao: [van_xuong]}}
- {expect: false, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang, van_khuc]}, note: thiếu Văn Xương}
---
**Tính chất:** Ở Tỵ, Hợi Liêm Trinh hãm, đồng cung Tham Lang. Văn Xương, Văn Khúc vốn là sao văn chương, thi cử, giấy tờ; nhưng hội với Liêm Tham hãm thì sách cho là "hư khoa": cái học không thành danh, lại dễ dính vào chuyện giấy tờ, kiện tụng mà mang tiếng.

**Biểu hiện:** Thông minh, nói hay, viết khéo, nhưng học hành dễ đứt quãng, thi cử lỡ dịp hoặc bằng cấp không dùng đúng chỗ. Hay dùng tài ăn nói để xoay xở, đôi khi lời hứa vượt quá việc làm được, rồi bị kéo vào tranh chấp, bị khiếu nại, tai tiếng. Tham Lang đi cùng khiến dễ bị cuốn vào thú vui, quan hệ tình cảm rắc rối, làm hỏng việc học hoặc danh tiếng.

**Cần lưu ý:** Nên theo một hướng học đến nơi đến chốn, có bằng cấp, chứng chỉ rõ ràng. Cẩn trọng với văn bản mình ký và lời mình viết ra, nhất là trên mạng. Tránh dính vào việc mờ ám dù lợi trước mắt. Có Hóa Khoa, Thiên Lương, Lộc Tồn hội về thì bớt hẳn; thêm Hóa Kỵ, Thiên Hình thì giấy tờ, pháp lý càng phải giữ kỹ.

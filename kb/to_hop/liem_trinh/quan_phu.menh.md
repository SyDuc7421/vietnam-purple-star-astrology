---
key: to_hop.liem_trinh_quan_phu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh không miếu vượng lại phạm Quan Phù nên hóa khí thành tù), tr.58 (Quan Phủ sợ hội Liêm Trinh ở hãm địa), tr.163 (Liêm Trinh, Quan Phù cùng nơi ở hãm cung); phần còn lại theo thông lệ']
book_notes:
- 'tr.163: Liêm Trinh với Quan Phù cùng cung ở hãm địa sách cho là tai hại cả đời.'
scope: menh
when:
  all:
  - palace_has: [liem_trinh, quan_phu]
  - brightness_in: {star: liem_trinh, levels: [H]}
tests:
- {expect: true, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang, quan_phu]}}
- {expect: false, at: ty, stars: {ty: ['liem_trinh:V', thien_tuong, quan_phu]}, note: Liêm Trinh miếu vượng}
- {expect: false, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang], mao: [quan_phu]}, note: Quan Phù không đồng cung}
---
**Tính chất:** Sách giải thích Liêm Trinh "hóa khí thành tù" chính vì khi không được đất tốt lại phạm Quan Phù, sao của quan sự, kiện cáo, miệng tiếng. Hai sao cùng cung khi Liêm Trinh hãm (Mão, Dậu, Tỵ, Hợi) là chỗ sách kiêng nhất: chuyện nhỏ dễ thành chuyện giấy tờ, kiện tụng.

**Biểu hiện:** Lời nói ra dễ bị bắt bẻ, ghi lại, đem ra làm chứng. Hay dính vào tranh chấp: hợp đồng, nợ nần, đất đai, khiếu nại nơi làm việc; có khi chỉ đứng ra nói giùm người khác rồi bị kéo vào. Hay va chạm với cơ quan, cấp trên, người có quyền. Thường mất nhiều thời gian, tiền bạc cho thủ tục, kiện qua kiện lại mà kết quả không như ý.

**Cần lưu ý:** Mọi thỏa thuận nên có giấy tờ rõ ràng, tìm hiểu kỹ luật trước khi ký. Cẩn trọng lời nói nơi đông người và trên mạng. Khi có bất đồng, nên thử hòa giải trước. Có Hóa Khoa, Thiên Lương, Thiên Giải hội về thì dễ gỡ; thêm Thiên Hình, Kình Dương thì nên đặc biệt giữ đúng luật.

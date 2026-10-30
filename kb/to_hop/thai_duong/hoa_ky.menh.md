---
key: to_hop.thai_duong_hoa_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.66 (bài ca Thái Dương nam mệnh: Thái Dương hãm gặp Hóa Kỵ việc mờ ám trục trặc, có thể bất ngờ hao tổn sản nghiệp; Mệnh vững, có Hóa Lộc thì đỡ), tr.25 (Thái Dương gặp Hóa Kỵ hay mang thị phi); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thai_duong
  - brightness_in: {star: thai_duong, levels: [H]}
  - tam_phuong_has_any: [hoa_ky]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thai_duong:H'], mao: [hoa_ky]}}
- {expect: true, at: dau, stars: {dau: ['thai_duong:H', hoa_ky]}}
- {expect: false, at: ti, stars: {ti: ['thai_duong:M', hoa_ky]}, note: Thái Dương miếu, không hãm}
- {expect: false, at: hoi, stars: {hoi: ['thai_duong:H']}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thái Dương hãm đã là ánh sáng yếu; thêm Hóa Kỵ là mây che. Sách cho thế này việc gì cũng dễ mờ mịt, trục trặc, và hay có chuyện ngoài dự tính làm hao của; lại thêm thị phi, vì Thái Dương vốn thích nói thẳng mà Hóa Kỵ làm lời nói bị hiểu sai. Điểm sách nhấn: nếu Mệnh vững (nhiều sao tốt, không bị xung phá) lại có Hóa Lộc thì đỡ hại nhiều.

**Biểu hiện:** Làm việc tốt mà kết quả hay bị người khác nhận phần, hoặc bị đổ lỗi khi có sai sót chung. Thông tin đến tay thường thiếu, chậm, dẫn tới quyết định lệch. Hợp đồng, giấy tờ, lời hứa miệng là chỗ hay sinh rắc rối; tiền có thể hao vì một khoản bất ngờ (bảo lãnh, cho mượn, sửa chữa lớn). Trong quan hệ, dễ bị cho là khó tính dù ý tốt.

**Cần lưu ý:** Nên ghi lại thỏa thuận bằng văn bản, kiểm tra thông tin hai nguồn trước khi làm, và giữ một khoản dự phòng. Cẩn trọng khi bảo lãnh, cho vay. Nói ít, nói rõ, để kết quả tự lên tiếng. Có Hóa Lộc, Lộc Tồn, Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì giảm nhiều; gặp thêm Thiên Hình, Kình Dương, Đà La thì thị phi rõ hơn.

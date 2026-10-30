---
key: to_hop.thien_dong_hoa_da.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.67 (Thiên Đồng thủ Mệnh ở đất hãm thêm Hỏa Tinh, Đà La xung phá; dù có Thái Âm, Thiên Lương tiếp ứng cũng chỉ nên an phận); phần còn lại theo thông lệ']
book_notes:
- 'tr.67: Thiên Đồng hãm thủ Mệnh gặp Hỏa Tinh, Đà La xung phá sách cho là rất hung.'
scope: menh
when:
  all:
  - palace_has: thien_dong
  - brightness_in: {star: thien_dong, levels: [H]}
  - palace_has_any: [hoa_tinh, da_la]
  - tam_phuong_has_all: [hoa_tinh, da_la]
tests:
- {expect: true, at: thin, stars: {thin: ['thien_dong:H', 'da_la:D'], tuat: [hoa_tinh]}}
- {expect: false, at: ti, stars: {ti: ['thien_dong:M', da_la], hoi: [hoa_tinh]}, note: Thiên Đồng miếu, không phải đất hãm}
- {expect: false, at: thin, stars: {thin: ['thien_dong:H', 'da_la:D']}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Thiên Đồng là sao phúc, sống nhờ sự bình thản. Ở đất hãm, phần phúc ấy đã mỏng; thêm Hỏa Tinh (nóng, bùng lên nhanh) và Đà La (kéo dài, dây dưa) thì sự an nhàn bị phá từ hai phía: việc dễ khởi đầu vội rồi vướng lâu. Sách xếp thế này vào loại rất xấu, và nói dù có Thái Âm, Thiên Lương hội về cũng chỉ nên giữ phận.

**Biểu hiện:** Bề ngoài hiền nhưng bên trong dễ bức bối, lúc nóng lúc nguội, tính khí đổi thay khó đoán. Hay nhận việc vì nể rồi bị cuốn vào chuyện rắc rối kéo dài. Kế hoạch lớn thường chậm, đổi hướng nhiều lần, công sức bỏ ra nhiều mà kết quả không tương xứng. Đời sống có những giai đoạn bất ổn, phải làm lại từ đầu.

**Cần lưu ý:** Hợp với lối đi chắc, làm việc vừa sức, tích lũy từng bước hơn là đánh cược một lần. Khi bực, nên tạm dừng trước khi nói hoặc quyết. Có Hóa Khoa, Lộc Tồn, Thiên Khôi, Thiên Việt hội về thì nhẹ đi; gặp thêm Kình Dương, Địa Không, Địa Kiếp thì càng nên thận trọng với việc tiền bạc, giấy tờ.

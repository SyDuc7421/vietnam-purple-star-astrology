---
key: to_hop.thien_co_khoc_hu.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.163 (phú nôm: Khốc Hư gặp Thiên Cơ phải lo phổi); phần còn lại theo thông lệ']
book_notes:
- 'tr.163: Khốc Hư gặp Thiên Cơ phú nôm nhắc phải lo bệnh lao.'
scope: tat_ach
when:
  all:
  - palace_has: thien_co
  - palace_has_any: [thien_khoc, thien_hu]
  - tam_phuong_has_all: [thien_khoc, thien_hu]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_co:M', thien_khoc, thien_hu]}}
- {expect: true, at: ty, stars: {ty: ['thien_co:M', thien_hu], thin: [thien_khoc]}, note: Thiên Khốc ở tam hợp}
- {expect: false, at: ngo, stars: {ngo: ['thien_co:M', thien_khoc]}, note: thiếu Thiên Hư}
---
**Tính chất:** Thiên Khốc, Thiên Hư chủ buồn, hao hụt; theo thông lệ gắn với phổi, hơi thở, giọng nói. Phú nôm nhắc Thiên Cơ gặp Khốc Hư thì nên lo phần phổi. Thiên Cơ vốn hay nghĩ, nên nỗi buồn lo dễ dồn thành mệt mỏi trong người.

**Biểu hiện:** Đường hô hấp là chỗ yếu: dễ ho dai, đau họng, cảm lạnh khi trái gió, hụt hơi khi mệt. Tâm trạng hay trĩu, lo âu, khó ngủ; có chuyện buồn là sức khỏe đi xuống theo. Thời nhỏ có thể ốm vặt nhiều. Gặp thêm Hóa Kỵ, Đà La thì những đợt mệt kéo dài hơn.

**Cần lưu ý:** Giữ ấm cổ, ngực khi trời lạnh, tránh khói thuốc, nơi nhiều bụi; tập thở và vận động ngoài trời đều đặn. Ho hay khó thở kéo dài nên đi khám sớm. Chăm tinh thần cũng là chăm sức khỏe: có người để chia sẻ, đừng ôm lo một mình. Có Thiên Giải, Giải Thần, Hóa Khoa hội về thì nhẹ đi.

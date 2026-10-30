---
key: to_hop.cu_mon_khoc_hu.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.91 (phú nôm: Tật Ách có Thiên Khốc, Cự Môn, Thiên Hư thì phong đàm); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [thien_khoc, thien_hu]
  - tam_phuong_has_all: [thien_khoc, thien_hu]
tests:
- {expect: true, at: ty, stars: {ty: ['cu_mon:V', thien_khoc], ngo: [thien_hu]}}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V', thien_khoc]}, note: thiếu Thiên Hư}
---
**Tính chất:** Thiên Khốc, Thiên Hư đều thuộc nhóm sao buồn, hao, liên quan đến phổi và hơi thở theo thông lệ. Cùng Cự Môn ở Tật Ách, phú nôm cho là bệnh phong đàm: đường hô hấp hay có đờm, dễ cảm lạnh, ho kéo dài. Cự Môn hãm thì dai dẳng hơn.

**Biểu hiện:** Mỗi lần trở trời là dễ ho, sổ mũi, viêm họng; ho có đờm lâu khỏi. Có người dị ứng thời tiết, bụi, lông thú. Giọng nói hay khàn khi nói nhiều. Lúc buồn phiền, lo âu thì sức đề kháng càng giảm, bệnh hô hấp dễ quay lại.

**Cần lưu ý:** Nên giữ ấm cổ, ngực khi trời chuyển lạnh; tránh khói thuốc, bụi; đeo khẩu trang nơi ô nhiễm. Tập thở, vận động nhẹ đều đặn giúp phổi khỏe hơn. Đi khám khi ho kéo dài vài tuần, khó thở hoặc sốt. Có Thiên Lương, Thiên Giải, Hóa Khoa hội về thì nhẹ; thêm Hóa Kỵ, Đà La thì nên khám định kỳ.

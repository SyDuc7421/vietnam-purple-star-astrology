---
key: to_hop.cu_mon_luc_sat.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Cự Môn ở Phụ Mẫu gặp Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp thì cha mẹ khó trọn vẹn); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Cự Môn hãm ở Phụ Mẫu sách cho là khắc; thêm sát tinh thì phụ mẫu bất chu toàn.'
scope: phu_mau
when:
  all:
  - palace_has: cu_mon
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ti, stars: {ti: ['cu_mon:H', hoa_tinh], hoi: [dia_kiep]}}
- {expect: false, at: ti, stars: {ti: ['cu_mon:H'], hoi: [dia_kiep, hoa_tinh]}, note: không có sát tinh trong cung}
---
**Tính chất:** Cự Môn ở Phụ Mẫu vốn chủ không hợp với cha mẹ. Có sát tinh tại cung và hội thêm sát tinh, sách cho cha mẹ khó trọn vẹn: gia đình có biến động, cha mẹ có thể sống xa nhau hoặc xa con, duyên với cha mẹ mỏng. Cự Môn hãm thì rõ hơn.

**Biểu hiện:** Tuổi nhỏ có thể sống với ông bà, họ hàng, hoặc gia đình hay chuyển chỗ ở. Cha mẹ bận rộn, ít thời gian, hoặc giữa cha mẹ có bất hòa khiến con cái chịu ảnh hưởng. Lớn lên tự lập sớm, ít nhờ được cha mẹ về tiền bạc, quan hệ. Sức khỏe cha mẹ cũng là điều cần quan tâm.

**Cần lưu ý:** Nên chủ động giữ liên lạc, thăm hỏi đều đặn dù ở xa; nhắc cha mẹ khám sức khỏe định kỳ. Những chuyện cũ trong gia đình nên nói ra nhẹ nhàng thay vì giữ ấm ức. Có Thiên Lương, Thái Âm, Hóa Khoa, Tả Phù, Hữu Bật hội về thì nhẹ nhiều; thêm Hóa Kỵ, Thiên Hình thì nên kiên nhẫn trong cách nói chuyện.

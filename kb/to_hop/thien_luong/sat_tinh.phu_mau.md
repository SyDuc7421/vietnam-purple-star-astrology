---
key: to_hop.thien_luong_sat_tinh.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thiên Lương hãm ở Phụ Mẫu bị Tứ Sát thì xa cha mẹ, sống với người nuôi dưỡng khác); phần còn lại theo thông lệ']
book_notes:
- 'tr.87: Thiên Lương hãm ở Phụ Mẫu bị Tứ Sát, sách nói vào viện mồ côi hoặc làm con nuôi mới tránh được hình khắc cha mẹ.'
scope: phu_mau
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [H]}
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ti, stars: {ti: ['thien_luong:H', da_la], hoi: [linh_tinh]}}
- {expect: false, at: ti, stars: {ti: ['thien_luong:H', da_la]}, note: chỉ một sát tinh}
- {expect: false, at: suu, stars: {suu: ['thien_luong:V', kinh_duong], mui: [linh_tinh]}, note: Thiên Lương không hãm}
---
**Tính chất:** Thiên Lương là chủ tinh của cung Phụ Mẫu, tượng cho sự che chở của cha mẹ. Hãm địa (Tỵ, Hợi, Dậu) mà gặp Tứ Sát (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh), sách cho là duyên với cha mẹ rất mỏng: sớm xa cha mẹ, có khi lớn lên dưới sự nuôi dưỡng của người khác (ông bà, họ hàng, cha mẹ nuôi).

**Biểu hiện:** Tuổi nhỏ ít được ở gần cha mẹ, do cha mẹ đi làm xa, gia đình chia tách hoặc hoàn cảnh khó khăn. Có thể gắn bó với người nuôi dạy mình hơn cha mẹ ruột. Quan hệ với cha mẹ khi lớn lên dễ có khoảng cách, ít chia sẻ, đôi khi bất đồng gay gắt. Sớm tự lập, tự quyết, ít trông vào sự giúp đỡ của gia đình. Với cấp trên, thầy cô cũng hay thiếu người nâng đỡ.

**Cần lưu ý:** Nên chủ động giữ liên lạc đều với cha mẹ và người đã nuôi dạy mình, nhìn nhận hoàn cảnh hơn là trách móc. Tự tìm người hướng dẫn trong học tập, công việc để bù chỗ thiếu. Có Tả Phù, Hữu Bật, Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì nhẹ đi nhiều; gặp thêm Địa Không, Địa Kiếp, Hóa Kỵ thì xa cách rõ hơn.

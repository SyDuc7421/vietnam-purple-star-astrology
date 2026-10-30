---
key: to_hop.vu_khuc_luc_sat.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Vũ Khúc ở Phụ Mẫu sớm khắc cha mẹ; cùng Tham Lang, Thất Sát, Thiên Tướng thêm Dương Đà, Linh Hỏa, Không Kiếp thì ly khắc nặng hơn); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Vũ Khúc ở Phụ Mẫu sách cho sớm khắc cha mẹ, thêm sát tinh thì ly khắc nặng hơn.'
scope: phu_mau
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [tham_lang, that_sat, thien_tuong]
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: dau, stars: {dau: ['vu_khuc:D', 'that_sat:H', kinh_duong]}}
- {expect: false, at: dau, stars: {dau: ['vu_khuc:D', 'that_sat:H']}, note: không có sát tinh đồng cung}
- {expect: false, at: ty, stars: {ty: ['vu_khuc:V', 'thien_phu:M', kinh_duong]}, note: cùng Thiên Phủ chứ không phải Tham Lang, Thất Sát, Thiên Tướng}
---
**Tính chất:** Sách cho Vũ Khúc ở Phụ Mẫu là duyên với cha mẹ mỏng từ sớm, sống xa cha mẹ thì đỡ. Khi Vũ Khúc đi cùng Tham Lang, Thất Sát hoặc Thiên Tướng mà có thêm sát tinh (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp) đồng cung, sách nói sự xa cách nặng hơn.

**Biểu hiện:** Có thể xa cha mẹ từ nhỏ: ở với ông bà, học nội trú, hoặc cha mẹ đi làm xa. Khi ở gần thì hai bên đều cứng, dễ tranh luận chuyện tiền bạc, chuyện chọn nghề. Kình Dương, Hỏa Tinh thì va chạm ra mặt; Đà La, Linh Tinh thì giận lâu, ít nói; Địa Không, Địa Kiếp thì cha mẹ hay gặp biến động kinh tế, ít hỗ trợ được. Sức khỏe cha mẹ cũng nên quan tâm sớm.

**Cần lưu ý:** Ra ở riêng, tự lập sớm lại giúp quan hệ dễ chịu hơn. Giữ liên lạc đều, tránh để chuyện tiền xen vào tình cảm. Có Thiên Khôi, Thiên Việt, Hóa Khoa hội về thì mối quan hệ nhẹ đi.

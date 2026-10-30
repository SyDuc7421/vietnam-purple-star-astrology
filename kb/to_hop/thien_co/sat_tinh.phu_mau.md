---
key: to_hop.thien_co_sat_tinh.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thiên Cơ miếu ở Phụ Mẫu tốt, hãm gặp Không Kiếp, Dương Đà thì làm con nuôi hoặc ở với mẹ); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Thiên Cơ hãm ở Phụ Mẫu gặp Không Kiếp, Kình Đà sách đoán làm con nuôi hoặc chỉ ở với mẹ.'
scope: phu_mau
when:
  all:
  - palace_has: thien_co
  - brightness_in: {star: thien_co, levels: [H]}
  - any:
    - palace_has_any: [dia_khong, dia_kiep, kinh_duong, da_la]
    - count_at_least: {stars: [dia_khong, dia_kiep, kinh_duong, da_la], min: 2, where: tam_phuong}
tests:
- {expect: true, at: suu, stars: {suu: ['thien_co:H', dia_kiep]}}
- {expect: true, at: mui, stars: {mui: ['thien_co:H'], suu: [dia_khong], mao: [dia_kiep]}, note: Không Kiếp chiếu về}
- {expect: false, at: ty, stars: {ty: ['thien_co:M', dia_kiep]}, note: Thiên Cơ miếu}
- {expect: false, at: suu, stars: {suu: ['thien_co:H'], mui: [dia_khong]}, note: chỉ một sát tinh xung chiếu}
---
**Tính chất:** Sách cho Thiên Cơ miếu ở Phụ Mẫu là tốt, nhưng Thiên Cơ hãm (Sửu, Mùi, Dần) mà gặp Địa Không, Địa Kiếp, Kình Dương, Đà La thì duyên với cha mẹ mỏng: có thể được người khác nuôi dưỡng, hoặc chỉ gần một bên, thường là mẹ.

**Biểu hiện:** Tuổi nhỏ gia đình hay xáo trộn: chuyển nhà, cha mẹ bận hoặc ở xa, có thời gian ở với ông bà, họ hàng. Lớn lên giữa mình với cha mẹ có khoảng cách, ít tâm sự, dễ khác nhau về cách sống, cách tiêu tiền. Ít nhận được hậu thuẫn vật chất từ gia đình nên phải tự lập sớm. Với cấp trên cũng hay thay đổi, lúc hợp lúc tan.

**Cần lưu ý:** Giữ liên lạc đều đặn, chủ động thăm hỏi giúp nối lại sự gần gũi. Chuyện giấy tờ nhà đất, tài sản trong gia đình nên rõ ràng từ sớm để tránh hiểu lầm. Có Thiên Lương, Thiên Đồng, Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì nhẹ đi; thêm Hóa Kỵ thì bất hòa nhiều hơn.

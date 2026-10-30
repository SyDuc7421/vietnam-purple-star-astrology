---
key: to_hop.thien_luong_sat_tinh.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thiên Lương ở Tài Bạch bị Kình Đà, Linh Hỏa, Không Kiếp thì chỉ đủ ăn); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_luong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: tuat, stars: {tuat: ['thien_luong:M', 'thien_co:B', dia_kiep], thin: [linh_tinh]}}
- {expect: false, at: tuat, stars: {tuat: ['thien_luong:M', 'thien_co:B', dia_kiep]}, note: chỉ một sát tinh}
- {expect: false, at: tuat, stars: {tuat: ['thien_luong:M', 'thien_co:B'], thin: [dia_khong], ngo: [dia_kiep]}, note: sát tinh không ở trong cung}
---
**Tính chất:** Thiên Lương ở Tài Bạch kiếm tiền bằng uy tín, chuyên môn, ít ham lợi nhanh. Sát tinh đóng tại cung và hội thêm sát tinh khác thì sách nói gọn: chỉ đủ ăn. Tiền vào không ít nhưng ra theo nhiều đường, khó dư để tích lũy; Thiên Lương miếu vượng thì còn giữ được mức ổn, hãm thì chật vật hơn.

**Biểu hiện:** Thu nhập phụ thuộc công sức bỏ ra từng ngày, ít khoản thụ động. Hay phải chi cho việc đột xuất: sửa chữa, giúp người thân, phí phát sinh. Thói che chở của Thiên Lương khiến dễ cho mượn, đứng ra gánh hộ, rồi khó đòi. Địa Không, Địa Kiếp thì tiền dễ mất vào đầu tư mơ hồ; Kình Dương, Hỏa Tinh thì hao vì quyết định nóng vội; Đà La, Linh Tinh thì tiền về chậm, công nợ dây dưa.

**Cần lưu ý:** Nên giữ một khoản dự phòng riêng, không đụng tới cho việc giúp người. Cẩn trọng khi bảo lãnh, cho vay; có giấy tờ rõ ràng kể cả với người quen. Tránh các kênh làm giàu nhanh. Có Lộc Tồn, Hóa Lộc, Thiên Đồng hội về thì bớt chật vật; ổn định thu nhập bằng một nghề chuyên môn vững là đường chắc nhất.

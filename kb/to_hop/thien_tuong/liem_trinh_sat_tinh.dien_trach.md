---
key: to_hop.thien_tuong_liem_trinh_sat_tinh.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Thiên Tướng ở Điền Trạch cùng Liêm Trinh, lại thấy Kình Đà, Hỏa Linh, Không Kiếp thì tổ nghiệp phiêu tán); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has_all: [thien_tuong, liem_trinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_tuong:V', liem_trinh, dia_khong], tuat: [kinh_duong]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_tuong:V', liem_trinh, dia_khong]}, note: chỉ một sát tinh}
- {expect: false, at: suu, stars: {suu: ['thien_tuong:D', dia_khong], ti: [kinh_duong]}, note: không có Liêm Trinh đồng cung}
---
**Tính chất:** Thiên Tướng ở Điền Trạch miếu vượng vốn tốt: nhà cửa ổn, có chỗ ở đàng hoàng. Đồng cung với Liêm Trinh (Tý, Ngọ) mà lại gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì sách cho là của cải ông bà để lại khó giữ, dễ phân tán. Liêm Trinh mang tính ràng buộc, giấy tờ; sát tinh làm sự ràng buộc ấy thành tranh chấp, hao hụt.

**Biểu hiện:** Nhà đất của gia đình dễ bị chia nhỏ, bán đi, hoặc vướng thủ tục kéo dài: sổ sách chưa rõ, đồng sở hữu nhiều người, quy hoạch, thừa kế chưa phân xong. Bản thân thường phải rời quê, tự tạo chỗ ở mới, đổi chỗ ở vài lần trước khi ổn định. Nhà ở hay phải sửa chữa đột xuất (điện, nước, kết cấu). Không Kiếp nhiều thì dễ mất tiền vì mua bán nhà đất qua trung gian không rõ ràng.

**Cần lưu ý:** Nên làm rõ giấy tờ nhà đất sớm, tìm hiểu kỹ pháp lý trước khi ký kết, đặt cọc. Với tài sản chung của gia đình, nên bàn bạc minh bạch, có văn bản. Kiểm tra định kỳ điện, nước, phòng cháy trong nhà. Có Lộc Tồn, Hóa Lộc, Thiên Phủ, Tả Phù, Hữu Bật hội về thì tự gây dựng được nhà cửa vững vàng.

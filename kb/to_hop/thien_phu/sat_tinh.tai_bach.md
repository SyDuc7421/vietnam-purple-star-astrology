---
key: to_hop.thien_phu_sat_tinh.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thiên Phủ ở Tài Bạch gặp Dương Đà, Hỏa Linh, Không Kiếp thì thành bại vô thường); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thien_phu
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: dau, stars: {dau: ['thien_phu:B', da_la]}}
- {expect: true, at: dau, stars: {dau: ['thien_phu:B', hoa_tinh], suu: [linh_tinh]}, note: Linh Tinh ở tam hợp}
- {expect: false, at: dau, stars: {dau: ['thien_phu:B'], suu: [hoa_tinh, linh_tinh]}, note: Hỏa Linh đều ở ngoài cung}
---
**Tính chất:** Thiên Phủ ở Tài Bạch là no ấm, giữ được của. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì tiền bạc thành bại thất thường: kho vẫn có nhưng cửa kho bị phá. Thiên Phủ miếu vượng thì còn gom lại được; đắc, bình thì dao động mạnh hơn.

**Biểu hiện:** Có giai đoạn kiếm khá rồi lại hụt vì chuyện ngoài ý: sửa chữa, tranh chấp nhỏ, đầu tư lỗ, người thân cần giúp. Kình Dương, Đà La thường là đòi nợ khó, tiền bị giữ lại; Hỏa Tinh, Linh Tinh là hao nhanh, đột ngột; Địa Không, Địa Kiếp là tiền đi vào chỗ không lấy lại được, dễ bị lừa hoặc kế hoạch đổ. Khó giữ một khoản lớn lâu dài.

**Cần lưu ý:** Luôn có khoản dự phòng riêng, không dồn vốn một chỗ; cẩn trọng khi cho vay, bảo lãnh, góp vốn với người chưa rõ. Có Lộc Tồn, Hóa Lộc, Hóa Khoa, Tả Phù, Hữu Bật hội về thì vững lại; thêm Hóa Kỵ, Đại Hao, Tiểu Hao thì hao rõ hơn.

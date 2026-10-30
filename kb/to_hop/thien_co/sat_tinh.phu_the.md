---
key: to_hop.thien_co_sat_tinh.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thiên Cơ ở Phu Thê bị Dương Đà, Hỏa Linh thì vợ chồng dễ xa nhau, lập gia đình muộn mới tốt); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: Thiên Cơ ở Phu Thê gặp Kình Đà, Hỏa Linh sách cho vợ chồng dễ bỏ nhau.'
scope: phu_the
when:
  all:
  - palace_has: thien_co
  - any:
    - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
    - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: mao, stars: {mao: ['thien_co:M', cu_mon, hoa_tinh]}}
- {expect: true, at: mao, stars: {mao: ['thien_co:M', cu_mon], hoi: [kinh_duong], dau: [linh_tinh]}, note: hai sát tinh chiếu về}
- {expect: false, at: mao, stars: {mao: ['thien_co:M', cu_mon], dau: [linh_tinh]}, note: chỉ một sát tinh xung chiếu}
---
**Tính chất:** Thiên Cơ ở Phu Thê cho người phối ngẫu lanh lợi, hai bên hay tính toán, bàn bạc. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì vợ chồng dễ xa cách, nên lập gia đình muộn: sát tinh biến sự nhanh nhạy thành nóng vội, cố chấp.

**Biểu hiện:** Dễ yêu nhanh, quyết nhanh rồi vỡ mộng cũng nhanh. Hai người đều có ý riêng, tranh luận dễ thành cãi, giận rồi mỗi người một ngả một thời gian. Hay có giai đoạn sống xa nhau vì công việc, chỗ ở. Những mối tình đến sớm thường không bền; khi đã chín chắn, nghề nghiệp ổn định rồi mới gắn bó thì êm hơn.

**Cần lưu ý:** Tìm hiểu đủ lâu trước khi gắn bó; khi bất đồng nên tạm dừng rồi nói lại, tránh lời nặng lúc nóng giận. Hai người nên thống nhất chuyện tiền bạc và phân việc nhà rõ ràng. Có Thiên Lương, Thái Âm, Hóa Khoa, Tả Phù, Hữu Bật hội về thì nhẹ đi; thêm Hóa Kỵ, Thiên Hình thì va chạm rõ hơn.

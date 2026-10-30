---
key: to_hop.thien_tuong_sat_tinh.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thiên Tướng ở Phu Thê gặp Kình Đà, Hỏa Linh, Không Kiếp thì hình khắc); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: Thiên Tướng ở Phu Thê gặp Kình Đà, Hỏa Linh, Không Kiếp sách đoán vợ chồng hình khắc.'
scope: phu_the
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc, kinh_duong], tuat: [linh_tinh]}}
- {expect: false, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc], tuat: [linh_tinh], ngo: [kinh_duong]}, note: sát tinh đều ở ngoài cung}
---
**Tính chất:** Thiên Tướng ở Phu Thê vốn được sách khen: người phối ngẫu tử tế, đứng đắn. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp vào cung và hội thêm thì sách cho là vợ chồng hay xung khắc: người tốt nhưng hai bên khó chịu nhau, duyên phải qua thử thách. Thiên Tướng miếu vượng thì thường chỉ là va chạm tính cách; hãm, hoặc có Vũ Khúc đồng cung thì bất hòa rõ hơn.

**Biểu hiện:** Người phối ngẫu có chính kiến, cứng, giỏi việc nhưng ít chiều. Hai bên hay tranh nhau phần đúng, chuyện nhỏ thành căng vì không ai lùi. Kình Đà nhiều thì giận dai, để bụng; Hỏa Linh nhiều thì cãi nhau bùng lên rồi nguội; Không Kiếp nhiều thì có giai đoạn xa cách vì công việc, ở hai nơi, hoặc lạnh nhạt dần. Chuyện tiền chung, nhà chung dễ là ngòi nổ.

**Cần lưu ý:** Hợp kết hôn khi đã chín chắn, tìm hiểu đủ lâu. Nên thỏa thuận rõ việc tiền bạc, phân vai trong nhà từ đầu; khi bất đồng thì để nguội rồi mới bàn. Có Tả Phù, Hữu Bật, Hóa Khoa, Thiên Hỷ hội về thì gắn bó lâu dài; thêm Hóa Kỵ thì lời nói càng cần mềm.

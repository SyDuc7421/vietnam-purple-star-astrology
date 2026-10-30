---
key: to_hop.vu_khuc_luc_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Vũ Khúc ở Phu Thê dễ trắc trở; cùng Thất Sát thêm Dương Đà, Hỏa Linh, Không Kiếp càng nặng), tr.166 (Vũ Khúc Thất Sát đồng hành ở cung Phối); phần còn lại theo thông lệ']
book_notes:
- 'tr.82, tr.166: Vũ Khúc cùng Thất Sát ở Phu Thê sách cho khắc hai ba lần vợ, thêm sát tinh càng nặng.'
scope: phu_the
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: mao, stars: {mao: ['vu_khuc:D', 'that_sat:H', linh_tinh]}}
- {expect: true, at: tuat, stars: {tuat: ['vu_khuc:M', da_la]}}
- {expect: false, at: mao, stars: {mao: ['vu_khuc:D', 'that_sat:H'], dau: [linh_tinh]}, note: Linh Tinh chỉ ở đối cung}
---
**Tính chất:** Vũ Khúc ở Phu Thê đã là duyên dễ trắc trở, sách khuyên lập gia đình muộn. Có sát tinh (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp) đồng cung thì cái cứng của Vũ Khúc bị khuếch đại. Sách cho nặng nhất khi Vũ Khúc đi cùng Thất Sát (Mão, Dậu): hôn nhân có thể phải qua hơn một lần mới yên.

**Biểu hiện:** Hai người đều có chính kiến, ít nhường, dễ tranh luận chuyện tiền bạc, quyền quyết định trong nhà. Kình Dương, Hỏa Tinh làm cãi vã bùng lên nhanh; Đà La, Linh Tinh làm giận lâu, chiến tranh lạnh; Địa Không, Địa Kiếp làm tình cảm có lúc hụt hẫng, khó nắm bắt. Bận việc làm ăn dễ khiến hai người xa nhau về thời gian.

**Cần lưu ý:** Thống nhất sớm cách quản lý tiền chung, chia rõ việc nhà. Khi căng thẳng nên tạm dừng rồi nói chuyện lại, tránh lời nói nặng. Có Thiên Phủ, Lộc Tồn, Tả Phù, Hữu Bật hội về thì gắn bó hơn.

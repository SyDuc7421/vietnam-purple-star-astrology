---
key: to_hop.tham_lang_hoa_linh.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Tham Lang ở Điền Trạch gặp Hỏa Tinh hoặc Linh Tinh: cực tốt nhưng phải cẩn thận cháy nhà; hãm thì hao tổ nghiệp, miếu vượng về sau mới hay); đồng cung hoặc xung chiếu; phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: tham_lang
  - any:
    - palace_has_any: [hoa_tinh, linh_tinh]
    - doi_cung_has_any: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: suu, stars: {suu: ['tham_lang:M', 'vu_khuc:M', 'hoa_tinh:B']}}
- {expect: false, at: suu, stars: {suu: ['tham_lang:M', 'vu_khuc:M'], ti: ['linh_tinh:D']}, note: Linh Tinh chỉ ở tam hợp}
---
**Tính chất:** Tham Lang ở Điền Trạch gặp Hỏa Tinh hoặc Linh Tinh, sách cho là nhà đất cực tốt nhưng phải cẩn thận lửa. Hỏa, Linh giúp Tham Lang phát nhanh nên tài sản nhà đất thường tăng theo đợt; đồng thời hai sao này thuộc hỏa nên nhắc chuyện lửa, điện trong nhà.

**Biểu hiện:** Có thể mua được nhà, đất vào lúc thuận thời, hoặc tài sản tăng giá nhanh; nhà cửa hay được sửa sang, mở rộng, làm mới. Thích nhà rộng, tiện nghi, chi nhiều cho thiết bị, bếp núc. Tham Lang hãm thì có được rồi dễ đổi chủ, khó giữ của cha mẹ để lại; miếu vượng thì giữ được lâu và về sau càng khá.

**Cần lưu ý:** Nên kiểm tra định kỳ đường điện, bếp ga, thiết bị sưởi; có bình chữa cháy và thói quen tắt thiết bị khi ra khỏi nhà. Giao dịch nhà đất lúc thị trường nóng nên xem kỹ giấy tờ, đừng mua theo cảm hứng. Gặp thêm Kình Dương, Đà La thì nên cẩn trọng hơn khi sửa chữa, thi công.

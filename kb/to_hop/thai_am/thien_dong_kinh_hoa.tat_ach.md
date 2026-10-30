---
key: to_hop.thai_am_thien_dong_kinh_hoa.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Đồng cùng Thái Âm gặp Kình Dương, Hỏa Tinh có bệnh về huyết khí); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has_all: [thai_am, thien_dong]
  - tam_phuong_has_any: [kinh_duong, hoa_tinh]
tests:
- {expect: true, at: ty, stars: {ty: ['thai_am:V', thien_dong, 'kinh_duong:H']}}
- {expect: true, at: ngo, stars: {ngo: ['thai_am:H', thien_dong], tuat: ['hoa_tinh:M']}}
- {expect: false, at: ty, stars: {ty: ['thai_am:V', thien_dong, 'da_la:H']}, note: Đà La không nằm trong lời sách}
---
**Tính chất:** Thái Âm và Thiên Đồng đồng cung ở Tý, Ngọ đều là sao Thủy, hiền, chủ phần âm huyết và sự điều hòa trong cơ thể. Kình Dương (kim, sắc) và Hỏa Tinh (lửa) chen vào làm khuấy động phần này: sách cho là bệnh thường ở huyết khí. Ở Tý (Thái Âm vượng) thì nhẹ, thường là rối loạn tạm thời; ở Ngọ (Thái Âm hãm) thì dễ kéo dài hơn.

**Biểu hiện:** Huyết áp, tuần hoàn, nhịp tim dễ dao động khi căng thẳng; hay nóng trong, chảy máu cam, nổi mẩn; tay chân lạnh hoặc tê khi mệt. Nữ giới có thể thấy chu kỳ không đều. Cảm xúc và cơ thể gắn chặt: buồn bực, giận dồn lâu thì người dễ mệt, ăn ngủ kém.

**Cần lưu ý:** Giữ nhịp sinh hoạt đều, ăn uống thanh, hạn chế rượu bia và đồ cay nóng; vận động nhẹ đều đặn. Nên kiểm tra sức khỏe định kỳ và đi khám khi thấy chóng mặt, hồi hộp hay chảy máu bất thường. Có Thiên Lương, Thiên Giải hội về thì nhẹ hơn; thêm Đà La, Linh Tinh thì bệnh hay dai.

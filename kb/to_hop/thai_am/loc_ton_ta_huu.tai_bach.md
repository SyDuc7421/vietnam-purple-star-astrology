---
key: to_hop.thai_am_loc_ton_ta_huu.tai_bach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Thái Âm ở Tài Bạch cùng Lộc Tồn, Tả Hữu chủ đại phú), tr.31 (Thái Âm gặp Lộc Tồn, Tả Hữu là người giàu sang); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: thai_am
  - palace_has_any: [loc_ton, ta_phu, huu_bat]
  - tam_phuong_has_all: [loc_ton, ta_phu, huu_bat]
tests:
- {expect: true, at: dau, stars: {dau: ['thai_am:M', ta_phu, 'loc_ton:B'], ti: [huu_bat]}}
- {expect: false, at: dau, stars: {dau: ['thai_am:M', ta_phu, 'loc_ton:B']}, note: thiếu Hữu Bật}
- {expect: false, at: dau, stars: {dau: ['thai_am:M', ta_phu], ti: [huu_bat]}, note: thiếu Lộc Tồn}
---
**Tính chất:** Thái Âm ở Tài Bạch là sao tích của, giữ tiền. Lộc Tồn là sao lộc bền, Tả Phù và Hữu Bật là sao người giúp. Sách nói Thái Âm cùng Lộc Tồn, Tả Hữu thì chủ giàu lớn: tiền đến đều, giữ được, lại có người cùng gây dựng. Thái Âm miếu vượng thì cách này rõ nhất; Sách cũng dặn Thái Âm hãm thì tiền khó tụ, nên khi đó sức giữ yếu và cách này giảm nhiều.

**Biểu hiện:** Thu nhập ổn định từ nghề chính, cộng thêm khoản tích góp lâu dài như tiết kiệm, tài sản cho thuê, cổ phần trong việc làm chung. Hay được người thân, bạn bè, cộng sự giới thiệu việc, chia phần; làm ăn hợp tác thì hiệu quả hơn làm một mình. Tính tiêu tiền cẩn thận, biết để dành, ít khi rơi vào cảnh túng thiếu.

**Cần lưu ý:** Nên tận dụng thế mạnh hợp tác nhưng có giấy tờ rõ ràng về phần góp, phần chia. Lộc Tồn dễ khiến người thành chặt chẽ quá mức; nên chi đúng chỗ cho sức khỏe và quan hệ. Kình Dương, Đà La luôn kề cung có Lộc Tồn nên cần canh giữ phần hao; có Hóa Lộc thì càng dồi dào.

---
key: to_hop.cu_mon_thai_duong.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Cự Môn cùng Thái Dương ở Phu Thê, không bị Tứ Sát xung phá thì vợ chồng bên nhau lâu); phần còn lại theo thông lệ']
scope: phu_the
when:
  all:
  - palace_has_all: [cu_mon, thai_duong]
  - not: {tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]}
tests:
- {expect: true, at: dan, stars: {dan: ['cu_mon:V', 'thai_duong:V']}}
- {expect: false, at: dan, stars: {dan: ['cu_mon:V', 'thai_duong:V'], than: [da_la]}, note: Đà La xung chiếu}
---
**Tính chất:** Cự Môn ở Phu Thê vốn chủ vợ chồng hay bất mãn, dễ xa cách. Có Thái Dương cùng cung (Dần, Thân) mà tam phương không có Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, sách cho là vợ chồng bên nhau lâu dài: ánh sáng Thái Dương làm cho những điều khó nói được nói ra. Ở Dần thì rõ hơn ở Thân.

**Biểu hiện:** Hai người hay tranh luận nhưng thẳng thắn, cãi xong thì hiểu nhau hơn chứ không để bụng lâu. Người phối ngẫu có cá tính, có tiếng nói ngoài xã hội, đôi khi bận rộn vì công việc. Quan hệ đi qua giai đoạn va chạm ban đầu rồi ổn định dần; càng về sau càng gắn bó.

**Cần lưu ý:** Nên giữ thói quen nói thẳng mà mềm, tránh chỉ trích trước mặt người khác. Dành thời gian riêng cho nhau khi cả hai đều bận. Có Hóa Lộc, Hóa Khoa, Thái Âm, Tả Phù, Hữu Bật hội về thì càng êm; nếu về sau gặp hạn có Hóa Kỵ thì nên kiên nhẫn lắng nghe hơn.

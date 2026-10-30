---
key: to_hop.cu_mon_luc_sat.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.34 (Cự Môn ở Quan Lộc dễ dính chuyện kiện tụng), tr.79 (Cự Môn hãm ở Quan Lộc công danh lận đận, thêm Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp càng xấu); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: cu_mon
  - brightness_in: {star: cu_mon, levels: [H]}
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: tuat, stars: {tuat: ['cu_mon:H', da_la], ngo: [dia_khong]}}
- {expect: false, at: ty, stars: {ty: ['cu_mon:V', kinh_duong], thin: [dia_khong]}, note: Cự Môn không hãm}
- {expect: false, at: tuat, stars: {tuat: ['cu_mon:H', da_la]}, note: chỉ một sát tinh}
---
**Tính chất:** Cự Môn hãm ở Quan Lộc vốn chủ công danh lận đận và dễ dính chuyện kiện tụng. Có sát tinh đóng tại cung, thêm sát tinh hội về, sách cho là càng xấu: trở ngại không chỉ ở việc chậm lên mà ở va chạm, tranh chấp, mất việc giữa chừng.

**Biểu hiện:** Dễ làm ở nơi môi trường nhiều đấu đá, bị đồng nghiệp nói xấu hoặc bị cuốn vào phe phái. Có lúc vướng khiếu nại, tranh chấp hợp đồng, kỷ luật vì lời nói hay vì giấy tờ không chặt. Hay đổi việc vì bất mãn, mỗi lần đổi lại bắt đầu từ dưới. Làm riêng thì dễ gặp đối tác không minh bạch.

**Cần lưu ý:** Nên chọn nơi làm việc có quy trình rõ, lưu lại email, văn bản giao việc. Tìm hiểu kỹ trước khi ký hợp đồng lao động hay hợp tác. Hạn chế tranh luận công khai với cấp trên. Có Hóa Lộc, Hóa Quyền, Hóa Khoa, Thiên Khôi, Thiên Việt, Lộc Tồn hội về thì gỡ được nhiều; thêm Hóa Kỵ, Thiên Hình thì càng nên giữ đúng luật lệ.

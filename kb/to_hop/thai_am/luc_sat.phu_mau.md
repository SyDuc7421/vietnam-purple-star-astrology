---
key: to_hop.thai_am_luc_sat.phu_mau
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thái Âm ở Phụ Mẫu miếu vượng thì tốt, bị Kình Đà, Linh Hỏa, Không Kiếp thì khắc cha mẹ); phần còn lại theo thông lệ. Điều kiện: ít nhất hai trong sáu sát tinh ở tam phương']
book_notes:
- 'tr.86: Thái Âm ở Phụ Mẫu bị Kình Đà, Linh Hỏa, Không Kiếp sách đoán khắc cha mẹ.'
- 'tr.86: Thái Âm ở hãm cung thì mẹ mất sớm hoặc ly khắc'
scope: phu_mau
when:
  all:
  - palace_has: thai_am
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: dau, stars: {dau: ['thai_am:M', 'dia_kiep:H'], suu: ['dia_khong:H']}}
- {expect: true, at: thin, stars: {thin: ['thai_am:H', 'da_la:D'], tuat: ['hoa_tinh:M']}}
- {expect: false, at: dau, stars: {dau: ['thai_am:M', 'dia_kiep:H']}, note: chỉ một sát tinh}
---
**Tính chất:** Thái Âm ở Phụ Mẫu là sao chỉ người mẹ và sự chăm sóc trong gia đình. Sách cho Thái Âm miếu vượng ở đây là tốt, nhưng bị các sát tinh (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp) xâm vào thì duyên với cha mẹ mỏng. Thái Âm sáng thì thường chỉ là xa cách, bất đồng; Thái Âm hãm thì dễ có giai đoạn thiếu vắng sự chăm lo của mẹ.

**Biểu hiện:** Có thể sống xa cha mẹ từ sớm vì học hành, công việc hay hoàn cảnh gia đình; hoặc ở gần mà ít chia sẻ. Kình Dương, Hỏa Tinh làm va chạm lời nói, dễ cãi nhau; Đà La, Linh Tinh làm hiểu lầm dai dẳng; Không Kiếp làm gia đình gặp khó về tiền khiến cha mẹ ít điều kiện lo cho con. Sức khỏe của mẹ là điều cần để tâm.

**Cần lưu ý:** Nên chủ động liên lạc, thăm hỏi đều đặn, tránh để bất đồng kéo dài; quan tâm khám sức khỏe định kỳ cho cha mẹ. Có Thái Dương sáng, Tả Phù, Hữu Bật, Hóa Khoa, Thiên Lương hội về thì nhẹ đi nhiều; càng nhiều sát tinh thì càng cần nhẫn nại.

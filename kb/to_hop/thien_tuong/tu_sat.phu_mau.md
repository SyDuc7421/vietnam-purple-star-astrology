---
key: to_hop.thien_tuong_tu_sat.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thiên Tướng ở Phụ Mẫu bị Kình Đà, Hỏa Linh thì xấu), tr.86 (Vũ Khúc cùng Thiên Tướng ở Phụ Mẫu thêm Kình Đà, Hỏa Linh, Không Kiếp thì xa cách cha mẹ nặng hơn); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Vũ Khúc, Thiên Tướng ở Phụ Mẫu thêm sát tinh sách cho tính ly khắc cha mẹ nặng hơn.'
scope: phu_mau
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: than, stars: {than: ['thien_tuong:M', vu_khuc, hoa_tinh], ty: [da_la]}}
- {expect: false, at: than, stars: {than: ['thien_tuong:M', vu_khuc, hoa_tinh], ty: [dia_khong]}, note: Địa Không không thuộc Kình Đà, Hỏa Linh}
---
**Tính chất:** Thiên Tướng ở Phụ Mẫu thường chỉ cha mẹ tử tế, có trách nhiệm. Kình Dương, Đà La, Hỏa Tinh, Linh Tinh vào cung và hội thêm thì sách cho là xấu: cha mẹ vẫn tốt nhưng duyên gần gũi mỏng, giữa hai thế hệ có khoảng cách. Đồng cung với Vũ Khúc (Dần, Thân) hoặc Liêm Trinh (Tý, Ngọ) thì sự xa cách rõ hơn; có thêm Địa Không, Địa Kiếp lại càng rõ.

**Biểu hiện:** Cha mẹ bận mưu sinh, đi xa, hoặc gia đình có giai đoạn biến động khiến con phải ở với ông bà, người thân, hay tự lập sớm. Cha mẹ nghiêm, kỳ vọng cao, cách thể hiện yêu thương cứng nhắc, con dễ thấy bị áp đặt. Kình Đà nhiều thì hay bất đồng kéo dài; Hỏa Linh nhiều thì va chạm nảy lửa rồi lắng. Với cấp trên, thầy cô cũng thường thấy khó gần, phải tự chứng minh.

**Cần lưu ý:** Nên chủ động giữ liên lạc đều đặn, nói chuyện bằng việc làm cụ thể hơn là tranh luận đúng sai. Để ý sức khỏe cha mẹ khi họ có tuổi. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt, Hóa Khoa hội về thì quan hệ mềm đi, về sau gần gũi hơn lúc nhỏ.

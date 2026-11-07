---
key: to_hop.thai_duong_hinh_ky.phu_mau
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.25 (Thái Dương bị Hình Kỵ), tr.86 (Thái Dương hãm ở Phụ Mẫu); phần còn lại theo thông lệ']
book_notes:
- 'tr.25: Thái Dương gặp Hình Kỵ sách đoán khắc phụ mẫu hoặc hư mắt.'
- 'tr.86: Thái Dương ở hãm cung thì cha mất sớm hoặc khắc ly'
scope: phu_mau
when:
  all:
  - palace_has: thai_duong
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', hoa_ky, thien_hinh]}}
- {expect: true, at: tuat, stars: {tuat: ['thai_duong:H', hoa_ky], thin: [thien_hinh]}, note: Thiên Hình xung chiếu}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H', hoa_ky]}, note: thiếu Thiên Hình}
- {expect: false, at: tuat, stars: {tuat: ['thai_duong:H'], thin: [hoa_ky, thien_hinh]}, note: Hình Kỵ đều ở ngoài cung}
---
**Tính chất:** Thái Dương ở Phụ Mẫu là sao chỉ người cha (và người bề trên là nam). Gặp cả Thiên Hình lẫn Hóa Kỵ, sách xếp vào thế "khắc phụ mẫu": ánh sáng của Thái Dương bị che (Hóa Kỵ) và bị cắt (Thiên Hình). Thái Dương hãm thì nặng hơn; miếu vượng thì nhẹ, thường chỉ là bất đồng.

**Biểu hiện:** Duyên với cha mỏng: cha hay đi xa, bận việc, sống riêng, hoặc gần nhau mà ít hiểu nhau. Hai cha con dễ va chạm vì cả hai đều cứng (Thiên Hình), lời nói ra dễ thành hiểu lầm, để bụng lâu (Hóa Kỵ). Có thể từng có giai đoạn xa cách hẳn, chia cắt vì hoàn cảnh (công việc, gia đình đổi chỗ ở). Ít được nhờ cha về tiền bạc, quan hệ; phải tự lập sớm. Với cấp trên là nam cũng hay có cảm giác không được ghi nhận. Thái Dương còn chủ mắt: cha hoặc chính mình nên để ý mắt (mỏi, giảm thị lực).

**Cần lưu ý:** Nói thẳng nhưng tránh tranh hơn thua với cha; chủ động liên lạc đều đặn giúp mối quan hệ bớt đứt gãy. Có Thái Âm, Tả Phù, Hữu Bật, Hóa Khoa hay Lộc Tồn hội về thì nhẹ đi nhiều; gặp thêm Kình Dương, Đà La thì va chạm rõ hơn. Khám mắt định kỳ khi thấy mỏi, mờ.

---
key: to_hop.thien_phu_sat_tinh.phu_mau
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.86 (Thiên Phủ ở Phụ Mẫu cha mẹ song toàn; bị Dương Đà, Linh Hỏa, Không Kiếp thì khắc cha mẹ); phần còn lại theo thông lệ']
book_notes:
- 'tr.86: Thiên Phủ ở Phụ Mẫu bị Dương Đà, Linh Hỏa, Không Kiếp sách đoán khắc cha mẹ.'
scope: phu_mau
when:
  all:
  - palace_has: thien_phu
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_phu:V', kinh_duong]}}
- {expect: true, at: mao, stars: {mao: ['thien_phu:V', dia_khong], hoi: [dia_kiep]}, note: Địa Kiếp ở tam hợp}
- {expect: false, at: mao, stars: {mao: ['thien_phu:V', hoa_tinh]}, note: thiếu Linh Tinh}
---
**Tính chất:** Sách cho Thiên Phủ ở Phụ Mẫu là cha mẹ song toàn, nhưng bị Kình Dương, Đà La, Linh Tinh, Hỏa Tinh, Địa Không, Địa Kiếp thì duyên với cha mẹ kém. Hiểu theo nghĩa nhẹ: nền tảng gia đình vẫn có, nhưng sự gần gũi với cha mẹ mỏng hoặc gia đình qua giai đoạn biến động.

**Biểu hiện:** Cha mẹ có thể vất vả về tiền bạc hoặc sức khỏe trong một thời gian, hay đi xa vì công việc. Tính cha mẹ cứng, nguyên tắc; hai bên dễ bất đồng về cách sống, tiền bạc, chọn nghề. Kình Dương, Đà La nghiêng về va chạm lời nói; Hỏa Tinh, Linh Tinh là những trận cãi nhanh mà gắt; Địa Không, Địa Kiếp là tài sản cha mẹ hao hụt, ít được thừa hưởng. Với cấp trên cũng hay giữ khoảng cách.

**Cần lưu ý:** Chủ động hỏi han, đỡ đần cha mẹ những lúc khó; khi bất đồng nên nói chuyện lúc bình tĩnh. Nhắc cha mẹ khám sức khỏe định kỳ. Có Tử Vi, Thái Âm, Thiên Lương, Hóa Khoa, Tả Phù, Hữu Bật hội về thì êm hơn; thêm Hóa Kỵ, Thiên Hình thì dễ xa cách hơn.

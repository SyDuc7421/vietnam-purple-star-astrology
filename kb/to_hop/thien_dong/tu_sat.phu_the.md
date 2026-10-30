---
key: to_hop.thien_dong_tu_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Thiên Đồng ở Phu Thê nên lập gia đình muộn; bị Tứ Sát xung phá thì khắc hoặc sinh ly); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: Thiên Đồng ở Phu Thê bị Tứ Sát xung phá sách đoán vợ chồng khắc hoặc sinh ly.'
scope: phu_the
when:
  all:
  - palace_has: thien_dong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: dau, stars: {dau: ['thien_dong:H', hoa_tinh], mao: [linh_tinh]}}
- {expect: true, at: dau, stars: {dau: ['thien_dong:H', da_la]}, note: Đà La đồng cung}
- {expect: false, at: dau, stars: {dau: ['thien_dong:H'], mao: [hoa_tinh, linh_tinh]}, note: Hỏa Linh đều ở đối cung}
---
**Tính chất:** Thiên Đồng ở Phu Thê cho người phối ngẫu hiền, nhưng sách nhắc nên lập gia đình muộn. Gặp Tứ Sát (Kình Dương, Đà La, Hỏa Tinh, Linh Tinh) xung phá thì sự êm ấm ấy bị khuấy: sách cho là dễ bất hòa hoặc phải xa nhau. Thiên Đồng hãm thì rõ hơn; miếu vượng thì thường chỉ là va chạm.

**Biểu hiện:** Hai người đều ngại đụng chạm nên chuyện nhỏ hay bị lờ đi, đến khi bùng (Hỏa Tinh, Linh Tinh) thì rất gắt, hoặc âm ỉ kéo dài (Đà La). Có thể có giai đoạn sống xa nhau vì công việc, học hành. Hôn nhân sớm, khi cả hai chưa vững về tính cách và kinh tế, thường gặp sóng gió hơn hôn nhân muộn.

**Cần lưu ý:** Nên tìm hiểu nhau đủ lâu trước khi tiến tới. Trong gia đình, nói rõ điều không vừa ý sớm, bình tĩnh, tránh nói lúc đang nóng. Dành thời gian riêng cho nhau dù bận. Có Thiên Lương, Thái Âm, Hóa Khoa, Thiên Hỷ hội về thì tình cảm dễ hàn gắn; có thêm Địa Không, Địa Kiếp thì cần kiên nhẫn hơn.

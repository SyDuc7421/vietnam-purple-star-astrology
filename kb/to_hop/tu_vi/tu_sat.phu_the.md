---
key: to_hop.tu_vi_tu_sat.phu_the
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.82 (Tử Vi ở Phu Thê cùng Dương Đà, Linh Hỏa); phần còn lại theo thông lệ']
book_notes:
- 'tr.82: Tử Vi ở Phu Thê cùng Dương Đà, Linh Hỏa sách đoán hình khắc.'
scope: phu_the
when:
  all:
  - palace_has: tu_vi
  - any:
    - any:
      - palace_has_any: [kinh_duong, da_la]
      - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', da_la]}}
- {expect: true, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', hoa_tinh], dau: [linh_tinh]}, note: Hỏa Linh}
- {expect: false, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H'], ty: [da_la]}, note: Đà La ở ngoài tam phương}
---
**Tính chất:** Tử Vi ở Phu Thê chỉ người phối ngẫu cương nghị, tự trọng. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách xếp vào thế hình khắc: hai cái tôi va nhau, cộng thêm tính gắt của sát tinh, nên vợ chồng nhiều va chạm, có lúc xa cách.

**Biểu hiện:** Người phối ngẫu giỏi, có vị thế nhưng gia trưởng hoặc nóng tính. Hai bên hay giành quyền quyết định trong nhà: tiền bạc, con cái, nơi ở, chuyện họ hàng. Kình Dương, Đà La thì giận lâu, chiến tranh lạnh, để bụng chuyện cũ; Hỏa Tinh, Linh Tinh thì cãi nhanh, lời nặng lúc nóng rồi nguội. Có giai đoạn sống xa nhau vì công việc. Kết hôn sớm thường nhiều thử thách hơn kết hôn muộn.

**Cần lưu ý:** Phân rõ ai lo việc gì, quyết việc gì; tránh nói lời nặng khi đang nóng, hẹn lúc bình tĩnh mới bàn. Dành thời gian riêng cho hai người. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt, Hóa Khoa hội về thì nhẹ đi nhiều; thêm Địa Không, Địa Kiếp hay Hóa Kỵ thì càng cần kiên nhẫn.

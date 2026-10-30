---
key: to_hop.thien_dong_sat_tinh.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Thiên Đồng ở Điền Trạch trước ít sau nhiều; gặp Dương Đà, Linh Hỏa, Không Kiếp thì khó có nhà cửa); phần còn lại theo thông lệ']
book_notes:
- 'tr.89: Thiên Đồng ở Điền Trạch gặp Dương Đà, Linh Hỏa, Không Kiếp sách đoán chẳng bao giờ có nhà cửa.'
scope: dien_trach
when:
  all:
  - palace_has: thien_dong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: mao, stars: {mao: ['thien_dong:D', kinh_duong]}}
- {expect: true, at: mao, stars: {mao: ['thien_dong:D', dia_khong], mui: [dia_kiep]}, note: Không Kiếp}
- {expect: false, at: mao, stars: {mao: ['thien_dong:D', linh_tinh]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Thiên Đồng ở Điền Trạch cho nhà đất đến chậm, trước ít sau nhiều. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh hay Địa Không, Địa Kiếp thì sách nói rất nặng về chuyện khó giữ nhà cửa: cái tích lũy chậm của Thiên Đồng bị sát tinh làm hao, làm đứt quãng.

**Biểu hiện:** Chỗ ở hay thay đổi: thuê nhà lâu, chuyển nhà nhiều lần, hoặc có nhà rồi lại phải bán, đổi vì hoàn cảnh. Mua bán nhà đất dễ gặp trục trặc giấy tờ, tranh chấp ranh giới, chậm bàn giao, sửa chữa phát sinh. Nhà cửa dễ hư hỏng vặt (điện, nước, thấm dột). Tài sản đứng tên chung với người khác dễ thành chuyện khó nói.

**Cần lưu ý:** Trước khi mua, thuê hay góp vốn nhà đất, nên tìm hiểu kỹ pháp lý, xem tận nơi, có người am hiểu cùng xem giấy tờ. Không nên dồn hết tiền vào một tài sản. Giữ nhà gọn, kiểm tra điện nước định kỳ. Có Thái Âm sáng, Lộc Tồn, Hóa Lộc hội về thì vẫn dần có chỗ ở ổn định.

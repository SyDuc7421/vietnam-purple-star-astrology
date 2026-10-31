---
key: to_hop.liem_trinh_that_sat_hoa_ky.thien_di
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.39 (Liêm Sát đồng vị; câu phú Liêm Sát Sửu Mùi), tr.159 (Liêm Sát thêm Hóa Kỵ và hao, sát tinh, ở Thiên Di cũng vậy); phần còn lại theo thông lệ']
book_notes:
- 'tr.39, tr.159: Liêm Sát đồng cung (Sửu, Mùi) thêm Hóa Kỵ và hao, sát tinh, ở Mệnh hay Thiên Di, sách đoán chết đường.'
scope: thien_di
when:
  all:
  - palace_has: [liem_trinh, that_sat]
  - tam_phuong_has_any: [hoa_ky]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep, dai_hao, tieu_hao], min: 1, where: tam_phuong}
tests:
- {expect: true, at: mui, stars: {mui: ['liem_trinh:D', that_sat], suu: [hoa_ky], hoi: [da_la]}}
- {expect: false, at: mui, stars: {mui: ['liem_trinh:D', that_sat], hoi: [da_la]}, note: thiếu Hóa Kỵ}
---
**Tính chất:** Thiên Di có Liêm Trinh, Thất Sát (Sửu, Mùi) thì sách cho là ra ngoài làm ăn ra tiền. Nhưng thêm Hóa Kỵ và hao tinh, sát tinh thì đây là một trong những thế sách kiêng nhất cho việc đi xa: đường đi nhiều trắc trở, ở nơi lạ dễ gặp rắc rối.

**Biểu hiện:** Hay phải di chuyển vì công việc, sống xa nhà, có giai đoạn lênh đênh không chỗ cố định. Ra ngoài dễ gặp người xấu, bị gây khó dễ, bị lừa hay mất đồ. Chuyến đi hay trục trặc: lỡ chuyến, hỏng xe, sai giấy tờ. Ở nơi đông người, tính nóng của Liêm Sát cộng với Hóa Kỵ dễ biến chuyện nhỏ thành xô xát.

**Cần lưu ý:** Lái xe cẩn thận, tránh đi đêm, đi khi mệt hay đã uống rượu; ưu tiên phương tiện an toàn. Chuẩn bị giấy tờ đầy đủ khi đi xa. Ở nơi lạ nên nhún nhường, tránh tranh cãi. Có Thiên Lương, Lộc Tồn, Thiên Giải, Giải Thần hội về thì nhẹ đi nhiều; càng nhiều sát tinh càng nên hạn chế những chuyến đi không cần thiết.

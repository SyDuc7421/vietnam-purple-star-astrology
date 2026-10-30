---
key: to_hop.that_sat_liem_trinh_hao.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thất Sát gặp Liêm Trinh và sao Hao ở Thiên Di), tr.159 (Liêm Sát đồng cung thêm Hóa Kỵ và Hao, ở Thiên Di cũng vậy); phần còn lại theo thông lệ']
book_notes:
- 'tr.38: Thất Sát gặp Liêm Trinh và sao Hao ở Thiên Di sách đoán chết đường.'
- 'tr.159: Liêm Sát đồng cung thêm Hóa Kỵ và Hao ở Thân Mệnh hay Thiên Di sách đoán chết đường.'
scope: thien_di
when:
  all:
  - palace_has_all: [that_sat, liem_trinh]
  - tam_phuong_has_any: [dai_hao, tieu_hao]
tests:
- {expect: true, at: suu, stars: {suu: ['that_sat:D', 'liem_trinh:D'], ti: [dai_hao]}}
- {expect: true, at: mui, stars: {mui: ['that_sat:D', 'liem_trinh:D'], mao: [tieu_hao]}}
- {expect: false, at: suu, stars: {suu: ['that_sat:D', 'liem_trinh:D'], mao: [dai_hao]}, note: Đại Hao không ở tam phương}
---
**Tính chất:** Liêm Trinh cùng Thất Sát ở Thiên Di (Sửu, Mùi) vốn là thế ra ngoài làm ra tiền nhưng đường đi nhiều sóng gió. Đại Hao, Tiểu Hao (không đóng ở Sửu, Mùi nên chỉ hội về từ tam hợp) là sao hao tán, mất mát. Sách xếp tổ hợp này vào thế đi xa hay gặp rủi ro trên đường; thêm Hóa Kỵ thì sách nói nặng hơn.

**Biểu hiện:** Đi lại nhiều, công việc gắn với di chuyển, công tác xa, nhưng dọc đường hay hao: mất đồ, tốn kém ngoài dự tính, xe cộ hỏng hóc, trễ chuyến, va quẹt. Tiền làm ra ở ngoài dễ tiêu ngay ở ngoài, ít mang về được. Gặp người lạ dễ bị lôi vào chuyện không rõ ràng, cờ bạc, vay mượn. Ở xa thường ít chỗ dựa.

**Cần lưu ý:** Nên chuẩn bị kỹ trước chuyến đi: xe cộ, giấy tờ, chỗ ở, khoản dự phòng. Lái xe cẩn trọng, không đi đêm khi mệt, tránh nơi phức tạp. Cẩn thận khi cho vay hay góp tiền với người mới quen ở xa. Có Lộc Tồn, Hóa Lộc, Thiên Phủ, Tả Phù, Hữu Bật hội về thì ra ngoài giữ được tiền và có người giúp.

---
key: to_hop.liem_trinh_van_xuong.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh gặp Văn Xương thì lịch thiệp), tr.44 (Xương Khúc cùng Liêm Trinh ở Tỵ Hợi thì xấu, nên tách riêng); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: liem_trinh
  - tam_phuong_has_any: [van_xuong]
  - not:
      branch_in: [ti, hoi]
tests:
- {expect: true, at: ngo, stars: {ngo: ['liem_trinh:V', thien_tuong], tuat: [van_xuong]}}
- {expect: false, at: ngo, stars: {ngo: ['liem_trinh:V', thien_tuong], hoi: [van_xuong]}, note: Văn Xương ở ngoài tam phương}
- {expect: false, at: ti, stars: {ti: ['liem_trinh:H', tham_lang, van_xuong]}, note: Tỵ Hợi thuộc tổ hợp Xương Khúc}
---
**Tính chất:** Liêm Trinh vốn cứng, thẳng, có phần gai góc. Văn Xương là sao văn chương, lễ nghi, giấy tờ. Sách cho Liêm Trinh gặp Văn Xương là người lịch thiệp, khéo giao tiếp: cái uy của Liêm Trinh được Văn Xương mài cho mềm và có lề lối. Theo thông lệ, khi Liêm Trinh hãm thì mức này giảm.

**Biểu hiện:** Nói năng có chừng mực, biết lúc nào cứng lúc nào mềm, giữ được thể diện cho người khác. Viết lách, soạn văn bản, trình bày giỏi; hợp với việc đối ngoại, pháp chế, hành chính, giảng dạy, quản lý cần cả nguyên tắc lẫn sự khéo léo. Có phong thái chỉn chu, ăn mặc gọn gàng, được người ngoài đánh giá là đáng tin. Vẫn giữ nguyên tắc riêng nhưng biết trình bày để người khác dễ chấp nhận.

**Cần lưu ý:** Khéo léo dễ thành khách sáo nếu lạm dụng; nên giữ sự thẳng thắn vốn có. Liêm Trinh ở Tỵ, Hợi mà gặp đủ Văn Xương, Văn Khúc thì sách lại xem là xấu (xem tổ hợp Xương Khúc). Gặp thêm Hóa Kỵ thì cẩn thận sai sót giấy tờ; có Hóa Khoa thì danh tiếng học vấn càng rõ.

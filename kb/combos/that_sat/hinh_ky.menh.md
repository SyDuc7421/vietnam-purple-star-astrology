---
key: combo.that_sat_hinh_ky.menh
version: 6
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38–39 (Thất Sát hội Thiên Hình, Hóa Kỵ; Thân Mệnh gặp Hình Kỵ dễ tai thương), tr.163 (Thất Sát gặp Hình Kỵ, Kình Đà thì mặt hoặc ngực có thương tích), tr.165 (Hình Kỵ gặp Thất Sát lúc trẻ nhiều nguy); phần còn lại theo thông lệ']
book_notes:
- 'tr.165: Hóa Kỵ, Thiên Hình gặp Thất Sát sách ví như Nhan Hồi, đoán yểu chiết lúc trẻ.'
- 'tr.163: thêm Đà La, Kình Dương sách đoán chẳng mặt thì ngực có thương tích.'
scope: menh
when:
  all:
  - palace_has: that_sat
  - palace_has_any: [hoa_ky, thien_hinh]
  - trine_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['that_sat:M', hoa_ky], thin: [thien_hinh]}}
- {expect: true, at: ty, stars: {ty: ['that_sat:M', thien_hinh], than: [hoa_ky]}}
- {expect: false, at: tuat, stars: {tuat: ['that_sat:M', hoa_ky]}, note: thiếu Thiên Hình}
- {expect: false, at: tuat, stars: {tuat: ['that_sat:M'], thin: [hoa_ky, thien_hinh]}, note: Hình Kỵ đều ở ngoài cung}
---
**Tính chất:** Thất Sát là sao tướng, tính cứng và thẳng. Thiên Hình thêm phần sắc bén, dao kéo; Hóa Kỵ thêm phần vướng mắc, ấm ức. Ba sao gặp nhau ở Mệnh thì cái cứng của Thất Sát không có chỗ mềm lại, sách xếp vào thế nhiều trắc trở lúc trẻ. Thất Sát sáng ở hầu hết các cung nên thường đủ sức gánh, chủ yếu là va vấp; ở Tỵ, Hợi sao yếu hơn nhưng có Tử Vi ngồi cùng kìm bớt.

**Biểu hiện:** Tuổi trẻ hay gặp chuyện bất ngờ: va chạm, thương tích nhỏ; dễ làm việc liều vì không chịu lùi. Tính tự ái cao, bị nói oan thì để bụng lâu, dễ đối đầu với người có quyền. Đường đi lên thường không thẳng: được một bước lại vướng giấy tờ, lời ra tiếng vào, phải làm lại.

**Cần lưu ý:** Có thể tập dừng lại trước khi phản ứng, tránh việc nguy hiểm, thể thao mạo hiểm khi chưa chuẩn bị đủ. Giấy tờ, cam kết nên đọc kỹ. Gặp thêm Kình Dương, Đà La thì sách nhắc riêng vùng mặt, ngực dễ có thương tích, càng nên giữ an toàn khi đi lại, lao động. Có Tử Vi, Lộc Tồn, Hóa Khoa hội về thì nhẹ đi nhiều.

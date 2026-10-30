---
key: to_hop.that_sat_hinh_ky.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thất Sát hội Thiên Hình, Hóa Kỵ ở Thiên Di); phần còn lại theo thông lệ']
book_notes:
- 'tr.38: Thất Sát hội Thiên Hình, Hóa Kỵ ở Thiên Di sách đoán tai ương tàn tật, hoặc một thân cô độc, thọ không bền.'
scope: thien_di
when:
  all:
  - palace_has: that_sat
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: ty, stars: {ty: ['that_sat:M', hoa_ky], than: [thien_hinh]}}
- {expect: false, at: ty, stars: {ty: ['that_sat:M'], than: [thien_hinh], thin: [hoa_ky]}, note: Hình Kỵ đều ở ngoài cung}
---
**Tính chất:** Thất Sát ở Thiên Di vốn là người sống bên ngoài nhiều hơn ở nhà, ra đường dám xông pha. Thêm Thiên Hình (va chạm, kỷ luật, pháp lý) và Hóa Kỵ (vướng mắc, thị phi) thì đường ra ngoài nhiều rủi ro và ít người đỡ, sách xếp vào thế dễ gặp tai ương khi đi xa, hoặc một mình nơi xứ lạ.

**Biểu hiện:** Đi xa hay gặp trục trặc: lỡ chuyến, mất giấy tờ, va chạm giao thông, tranh cãi với người lạ. Ra ngoài làm ăn dễ bị hiểu lầm, vướng quy định, phạt hành chính. Ở nơi xa thường thiếu người thân cận, chuyện gì cũng phải tự lo, cảm giác lẻ loi. Thất Sát hãm thì rõ hơn; miếu vượng thì vẫn lập nghiệp được ở xa nhưng phải trả giá bằng vất vả.

**Cần lưu ý:** Nên tính trước lộ trình, giữ giấy tờ cẩn thận, tìm hiểu luật lệ nơi mình đến. Tránh tranh cãi ngoài đường, lái xe cẩn trọng. Đi xa nên có người liên lạc thường xuyên. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì ra ngoài có người giúp, bớt lẻ loi.

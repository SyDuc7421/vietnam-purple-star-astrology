---
key: to_hop.tham_lang_ta_huu.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.69 (Tham Lang ở tứ mộ gặp Tả Hữu thành phú ông, thêm Khoa Quyền Lộc thì tài văn võ), tr.159 (Tham Lang cùng Tử Vi gặp Tả Phù, Hữu Bật thì bớt tính đào hoa); phần còn lại theo thông lệ']
book_notes:
- 'tr.159: Tham Lang cùng Tử Vi ở Thân Mệnh sách gọi "đào hoa phạm chủ", nam nữ tà dâm, tính gian trá; gặp Tả Hữu thì giảm.'
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
  - any:
    - branch_in: [thin, tuat, suu, mui]
    - palace_has: tu_vi
tests:
- {expect: true, at: thin, stars: {thin: ['tham_lang:V', ta_phu], tuat: [huu_bat]}}
- {expect: true, at: mao, stars: {mao: ['tham_lang:H', 'tu_vi:B', ta_phu], hoi: [huu_bat]}, note: Tử Vi, Tham Lang ở Mão}
- {expect: false, at: ti, stars: {ti: ['tham_lang:H', 'liem_trinh:H', ta_phu], dau: [huu_bat]}, note: không ở tứ mộ, không cùng Tử Vi}
---
**Tính chất:** Tả Phù, Hữu Bật là sao trợ lực, đem người giúp. Tham Lang thủ Mệnh ở tứ mộ (Thìn, Tuất, Sửu, Mùi) hội đủ Tả Hữu, sách cho là thành người giàu có; thêm Hóa Khoa, Hóa Quyền, Hóa Lộc thì có tài cả văn lẫn võ. Ở Mão, Dậu cùng Tử Vi, Tả Hữu lại giữ Tham Lang trong khuôn phép, bớt phần đào hoa, buông thả. Theo thông lệ, khi Tham Lang hãm thì mức này giảm, nên xem thêm các sao hội về.

**Biểu hiện:** Có nhóm người cùng làm, có cộng sự, người dưới đắc lực; làm ăn biết dựa vào quan hệ để mở rộng. Ham muốn được dẫn vào việc lớn: lập công ty, quản lý đội ngũ, kinh doanh nhiều mảng. Với Tử Vi ở Mão, Dậu thì có người nhắc nhở, giữ mình tốt hơn trong chuyện tình cảm và tiền bạc.

**Cần lưu ý:** Thành công nhờ người nên giữ chữ tín, chia lợi công bằng với cộng sự. Đừng để đông người vây quanh mà sa vào ăn chơi, giao tế quá đà. Thêm Kình Dương, Đà La, Địa Không, Địa Kiếp thì người giúp cũng ít bền; có Lộc Tồn, Hóa Lộc thì của cải vững hơn.

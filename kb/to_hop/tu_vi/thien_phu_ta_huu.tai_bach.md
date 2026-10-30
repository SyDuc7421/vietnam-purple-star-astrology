---
key: to_hop.tu_vi_thien_phu_ta_huu.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.20 (Tử Vi ở Tài Bạch, Điền Trạch cùng Thiên Phủ, Thiên Tướng thêm Lộc và Tả Hữu), tr.80 (cùng Thiên Phủ no đủ, thêm Tả Hữu phú quý), tr.158 (Tử Phủ Vũ ở Tài Bạch gặp Khoa Quyền là số giàu); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: [tu_vi, thien_phu]
  - tam_phuong_has_any: [ta_phu, huu_bat]
tests:
- {expect: true, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B', ta_phu]}}
- {expect: true, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B'], ty: [huu_bat]}, note: Hữu Bật ở tam hợp}
- {expect: false, at: than, stars: {than: ['tu_vi:M', 'thien_phu:B'], ngo: [ta_phu]}, note: Tả Phù ở ngoài tam phương}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', ta_phu], tuat: ['thien_phu:V', huu_bat]}, note: Thiên Phủ không đồng cung}
---
**Tính chất:** Tử Vi cùng Thiên Phủ ở Tài Bạch (Dần, Thân), Thiên Tướng luôn ở tam hợp, lại có Tả Phù hoặc Hữu Bật hội về (ở Dần, Thân hai sao này không cùng về một tam phương): sách cho là no đủ suốt đời, thêm Lộc thì có thể làm người coi giữ tiền của lớn. Hai sao chủ tiền tài có người phò, của vừa làm ra vừa giữ được.

**Biểu hiện:** Thu nhập vững, nhiều nguồn, ít khi túng. Giỏi quản lý tài sản, lập kế hoạch tài chính dài hạn. Hợp nghề tài chính, ngân hàng, kế toán, quản lý quỹ, quản trị tài sản cho tổ chức. Có người đáng tin giúp coi sổ sách, giữ của; làm ăn chung thường được đối tác góp sức.

**Cần lưu ý:** Có Lộc Tồn, Hóa Lộc hoặc Hóa Khoa, Hóa Quyền hội về thì sách cho là giàu rõ. Gặp Địa Không, Địa Kiếp hoặc bị Tuần, Triệt thì kho bị hở, nên giữ dự phòng và không để dồn hết vào một chỗ. Của nhiều dễ bị nhờ vả, nên cân nhắc trước khi đứng ra bảo lãnh.

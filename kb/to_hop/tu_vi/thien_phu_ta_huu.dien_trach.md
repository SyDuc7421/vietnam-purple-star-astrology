---
key: to_hop.tu_vi_thien_phu_ta_huu.dien_trach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.20 (Tử Vi ở Điền Trạch cùng Thiên Phủ, Thiên Tướng thêm Lộc và Tả Hữu), tr.89 (Thiên Phủ ở Điền Trạch cùng Tử Vi càng hay); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: [tu_vi, thien_phu]
  - tam_phuong_has_any: [ta_phu, huu_bat]
tests:
- {expect: true, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M', huu_bat]}}
- {expect: true, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M'], ngo: [ta_phu]}, note: Tả Phù ở tam hợp}
- {expect: false, at: dan, stars: {dan: ['tu_vi:M', 'thien_phu:M'], ty: [ta_phu]}, note: Tả Phù ở ngoài tam phương}
---
**Tính chất:** Tử Vi cùng Thiên Phủ ở Điền Trạch (Dần, Thân), có Tả Phù hoặc Hữu Bật hội về hộ vệ (ở Dần, Thân hai sao này không cùng về một tam phương): sách xếp vào thế giàu có về nhà đất, sản nghiệp. Thiên Phủ là kho, Tử Vi là chủ, Tả Phù, Hữu Bật là người giữ cửa, nên tài sản cố định vừa gây dựng được vừa giữ được lâu.

**Biểu hiện:** Có nhà cửa ổn định, chỗ ở rộng rãi, nề nếp; dễ sở hữu nhiều hơn một bất động sản theo thời gian. Giữ được của gia đình để lại, có khi còn mở rộng thêm. Việc mua bán, xây sửa nhà thường có người giúp: họ hàng góp sức, người quen giới thiệu chỗ tốt. Gia đình sống có quy củ, nhà là nơi tụ họp của họ hàng.

**Cần lưu ý:** Có Lộc Tồn, Hóa Lộc hội về thì sản nghiệp càng lớn. Gặp Địa Không, Địa Kiếp, Kình Dương, Đà La thì có giai đoạn phải bán bớt, nên xem kỹ giấy tờ pháp lý trước khi giao dịch. Nhà lớn tốn công giữ, nên tính chi phí duy trì khi mở rộng.

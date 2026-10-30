---
key: to_hop.tham_lang_hoa_linh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Tham Lang nhập miếu ở Quan Lộc gặp Hỏa Linh: nắm quyền lớn trong ngành võ), tr.52 (Hỏa Tinh đi với Tham Lang ở vượng địa: đại phát cuối trung niên); chỉ cần một trong hai sao, đồng cung hoặc xung chiếu; phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: tham_lang
  - brightness_in: {star: tham_lang, levels: [M, V]}
  - any:
    - palace_has_any: [hoa_tinh, linh_tinh]
    - doi_cung_has_any: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: tuat, stars: {tuat: ['tham_lang:V', 'linh_tinh:H']}}
- {expect: true, at: suu, stars: {suu: ['tham_lang:M', 'vu_khuc:M'], mui: ['hoa_tinh:H']}, note: Hỏa Tinh xung chiếu}
- {expect: false, at: dau, stars: {dau: ['tham_lang:H', 'tu_vi:B', 'hoa_tinh:B']}, note: Tham Lang hãm}
---
**Tính chất:** Tham Lang miếu vượng ở Quan Lộc gặp Hỏa Tinh hoặc Linh Tinh, sách cho là nắm quyền lớn trong ngành võ. Hỏa, Linh là sao nóng, mạnh; đi với Tham Lang đắc địa thì cái mạnh ấy thành năng lực hành động, chỉ huy, xử lý tình huống gấp.

**Biểu hiện:** Hợp công việc có kỷ luật, cạnh tranh, áp lực cao: quân đội, công an, bảo vệ, thể thao, kỹ thuật, cơ khí, điều hành sản xuất, bán hàng theo chỉ tiêu. Thăng tiến theo thành tích, có lúc lên rất nhanh nhờ làm được một việc lớn. Phong cách làm việc quyết liệt, nói ít làm nhiều, đôi khi gắt với người dưới.

**Cần lưu ý:** Lên nhanh thì dễ bị ganh và dễ va chạm với cấp trên; nên giữ lời nói mềm, làm việc minh bạch. Kình Dương, Đà La, Địa Không, Địa Kiếp hội thêm thì sự nghiệp nhiều biến động; có Hóa Quyền, Hóa Khoa thì vị trí vững hơn. Làm nghề có máy móc, va chạm thì nên giữ kỹ quy trình an toàn.

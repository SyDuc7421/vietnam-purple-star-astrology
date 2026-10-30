---
key: to_hop.tu_vi_that_sat_hoa_quyen.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.20 (Tử Vi khuất phục Thất Sát làm uy quyền là cách võ), tr.22 (Tử Vi, Thất Sát, Hóa Quyền); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: [tu_vi, that_sat]
  - tam_phuong_has_any: [hoa_quyen]
tests:
- {expect: true, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V', hoa_quyen]}}
- {expect: true, at: hoi, stars: {hoi: ['tu_vi:V', 'that_sat:V'], mao: [hoa_quyen]}, note: Hóa Quyền ở tam hợp}
- {expect: false, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V']}, note: thiếu Hóa Quyền}
---
**Tính chất:** Tử Vi cùng Thất Sát (Tỵ, Hợi): sao chủ chế được sao tướng, sách gọi là đem Thất Sát làm uy quyền, thuộc cách võ. Thêm Hóa Quyền thì sách cho là cái hung của Thất Sát lại hóa thành điềm lành, công danh hiển đạt.

**Biểu hiện:** Quyết đoán, có uy, chịu được áp lực, dám ra những quyết định khó. Hợp vai trò chỉ huy, điều hành trong môi trường kỷ luật, cạnh tranh: lực lượng vũ trang, kỹ thuật, sản xuất, xây dựng, khởi nghiệp. Giai đoạn đầu thường vất vả, phải tự mở đường, càng về sau càng có thực quyền và người theo. Nói ít làm nhiều, người dưới nể vì thấy làm được việc.

**Cần lưu ý:** Uy lớn dễ thành áp đặt, nên nghe người dưới trước khi chốt. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì quyền vững và được lòng người. Gặp Thiên Không thì sách cho chỉ có hư danh; gặp Kình Dương, Đà La, Địa Không, Địa Kiếp thì quyền khó bền, nên giữ chừng mực khi tranh vị trí.

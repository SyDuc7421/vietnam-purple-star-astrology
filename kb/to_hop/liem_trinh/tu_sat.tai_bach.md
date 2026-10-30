---
key: to_hop.liem_trinh_tu_sat.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Liêm Trinh ở Tài Bạch thấy Dương Đà, Hỏa Linh dễ gặp tiền tài bất ngờ); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: liem_trinh
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: than, stars: {than: ['liem_trinh:V', hoa_tinh], ty: [linh_tinh]}}
- {expect: true, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang], mui: [kinh_duong], ti: [da_la]}, note: Lộc Tồn ở Ngọ}
- {expect: false, at: than, stars: {than: ['liem_trinh:V', hoa_tinh]}, note: chỉ một sát tinh}
---
**Tính chất:** Sát tinh ở Tài Bạch thường bị xem là hao, nhưng với Liêm Trinh thì sách nói khác: gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh dễ có tiền tài bất ngờ. Liêm Trinh cứng gặp sát tinh mạnh thành thế "lấy độc trị độc": dám nhận việc khó, việc gấp mà người khác ngại, nên tiền đến theo kiểu đột xuất.

**Biểu hiện:** Thu nhập không đều, có những khoản lớn đến bất chợt: một hợp đồng gấp, một vụ làm ăn lúc thị trường biến động, tiền thưởng, tiền đền bù. Hợp việc rủi ro cao, cạnh tranh gắt, hoặc nghề dùng sức, dùng kỹ thuật (cơ khí, xây dựng, an ninh, thu hồi nợ). Hỏa Linh thì đến nhanh đi nhanh; Kình Đà thì phải giành giật, kéo co mới có.

**Cần lưu ý:** Tiền đến bất ngờ thì nên trích ngay một phần để dành, đừng tiêu theo đà. Không lấy khoản may một lần làm mức chi tiêu thường xuyên. Tránh vay mượn để chạy theo cơ hội nóng. Có Lộc Tồn, Hóa Lộc hội về thì giữ được; thêm Địa Không, Địa Kiếp hay Đại Hao, Tiểu Hao thì tiền đến bao nhiêu đi bấy nhiêu.

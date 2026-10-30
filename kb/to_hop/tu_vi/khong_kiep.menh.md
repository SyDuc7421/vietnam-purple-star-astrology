---
key: to_hop.tu_vi_khong_kiep.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.22 (Tử Vi Mão Dậu gặp Kiếp Không), tr.65 (Tử Vi thủ Mệnh gặp nhị sát Kiếp Không), tr.150 (Tử Vi Mão Dậu gặp Kiếp Không phần nhiều là người tu); phần còn lại theo thông lệ']
book_notes:
- 'tr.65: Tử Vi thủ Mệnh gặp Kiếp Không (nhị sát) sách đoán không thọ.'
- 'tr.22, tr.150: Tử Vi Mão Dậu gặp Kiếp Không (thêm Tứ Sát) sách cho mười người chín người đi tu.'
scope: menh
when:
  all:
  - palace_has: tu_vi
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V', dia_khong], hoi: [dia_kiep]}}
- {expect: false, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V', dia_khong]}, note: thiếu Địa Kiếp}
- {expect: false, at: ti, stars: {ti: ['tu_vi:M', 'that_sat:V'], hoi: [dia_khong, dia_kiep]}, note: Không Kiếp đều ở ngoài cung}
---
**Tính chất:** Địa Không, Địa Kiếp là hai sao làm hụt, làm trống. Tử Vi là sao gom quyền, giữ của; gặp Không Kiếp thì cái nắm trong tay dễ vuột: dựng được việc lớn mà nền không chắc, thành rồi lại hụt. Sách nhấn mạnh nhất khi Tử Vi ở Mão, Dậu (bình, cùng Tham Lang): phần nhiều hướng về tu hành.

**Biểu hiện:** Ý tưởng lớn, thích những dự định khác người, nhưng hay hụt vốn, hụt người, bỏ dở giữa chừng. Có những giai đoạn thấy danh vị, tiền bạc trống rỗng, chuyển sang triết lý, tôn giáo, việc thiện nguyện hoặc nghiên cứu sâu một lĩnh vực. Tài lộc lên xuống, khó giữ lâu. Hay làm dồn sức rồi buông hẳn, cơ thể dễ suy kiệt sau những đợt gắng quá.

**Cần lưu ý:** Làm từng bước, kiểm chứng trước khi dồn vốn; giữ một khoản dự phòng, tránh đầu tư theo cảm hứng. Chuyên môn, nghiên cứu, nghệ thuật, giáo dục thường hợp hơn tranh quyền. Nên giữ sức, khám sức khỏe định kỳ. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật hội về thì bớt hụt; gặp thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì càng dễ chán đời thường.

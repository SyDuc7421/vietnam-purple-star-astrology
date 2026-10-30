---
key: to_hop.thien_tuong_khong_kiep.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Tướng ở Tật Ách gặp Phá Quân, Liêm Trinh thêm Không Kiếp thì tay chân bị thương); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has: thien_tuong
  - tam_phuong_has_any: [liem_trinh]
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: dau, stars: {dau: ['thien_tuong:H', dia_khong], mao: [liem_trinh, pha_quan], suu: [dia_kiep]}}
- {expect: true, at: ty, stars: {ty: ['thien_tuong:V', liem_trinh, dia_kiep, dia_khong]}, note: Không Kiếp đồng cung}
- {expect: false, at: ti, stars: {ti: ['thien_tuong:D', dia_khong], hoi: [pha_quan], dau: [dia_kiep]}, note: không có Liêm Trinh trong tam phương}
---
**Tính chất:** Thiên Tướng luôn có Phá Quân ở đối cung; khi Liêm Trinh cũng có mặt (đồng cung ở Tý, Ngọ, hoặc cùng Phá Quân chiếu từ Mão, Dậu) mà thêm Địa Không, Địa Kiếp, sách cho là tay chân dễ bị thương. Liêm Trinh, Phá Quân vốn mang tính va chạm, hao tổn; Không Kiếp thêm yếu tố bất ngờ, khó đề phòng.

**Biểu hiện:** Hay gặp sự cố nhỏ không lường trước: trượt ngã, kẹt tay, va vào đồ vật, bị thương lúc sửa chữa đồ đạc hoặc khi chơi thể thao. Tổn thương thường ở tay, chân, khớp; có khi là phải làm thủ thuật nhỏ. Ngoài thương tích, thể trạng hay mệt mỏi thất thường, có giai đoạn sức khỏe giảm mà khó tìm ra nguyên nhân rõ ràng. Thiên Tướng hãm (Mão, Dậu) thì những chuyện này đến sớm hơn.

**Cần lưu ý:** Nên giữ nhà cửa, chỗ làm gọn gàng, đủ ánh sáng; cẩn thận khi leo trèo, làm việc trên cao, dùng dụng cụ điện. Khám sức khỏe định kỳ và đi khám khi mệt kéo dài hay chấn thương chậm lành. Có Thiên Giải, Địa Giải, Hóa Khoa, Tử Vi hội về thì nhẹ đi; thêm Kình Dương, Hỏa Tinh thì nên thận trọng hơn.

---
key: to_hop.thien_tuong_vu_khuc_tu_sat.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.90 (Thiên Tướng ở Tật Ách cùng Vũ Khúc thêm Kình Đà, Hỏa Linh thì tay chân bị thương); phần còn lại theo thông lệ']
scope: tat_ach
when:
  all:
  - palace_has_all: [thien_tuong, vu_khuc]
  - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh], min: 2, where: tam_phuong}
tests:
- {expect: true, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc, da_la], ngo: [hoa_tinh]}}
- {expect: false, at: dan, stars: {dan: ['thien_tuong:M', vu_khuc, da_la], mao: [hoa_tinh]}, note: Hỏa Tinh ngoài tam phương}
---
**Tính chất:** Vũ Khúc thuộc Kim, chủ cứng, sắc; Thiên Tướng ở Tật Ách vốn ít tai nạn. Đồng cung ở Dần, Thân mà thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách nói rõ chỗ yếu là tay chân dễ bị thương: kim khí gặp sát tinh thành va đập, cắt, đứt.

**Biểu hiện:** Tay chân là vùng cần giữ nhất: dễ đứt tay, trầy xước, bong gân, trật khớp, đau cổ tay, đầu gối do làm việc nặng hay vận động mạnh. Người làm cơ khí, xây dựng, bếp, thể thao, lái xe nhiều thì càng hay gặp. Kình Đà nhiều thì hay là vết cắt, va quệt và vết thương lâu lành; Hỏa Linh nhiều thì dễ bỏng, sự cố bất ngờ khi vội vàng. Ngoài ra vẫn có phần chuyện về da như Thiên Tướng thường có.

**Cần lưu ý:** Nên dùng đồ bảo hộ khi làm việc với dụng cụ sắc, máy móc; khởi động kỹ trước khi tập luyện; không làm việc nặng lúc mệt. Vết thương, đau khớp kéo dài thì đi khám sớm. Có Thiên Giải, Địa Giải, Giải Thần, Hóa Khoa hội về thì nhẹ đi; thêm Địa Không, Địa Kiếp hay Thiên Hình thì càng nên thận trọng.

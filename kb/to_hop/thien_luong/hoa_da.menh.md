---
key: to_hop.thien_luong_hoa_da.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.70 (bài ca: Thiên Lương gặp Hỏa Tinh ở đất nhàn, thêm Đà La và sát tinh thì cô độc, mang tật, hao tán; theo cửa chùa hay nghề kỹ thuật thì làm ăn được); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.70: Thiên Lương gặp Hỏa ở nhàn cung, Đà và sát trùng phùng thì hung họa, tật bệnh, phá nghiệp, đến phải đi làm thuê.'
scope: menh
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [H]}
  - tam_phuong_has_all: [hoa_tinh, da_la]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_luong:H', hoa_tinh], mui: [da_la]}}
- {expect: false, at: hoi, stars: {hoi: ['thien_luong:H', hoa_tinh]}, note: thiếu Đà La}
- {expect: false, at: ty, stars: {ty: ['thien_luong:V', hoa_tinh], than: [da_la]}, note: Thiên Lương không hãm}
---
**Tính chất:** Thiên Lương hãm (Tỵ, Hợi, Dậu) đã kém phần che chở. Gặp Hỏa Tinh (nóng, bốc) và Đà La (kéo dài, trì trệ) cùng hội, sách cho là thế xấu của Thiên Lương: dễ cô độc, sức khỏe kém, của cải hao tán. Bài ca đồng thời mở lối ra: theo nghề kỹ thuật, tay nghề, hoặc đời sống tu tập thì vẫn tự nuôi được mình.

**Biểu hiện:** Tính nóng lên nhanh mà nguôi chậm, dễ làm mất lòng người đáng ra giúp mình. Hay tự lo một mình, ít người thân cận đỡ lúc khó. Tiền bạc dễ ra theo những khoản không định trước; việc kinh doanh riêng hay đứt quãng, có giai đoạn phải đi làm công. Thể trạng có điểm yếu dai dẳng, hay mệt khi làm quá sức.

**Cần lưu ý:** Nên chọn một nghề chuyên môn, kỹ thuật vững để đứng; tránh làm ăn may rủi, tránh bảo lãnh, cho vay lớn. Giữ khoản dự phòng. Để ý sức khỏe, đi khám khi có dấu hiệu kéo dài. Có Lộc Tồn, Hóa Khoa, Thiên Khôi, Thiên Việt hội về thì nhẹ đi nhiều; thêm Linh Tinh, Địa Kiếp thì nặng hơn.

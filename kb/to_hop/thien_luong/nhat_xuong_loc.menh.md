---
key: to_hop.thien_luong_nhat_xuong_loc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.37–38 (Thiên Lương, Thái Dương, Văn Xương, Lộc hội thì đỗ đầu, nổi danh; bản nôm: Thiên Lương thủ Mệnh ở Tý, Xương Lộc hội, Thái Dương chiếu); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thai_duong, levels: [M, V], where: tam_phuong}
  - tam_phuong_has_any: [van_xuong]
  - tam_phuong_has_any: [loc_ton, hoa_loc]
tests:
- {expect: true, at: ty, stars: {ty: ['thien_luong:V', van_xuong], ngo: ['thai_duong:M'], thin: [loc_ton]}}
- {expect: false, at: ty, stars: {ty: ['thien_luong:V'], ngo: ['thai_duong:M'], thin: [loc_ton]}, note: thiếu Văn Xương}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M', van_xuong, loc_ton], ty: ['thai_duong:H']}, note: Thái Dương hãm}
---
**Tính chất:** Thiên Lương là sao của sự chín chắn và danh tiếng, Thái Dương sáng là sao của danh vọng công khai, Văn Xương là học vấn, khoa bảng, Lộc Tồn hoặc Hóa Lộc là bổng lộc. Sách xếp bốn yếu tố hội lại vào thế học giỏi, thi đỗ cao, nổi danh từ trẻ; đẹp nhất là Thiên Lương ở Tý có Thái Dương ở Ngọ chiếu sang.

**Biểu hiện:** Sớm có thành tích học tập, thi tuyển, học bổng; dễ được biết đến qua kết quả thi, công trình, bài viết. Hợp con đường học thuật, công chức, chuyên gia, nơi bằng cấp và tiếng tăm đem lại thu nhập ổn định. Danh đi trước, lộc theo sau: thu nhập tăng theo uy tín chứ ít nhờ đầu cơ. Thái Dương chỉ vượng (không miếu) thì danh tiếng đến chậm hơn, cần bền bỉ.

**Cần lưu ý:** Nên tận dụng giai đoạn học hành, thi cử để tạo nền vì đây là thế mạnh rõ nhất. Đừng ngủ quên trên thành tích sớm; tiếp tục bồi đắp chuyên môn. Gặp Hóa Kỵ, Kình Dương, Đà La chen vào thì dễ bị ganh ghét vì nổi bật, nên khiêm tốn và giữ quan hệ hòa nhã.

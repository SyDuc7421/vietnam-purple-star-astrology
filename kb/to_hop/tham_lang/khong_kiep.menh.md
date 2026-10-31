---
key: to_hop.tham_lang_khong_kiep.menh
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.68 (bài ca: Vũ, Phá, Liêm cùng Sát, Kiếp thì làm đủ nghề mà suốt đời vất vả; điều kiện ở đây rộng hơn sách, chỉ cần Không Kiếp, phần mở rộng theo thông lệ), tr.79 (Tham Lang hãm gặp Không Kiếp: công danh tầm thường); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - palace_has: tham_lang
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: dan, stars: {dan: ['tham_lang:D', dia_kiep], than: [dia_khong]}}
- {expect: false, at: dan, stars: {dan: ['tham_lang:D', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Địa Không, Địa Kiếp là sao làm hụt, làm đứt. Tham Lang thủ Mệnh hội đủ hai sao, ít nhất một sao ngay trong Mệnh, sách cho là biết nhiều nghề để giữ thân mà suốt đời vẫn vất vả: ham muốn nhiều nhưng cứ đến gần đích lại hụt. Tham Lang hãm thì sách nói công danh chỉ ở mức tầm thường.

**Biểu hiện:** Đổi việc, đổi hướng nhiều lần; giỏi nhiều thứ một chút, ít khi chuyên sâu một nghề. Hay có ý tưởng lạ, kế hoạch táo bạo, đôi khi thành công bất ngờ nhưng khó giữ lâu. Tiền đến rồi đi, dễ mất vì tin người, vì đầu tư theo cảm hứng. Đời sống tinh thần có lúc chán chường, muốn bỏ hết làm lại.

**Cần lưu ý:** Nên chọn một nghề chính làm nền, các việc khác là phụ; tránh vay mượn để làm ăn may rủi, xem kỹ khi hùn hạp. Hợp những ngành sáng tạo, kỹ thuật mới, công việc tự do theo dự án ngắn. Có Hóa Lộc, Lộc Tồn, Tả Phù, Hữu Bật thì bớt hụt; thêm Kình Dương, Đà La thì nên thận trọng hơn với tiền bạc.

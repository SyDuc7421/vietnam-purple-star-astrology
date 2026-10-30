---
key: to_hop.liem_trinh_loc_ton.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh đắc địa gặp Lộc Tồn thì phú quý); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: liem_trinh
  - brightness_in: {star: liem_trinh, levels: [M, V, D]}
  - tam_phuong_has_any: [loc_ton]
tests:
- {expect: true, at: than, stars: {than: ['liem_trinh:V', loc_ton]}}
- {expect: true, at: suu, stars: {suu: ['liem_trinh:D', that_sat], dau: [loc_ton]}}
- {expect: false, at: hoi, stars: {hoi: ['liem_trinh:H', tham_lang, loc_ton]}, note: Liêm Trinh hãm}
---
**Tính chất:** Liêm Trinh đắc địa (Dần, Thân, Tý, Ngọ, Sửu, Mùi) là người có chí, có kỷ luật, làm việc theo nguyên tắc. Lộc Tồn là sao giữ của, chủ tích lũy bền bỉ. Sách cho Liêm Trinh đắc địa gặp Lộc Tồn là cách phú quý: cái cứng của Liêm Trinh được Lộc Tồn làm cho chắc chân, biết giữ.

**Biểu hiện:** Tính cẩn trọng với tiền, chi tiêu có kế hoạch, không thích vay mượn. Làm ăn đi từng bước, ưa nền tảng vững hơn cơ hội nhanh. Hợp các việc cần sự tin cậy và kỷ luật: quản lý tài chính, kế toán, kho vận, quản trị, công việc nhà nước. Càng về sau của cải càng dày, có tài sản riêng do tự tay gây dựng. Có thể bị cho là khép kín, khó cho người khác mượn tiền.

**Cần lưu ý:** Lộc Tồn luôn đi kèm Kình Dương, Đà La ở hai bên nên vẫn có lúc vướng tranh chấp quanh chuyện tiền; giấy tờ rõ ràng là đủ phòng. Giữ của nhưng đừng quá chặt với người thân. Có Hóa Lộc cùng hội thì càng tốt (Song Lộc); gặp Địa Không, Địa Kiếp thì phần tích lũy bị hao, nên giữ khoản dự phòng.

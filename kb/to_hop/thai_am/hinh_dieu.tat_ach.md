---
key: to_hop.thai_am_hinh_dieu.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.164 (Thái Âm hãm gặp Thiên Hình, Thiên Diêu thì sợ hỏng mắt); phần còn lại theo thông lệ']
book_notes:
- 'tr.164: Thái Âm hãm gặp Hình Diêu sách đoán có thể mù mắt.'
scope: tat_ach
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - palace_has_any: [thien_hinh, thien_dieu]
  - tam_phuong_has_all: [thien_hinh, thien_dieu]
tests:
- {expect: true, at: thin, stars: {thin: ['thai_am:H', 'thien_dieu:H'], ty: [thien_hinh]}}
- {expect: false, at: thin, stars: {thin: ['thai_am:H', 'thien_dieu:H']}, note: thiếu Thiên Hình}
- {expect: false, at: dau, stars: {dau: ['thai_am:M', 'thien_dieu:D'], ti: [thien_hinh]}, note: Thái Âm miếu}
---
**Tính chất:** Thái Âm hãm là ánh trăng bị che, phần mắt và âm huyết vốn kém. Thiên Hình là sao dao kéo, tổn thương; Thiên Diêu là sao của ham muốn, thức khuya, sinh hoạt thất thường. Hai sao này luôn đứng tam hợp với nhau, khi gặp Thái Âm hãm ở Tật Ách thì sách đặc biệt lo cho đôi mắt.

**Biểu hiện:** Mắt dễ yếu sớm: cận, loạn, khô, nhìn kém lúc tối; dễ đau mắt sau những đợt thức khuya, dùng màn hình nhiều. Có thể từng phải can thiệp ở mắt (đeo kính sớm, thủ thuật nhỏ). Ngoài mắt, Thiên Diêu còn chỉ thói quen sinh hoạt dễ quá đà: ăn uống, giải trí, thức đêm làm cơ thể hao mòn nhanh hơn tuổi.

**Cần lưu ý:** Nên giữ mắt như ưu tiên hàng đầu: ngủ đủ, hạn chế màn hình buổi tối, đủ ánh sáng khi đọc, khám mắt định kỳ và đi khám ngay khi mờ, đau kéo dài. Tiết chế các thói quen gây hao sức. Có Hóa Khoa, Thiên Giải, Giải Thần hội về thì nhẹ đi; thêm Kình Dương, Đà La thì càng cần cẩn thận.

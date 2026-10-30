---
key: to_hop.liem_trinh_hinh_ky.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh gặp Thiên Hình, Hóa Kỵ hay bị chứng xung huyết), tr.163 (Liêm Tham Tỵ Hợi gặp Hình, Diêu, Kỵ); phần còn lại theo thông lệ']
book_notes:
- 'tr.163: Liêm Trinh ở Tỵ, Hợi gặp Thiên Hình, Thiên Diêu, Tham Lang, Hóa Kỵ sách cho là điềm mất mạng.'
scope: menh
when:
  all:
  - palace_has: liem_trinh
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: ti, stars: {ti: ['liem_trinh:H', tham_lang, hoa_ky], dau: [thien_hinh]}}
- {expect: false, at: ti, stars: {ti: ['liem_trinh:H', tham_lang, hoa_ky]}, note: thiếu Thiên Hình}
---
**Tính chất:** Liêm Trinh thuộc hỏa, chủ khí huyết và tính cương. Gặp Thiên Hình (cứng, cắt) và Hóa Kỵ (tắc, dồn nén) thì sách nói rõ: hay bị chứng xung huyết, tức khí nóng dồn lên mà không thoát ra được. Liêm Trinh hãm (Mão, Dậu, Tỵ, Hợi) thì rõ hơn; miếu vượng thì nhẹ, thường chỉ là nóng tính.

**Biểu hiện:** Tính khí dễ bốc lên rồi nén lại: ngoài mặt cố nhịn, trong lòng ấm ức lâu, đến lúc bùng thì gay gắt. Hay đỏ mặt, nhức đầu, căng vai gáy khi bị dồn ép hay tranh cãi. Làm việc kiểu dốc sức một mạch, ít nghỉ, để áp lực tích lại. Trong quan hệ dễ mang tiếng khó tính, cứng nhắc, nhất là với người có quyền trên mình. Ở Tỵ, Hợi cùng Tham Lang thì còn dễ sa vào ăn uống, rượu, thức khuya làm khí huyết thêm nặng.

**Cần lưu ý:** Tập xả căng thẳng sớm (vận động đều, nói ra thay vì nén), tránh quyết định lúc đang nóng. Nên theo dõi huyết áp định kỳ, đi khám khi hay choáng, nhức đầu, đỏ mặt bất thường. Có Hóa Khoa, Lộc Tồn, Thiên Lương hội về thì dịu đi; thêm Kình Dương, Hỏa Tinh thì nóng nảy tăng.

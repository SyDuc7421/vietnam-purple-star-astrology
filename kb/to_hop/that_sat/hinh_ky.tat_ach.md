---
key: to_hop.that_sat_hinh_ky.tat_ach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thất Sát hội Thiên Hình, Hóa Kỵ ở Tật Ách), tr.163 (thêm Kình Đà thì mặt hoặc ngực có thương tích); phần còn lại theo thông lệ']
book_notes:
- 'tr.38: Thất Sát hội Thiên Hình, Hóa Kỵ ở Tật Ách sách đoán tai ương tàn tật, hoặc một thân cô độc, thọ không bền.'
scope: tat_ach
when:
  all:
  - palace_has: that_sat
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: dan, stars: {dan: ['that_sat:M', thien_hinh], ngo: [hoa_ky]}}
- {expect: false, at: dan, stars: {dan: ['that_sat:M', thien_hinh], mao: [hoa_ky]}, note: Hóa Kỵ không ở tam phương}
---
**Tính chất:** Thất Sát ở Tật Ách vốn chủ va chạm, thương tích do sức mạnh, lúc nhỏ hay gặp tai nạn vặt. Thiên Hình là dao kéo, Hóa Kỵ là chỗ tắc, chỗ âm ỉ. Ba sao gặp nhau, sách nói rõ về thương tật trên thân thể. Thất Sát hãm thì nặng hơn.

**Biểu hiện:** Dễ bị thương do vật sắc, dụng cụ, máy móc, va quẹt khi di chuyển; vết thương lâu lành, dễ để lại sẹo. Có thể từng phải can thiệp ngoại khoa (khâu, mổ nhỏ). Sách nhắc riêng: thêm Kình Dương, Đà La thì vùng mặt hoặc ngực là chỗ hay bị. Cơ thể có điểm đau âm ỉ kéo dài mà không để ý.

**Cần lưu ý:** Nên cẩn thận khi làm việc với dao, máy, khi lái xe; dùng đồ bảo hộ đúng cách. Vết thương nhỏ cũng nên xử lý sạch, đi khám nếu sưng đau kéo dài. Khám sức khỏe định kỳ giúp phát hiện sớm chỗ âm ỉ. Có Thiên Giải, Giải Thần, Tử Vi hay Lộc Tồn hội về thì nhẹ đi.

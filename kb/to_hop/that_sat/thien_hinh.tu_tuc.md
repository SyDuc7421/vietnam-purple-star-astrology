---
key: to_hop.that_sat_thien_hinh.tu_tuc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.93 (Thất Sát hãm gặp Thiên Hình ở Tử Tức, con hoang tàng); phần còn lại theo thông lệ']
book_notes:
- 'tr.93: Thất Sát hãm gặp Thiên Hình ở Tử Tức sách đoán sinh con lưu manh, hoang tàng.'
scope: tu_tuc
when:
  all:
  - palace_has: that_sat
  - brightness_in: {star: that_sat, levels: [H]}
  - tam_phuong_has_any: [thien_hinh]
tests:
- {expect: true, at: thin, stars: {thin: ['that_sat:H'], tuat: [thien_hinh]}}
- {expect: true, at: dau, stars: {dau: ['that_sat:H', vu_khuc, thien_hinh]}}
- {expect: false, at: ngo, stars: {ngo: ['that_sat:M', thien_hinh]}, note: Thất Sát miếu, không hãm}
---
**Tính chất:** Thất Sát hãm ở Tử Tức vốn cho thấy con ít, khó gần. Thêm Thiên Hình thì tính cứng, ưa đối đầu của Thất Sát ở con càng lộ: sách cho là con ngang bướng, khó bảo, dễ đi theo đám chơi bời.

**Biểu hiện:** Con có cá tính mạnh từ nhỏ, không chịu khuôn phép, càng bị ép càng làm ngược. Tuổi mới lớn dễ bị bạn bè lôi kéo, ham chơi, bỏ bê việc học, có lúc va chạm với nhà trường hay người ngoài. Giữa cha mẹ và con dễ thành vòng lặp: con cãi, cha mẹ phạt nặng, con càng xa. Bù lại, con gan dạ, dám chịu trách nhiệm khi đã tự chọn đường.

**Cần lưu ý:** Nên đặt ít luật nhưng giữ cho rõ, giải thích lý do thay vì chỉ cấm; để ý bạn bè và môi trường của con. Cho con nơi xả sức như thể thao, việc tay chân có kỷ luật. Có Thiên Lương, Hóa Khoa, Văn Xương, Văn Khúc hội về thì con dễ dạy hơn; thêm Kình Dương, Đà La thì cần kiên nhẫn hơn nữa.

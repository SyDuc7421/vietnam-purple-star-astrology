---
key: to_hop.liem_trinh_hinh_ky.tat_ach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh gặp Thiên Hình, Hóa Kỵ hay bị chứng xung huyết), tr.150 (Liêm Trinh, Hóa Kỵ ở Tật Ách chủ bệnh tật); phần còn lại theo thông lệ']
book_notes: ['tr.150: các sao này chủ bệnh tật, yểu chiết']
scope: tat_ach
when:
  all:
  - palace_has: liem_trinh
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: dan, stars: {dan: ['liem_trinh:V', thien_hinh], ngo: [hoa_ky]}}
- {expect: false, at: dan, stars: {dan: ['liem_trinh:V', thien_hinh], mao: [hoa_ky]}, note: Hóa Kỵ ở ngoài tam phương}
---
**Tính chất:** Ở Tật Ách, Liêm Trinh chủ khí huyết, tim mạch và phần nóng trong cơ thể. Thiên Hình mang tính cắt, Hóa Kỵ mang tính tắc; ba sao gặp nhau thì sách nói hay bị chứng xung huyết: máu dồn, lưu thông không đều. Liêm Trinh hãm thì dễ thành chuyện kéo dài; miếu vượng thì thường chỉ thoáng qua nếu biết giữ.

**Biểu hiện:** Dễ nóng mặt, nhức đầu, ù tai khi căng thẳng hay thiếu ngủ; có thể bầm tím, chảy máu cam, vết thương lâu tan máu bầm. Thiên Hình còn chủ dao kéo: có lúc phải làm thủ thuật nhỏ, khâu vết thương. Hóa Kỵ khiến triệu chứng hay âm ỉ, dễ bị bỏ qua. Ăn mặn, uống rượu, thức khuya làm biểu hiện rõ hơn.

**Cần lưu ý:** Nên đo huyết áp định kỳ, giữ ăn nhạt, hạn chế rượu, ngủ đủ. Đi khám khi nhức đầu, chóng mặt kéo dài hay chảy máu không rõ lý do. Cẩn thận khi dùng dao kéo, máy móc. Thiên Lương, Thiên Đồng, Lộc Tồn hội về giúp nhẹ đi; thêm Kình Dương, Hỏa Tinh thì nên giữ gìn kỹ hơn.

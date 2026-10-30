---
key: to_hop.pha_quan_hinh_ky.huynh_de
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.92 (phú nôm cung Huynh Đệ: Phá gặp Hình Kỵ), tr.40 (Phá Quân vào Huynh Đệ); phần còn lại theo thông lệ']
scope: huynh_de
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [hoa_ky, thien_hinh]
  - tam_phuong_has_all: [hoa_ky, thien_hinh]
tests:
- {expect: true, at: ngo, stars: {ngo: ['pha_quan:M', thien_hinh], tuat: [hoa_ky]}}
- {expect: false, at: ngo, stars: {ngo: ['pha_quan:M'], ty: [hoa_ky, thien_hinh]}, note: Hình Kỵ đều ở ngoài cung}
---
**Tính chất:** Phá Quân ở Huynh Đệ vốn chủ anh chị em mỗi người một tính, khó đồng lòng. Thêm Thiên Hình (cứng, tranh chấp) và Hóa Kỵ (để bụng, thị phi), phú nôm cho là anh em bất thuận, nhiều đường tranh nhau.

**Biểu hiện:** Anh chị em hay va chạm vì chuyện tiền bạc, phân chia việc nhà, chăm lo cha mẹ hoặc của chung. Lời qua tiếng lại dễ thành giận lâu, có giai đoạn ít liên lạc. Người trong nhà dễ hiểu lầm nhau qua lời kể của người thứ ba. Làm ăn chung với anh em thì hay vướng chuyện ai góp nhiều, ai hưởng nhiều. Bạn bè thân như anh em cũng có thể đổ vỡ vì một chuyện nhỏ.

**Cần lưu ý:** Tách bạch tiền bạc với anh em, có gì nên ghi rõ ràng từ đầu; tránh cho vay hay bảo lãnh lớn. Khi bất đồng nên nói thẳng một lần cho rõ, đừng để dồn lại. Có Thiên Đồng, Thiên Lương, Tả Phù, Hữu Bật hay Hóa Khoa hội về thì hòa khí hơn; gặp thêm Kình Dương, Đà La thì tranh chấp rõ hơn.

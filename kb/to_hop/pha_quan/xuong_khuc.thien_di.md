---
key: to_hop.pha_quan_xuong_khuc.thien_di
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Phá Quân ở Thiên Di được Xương Khúc là người rất tháo vát); phần còn lại theo thông lệ']
scope: thien_di
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: tuat, stars: {tuat: ['pha_quan:V', van_khuc], thin: [van_xuong]}}
- {expect: false, at: tuat, stars: {tuat: ['pha_quan:V'], thin: [van_xuong, van_khuc]}, note: Xương Khúc đều ở ngoài cung}
---
**Tính chất:** Phá Quân ở Thiên Di vốn chủ ra ngoài vất vả, lúc khá lúc kém. Có Văn Xương, Văn Khúc đi cùng thì sự xông xáo của Phá Quân được dẫn bằng hiểu biết, khéo léo: sách cho là ra ngoài rất tháo vát. Đây là mặt tốt của Phá Quân ở cung này, nhưng sách cũng dặn dù nhập miếu thì cuộc sống bên ngoài vẫn bấp bênh, và khi Phá Quân hãm thì càng rõ.

**Biểu hiện:** Ở môi trường mới thích nghi nhanh, học tiếng, học luật lệ chỗ lạ nhanh. Ăn nói có duyên, biết viết, biết trình bày nên dễ được người ngoài tin việc. Hợp việc đi lại có dùng chữ nghĩa: đối ngoại, kinh doanh xa, du học, làm việc ở nơi khác, viết về những chuyến đi. Ra ngoài thường tự mở được đường, dù vẫn có lúc lên xuống.

**Cần lưu ý:** Nên tận dụng lợi thế giao tiếp, ghi chép, giấy tờ cẩn thận khi làm việc với người lạ. Đừng vì tháo vát mà nhận quá nhiều việc cùng lúc. Có Vũ Khúc đồng cung, Hóa Lộc, Hóa Quyền thì ra ngoài sinh tài; gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì vẫn nên tính kỹ đường đi.

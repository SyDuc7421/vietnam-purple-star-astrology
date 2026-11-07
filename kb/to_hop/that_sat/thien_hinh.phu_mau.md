---
key: to_hop.that_sat_thien_hinh.phu_mau
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.38 (Thất Sát gặp Thiên Hình ở Phụ Mẫu); phần còn lại theo thông lệ']
book_notes:
- 'tr.38: Thất Sát gặp Thiên Hình ở Phụ Mẫu sách đoán khắc cha khắc mẹ.'
scope: phu_mau
when:
  all:
  - palace_has: that_sat
  - tam_phuong_has_any: [thien_hinh]
tests:
- {expect: true, at: mao, stars: {mao: ['that_sat:H', vu_khuc], dau: [thien_hinh]}}
- {expect: true, at: dan, stars: {dan: ['that_sat:M', thien_hinh]}}
- {expect: false, at: mao, stars: {mao: ['that_sat:H', vu_khuc], thin: [thien_hinh]}, note: Thiên Hình không ở tam phương}
---
**Tính chất:** Thất Sát ở Phụ Mẫu vốn cho thấy cha mẹ cứng tính, mình ít được gần. Thiên Hình là sao của phép tắc, cắt đứt; gặp Thất Sát thì sự cứng gặp sự cứng, sách xếp vào thế duyên với cha mẹ mỏng, dễ xa cách. Thất Sát hãm (Mão, Dậu cùng Vũ Khúc; Thìn, Tuất) thì rõ hơn; Thiên Hình miếu (Dần, Mão, Dậu, Tuất) thì nghiêng về nghiêm khắc hơn là chia lìa.

**Biểu hiện:** Cha mẹ dạy con theo lối kỷ luật, ít lời ngọt, hay phạt hơn khen; con lớn lên mang cảm giác khó gần. Có thể sớm rời nhà vì học, vì việc, hoặc gia đình có giai đoạn phải sống xa nhau. Bất đồng giữa hai thế hệ thường thành cãi nhau gay gắt, mỗi bên giữ ý mình. Với cấp trên, người đỡ đầu cũng dễ thấy họ khắt khe, thiếu cảm thông.

**Cần lưu ý:** Nên nói chuyện với cha mẹ bằng việc làm cụ thể hơn là tranh luận đúng sai; giữ liên lạc đều đặn dù ở xa. Có thể nhắc cha mẹ để ý sức khỏe, khám định kỳ khi lớn tuổi. Có Thái Âm, Thiên Lương, Hóa Khoa, Tả Phù, Hữu Bật hội về thì quan hệ êm hơn; thêm Kình Dương, Đà La thì va chạm nhiều hơn.

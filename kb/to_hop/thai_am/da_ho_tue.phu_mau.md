---
key: to_hop.thai_am_da_ho_tue.phu_mau
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.166 (phú nôm: Thái Âm hãm bị Đà La, Bạch Hổ, Thái Tuế xung thì lo cho mẹ), tr.86 (Thái Âm là mẹ, hãm thì dễ xa mẹ); phần còn lại theo thông lệ']
book_notes:
- 'tr.166: Thái Âm hãm gặp Đà La, Bạch Hổ, Thái Tuế xung sách đoán mẹ mất.'
- 'tr.86: Thái Âm ở hãm cung thì mẹ mất sớm hoặc ly khắc'
scope: phu_mau
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - tam_phuong_has_all: [da_la, bach_ho, thai_tue]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thai_am:H', thien_dong, thai_tue], dan: ['bach_ho:D'], tuat: ['da_la:D']}}
- {expect: false, at: ngo, stars: {ngo: ['thai_am:H', thien_dong, thai_tue], dan: ['bach_ho:D']}, note: thiếu Đà La}
- {expect: false, at: tuat, stars: {tuat: ['thai_am:M', thai_tue], ngo: ['bach_ho:H'], thin: ['da_la:D']}, note: Thái Âm miếu}
---
**Tính chất:** Thái Âm hãm ở Phụ Mẫu đã chỉ duyên với mẹ không thuận. Đà La làm vướng víu, lo âu kéo dài; Bạch Hổ mang tính va chạm, hao tổn; Thái Tuế làm thị phi, lời qua tiếng lại. Phú nôm cho rằng ba sao cùng chiếu vào Thái Âm hãm là điều đáng lo nhất cho người mẹ, cả về sức khỏe lẫn sự gắn bó.

**Biểu hiện:** Mẹ có thể vất vả, hay đau ốm hoặc gánh nhiều việc gia đình; giữa mẹ và con dễ có những chuyện nói ra thành căng (Thái Tuế), để lâu thành khoảng cách (Đà La). Có thể có giai đoạn phải sống xa mẹ, hoặc phải sớm thay mẹ lo việc nhà. Trong gia đình hay có chuyện bất ngờ cần chạy lo (Bạch Hổ).

**Cần lưu ý:** Nên quan tâm sức khỏe của mẹ nhiều hơn: nhắc khám định kỳ, đi cùng khi mẹ có dấu hiệu bất thường. Giữ lời nhẹ nhàng, tránh tranh cãi, dành thời gian ở cạnh. Có Thiên Lương, Hóa Khoa, Thiên Giải, Tả Phù, Hữu Bật hội về thì nhẹ đi.

---
key: to_hop.thai_am_hinh_dieu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.164 (Thái Âm hãm gặp Thiên Hình, Thiên Diêu thì sợ hỏng mắt); phần còn lại theo thông lệ']
book_notes:
- 'tr.164: Thái Âm hãm gặp Hình Diêu sách đoán có thể mù mắt.'
scope: menh
when:
  all:
  - palace_has: thai_am
  - brightness_in: {star: thai_am, levels: [H]}
  - palace_has_any: [thien_hinh, thien_dieu]
  - tam_phuong_has_all: [thien_hinh, thien_dieu]
tests:
- {expect: true, at: mao, stars: {mao: ['thai_am:H', 'thien_hinh:M'], mui: ['thien_dieu:H']}}
- {expect: false, at: mao, stars: {mao: ['thai_am:H', 'thien_hinh:M']}, note: thiếu Thiên Diêu}
- {expect: false, at: tuat, stars: {tuat: ['thai_am:M', 'thien_hinh:M'], ngo: ['thien_dieu:H']}, note: Thái Âm miếu}
---
**Tính chất:** Thái Âm hãm thủ Mệnh vốn là người hiền, nhạy cảm nhưng hay buồn, ít gặp thời. Thiên Hình mang tính nghiêm, cắt; Thiên Diêu mang tính đa tình, ham vui. Hai sao cùng hội về Thái Âm hãm thì tính cách giằng co giữa tự khắt khe và buông thả, và sách lưu ý riêng về đôi mắt.

**Biểu hiện:** Bề ngoài lặng lẽ nhưng trong lòng nhiều cảm xúc, dễ bị cuốn vào chuyện tình cảm rồi tự trách mình. Hay sống về đêm, thức khuya, làm việc theo hứng; lúc kỷ luật rất nghiêm, lúc lại bỏ mặc. Quan hệ dễ có hiểu lầm vì vừa thân mật vừa cứng rắn. Thị lực là điểm yếu: mắt mỏi, kém sớm, nhất là khi sinh hoạt thất thường.

**Cần lưu ý:** Nên giữ giờ giấc ổn định, tiết chế những thú vui kéo dài về đêm; rõ ràng trong các mối quan hệ để tránh rắc rối. Chăm sóc mắt đều đặn, đi khám khi thấy mờ hay đau kéo dài. Có Hóa Khoa, Văn Xương, Thiên Lương hội về thì tính ổn định hơn; thêm Kình Dương, Đà La thì va chạm nhiều hơn.

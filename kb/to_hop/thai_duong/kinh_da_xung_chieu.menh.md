---
key: to_hop.thai_duong_kinh_da_xung_chieu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.162 (Thái Dương thủ Mệnh ở Tý là mặt trời còn dưới đáy nước, được Kình Đà xung chiếu lại là thế tốt, như đời loạn gặp minh chủ); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - branch_in: [ty]
  - palace_has: thai_duong
  - tam_phuong_has_all: [kinh_duong, da_la]
tests:
- {expect: true, at: ty, stars: {ty: ['thai_duong:H'], ngo: ['kinh_duong:H'], thin: ['da_la:D']}}
- {expect: false, at: ty, stars: {ty: ['thai_duong:H'], ngo: ['kinh_duong:H']}, note: thiếu Đà La}
- {expect: false, at: hoi, stars: {hoi: ['thai_duong:H'], mao: ['kinh_duong:H'], mui: ['da_la:D']}, note: không ở Tý}
---
**Tính chất:** Thái Dương ở Tý là mặt trời còn dưới đáy nước, ánh sáng chưa lên, nên vốn kém. Sách nêu một ngoại lệ: được Kình Dương và Đà La chiếu về từ tam phương (Kình ở Ngọ, Đà ở Thìn) thì sát tinh lại thành lực đẩy, như thời loạn gặp được người dẫn đường. Cái khó của hoàn cảnh chính là chỗ người này vươn lên.

**Biểu hiện:** Tuổi trẻ thường thiếu điều kiện, phải tự xoay xở, có lúc bị đẩy vào cạnh tranh gắt hoặc môi trường biến động. Chính áp lực đó rèn cho người này lì, chịu được việc khó, và biết nắm thời cơ khi tình thế thay đổi. Hợp với những nơi đang cải tổ, khởi nghiệp, việc cần người dám làm. Thành quả thường đến sau biến cố hơn là trong lúc yên ổn; danh tiếng lên muộn nhưng vững.

**Cần lưu ý:** Thế này mạnh nhờ biết chịu đựng, nên giữ sức khỏe và mắt trong những giai đoạn làm việc dồn dập. Đừng vì quen sóng gió mà tự tạo xung đột khi mọi việc đang yên. Có Hóa Lộc, Hóa Quyền, Tả Phù, Hữu Bật thì cơ hội rõ hơn; gặp thêm Hóa Kỵ, Địa Không, Địa Kiếp thì chỗ dựa yếu đi, nên làm chắc từng bước.

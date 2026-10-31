---
key: to_hop.thai_am_thien_co_xuong_khuc.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.68 (Thái Âm ở Dần hội Thiên Cơ, Xương Khúc dù có cát tinh cũng khó làm nên cơ nghiệp), tr.147 (Mệnh ở Dần có Thiên Cơ, Xương Khúc, Thái Âm không ra gì); phần còn lại theo thông lệ. Văn Xương, Văn Khúc không thể một sao ở Dần mà sao kia ở tam phương Dần, nên điều kiện lấy một trong hai ở tam phương', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
book_notes:
- 'tr.68, tr.147: Mệnh ở Dần có Thiên Cơ, Thái Âm, Xương Khúc sách đoán nam phận tôi tớ, nữ số giang hồ, gặp sát thì nghèo đến già, nếu không chết sớm cũng nghèo hèn.'
scope: menh
when:
  all:
  - branch_in: [dan]
  - palace_has_all: [thai_am, thien_co]
  - tam_phuong_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: dan, stars: {dan: ['thai_am:H', thien_co], ngo: [van_xuong]}}
- {expect: false, at: dan, stars: {dan: ['thai_am:H', thien_co]}, note: không có Văn Xương, Văn Khúc}
- {expect: false, at: than, stars: {than: ['thai_am:V', thien_co], ty: [van_xuong]}, note: ở Thân, sách chỉ nói Dần}
---
**Tính chất:** Ở Dần, Thái Âm hãm đồng cung Thiên Cơ: một sao hay nghĩ, một sao hay đổi, đều thuộc nhóm sao mềm. Văn Xương, Văn Khúc hội về thêm phần chữ nghĩa, lời lẽ nhưng không thêm sức. Sách nhắc hai lần rằng cách này dù có cát tinh tam phương chiếu về cũng khó dựng cơ nghiệp riêng: tài hoa có, nhưng hay làm cho người khác hơn là cho mình.

**Biểu hiện:** Người khéo léo, ăn nói dễ nghe, giỏi tính toán, hợp việc thư ký, trợ lý, tham mưu, dịch vụ, nghệ thuật. Hay phụ thuộc vào cấp trên, người đỡ đầu; thiếu quyết đoán khi phải tự đứng mũi chịu sào. Dễ đa sầu đa cảm, mơ mộng, chuyện tình cảm phức tạp. Nhiều ý tưởng nhưng hay dở dang, đổi hướng giữa chừng.

**Cần lưu ý:** Nên chọn vai trò chuyên môn, hỗ trợ có tiếng nói riêng thay vì cố tự làm chủ khi chưa đủ vốn và người; giữ ranh giới rõ trong quan hệ tình cảm, công việc. Có Hóa Quyền, Hóa Lộc, Lộc Tồn hội về thì có chỗ đứng vững hơn; gặp thêm Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì nên thận trọng chuyện tiền và chỗ dựa.

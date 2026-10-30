---
key: to_hop.thien_luong_co_hao.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (gặp sao Hao lại ngộ Thiên Cơ và sát tinh nên đi tu), tr.37 (bài ca: gặp Thiên Cơ chiếu ưa đạo, thích ẩn cư), tr.150 (Cơ, Lương, Sát, Không Kiếp, hao sát chủ tăng đạo); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - tam_phuong_has_any: [thien_co]
  - tam_phuong_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
tests:
- {expect: true, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', dai_hao], tuat: [tieu_hao, dia_kiep]}}
- {expect: true, at: ty, stars: {ty: ['thien_luong:V', tieu_hao], than: ['thien_co:V'], ngo: [dai_hao], thin: [linh_tinh]}}
- {expect: false, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', dai_hao], tuat: [tieu_hao]}, note: không có sát tinh}
---
**Tính chất:** Thiên Lương vốn mang màu "ẩn", che chở, ít ham danh lợi; Thiên Cơ là trí suy xét, dễ hướng về triết lý. Thêm Đại Hao hoặc Tiểu Hao (hao tán) và sát tinh (va chạm) thì đường đời vật chất hay trắc trở, sách xếp vào thế nghiêng về đường tu hành, tăng đạo. Hiểu theo nghĩa ngày nay: thiên hướng tâm linh, tu tập, sống giản dị mạnh hơn người thường.

**Biểu hiện:** Sớm quan tâm đến tôn giáo, thiền, triết học, đời sống tinh thần; dễ thấy chán khi chạy theo tiền bạc, thăng tiến. Làm ăn hay gặp cảnh mưu tính kỹ mà kết quả hao hụt, nên dần chuộng sự đủ dùng. Hợp nghề liên quan đến giáo dục, tư vấn, chữa lành, công tác xã hội, nghiên cứu, hoặc làm việc trong các tổ chức tôn giáo, từ thiện.

**Cần lưu ý:** Thiên hướng này là một lợi thế để giữ tâm yên, không cần coi là thất bại. Vẫn nên giữ một nguồn thu ổn định và khoản dự phòng, tránh để chán nản dẫn tới buông bỏ trách nhiệm gia đình. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật hội về thì vẫn sống ổn giữa đời; sát tinh càng nhiều thì xu hướng xa lánh càng rõ.

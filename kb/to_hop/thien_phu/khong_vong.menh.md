---
key: to_hop.thien_phu_khong_vong.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.30 (Thiên Phủ rơi vào Không Vong thành người bị cô lập), tr.76 (phú: Phủ gặp chỗ Không thì tài suy, khó giữ cơ nghiệp); Không Vong, chỗ Không hiểu là Tuần, Triệt theo thông lệ; phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: menh
when:
  all:
  - palace_has: thien_phu
  - tuan_triet: any
tests:
- {expect: true, at: suu, stars: {suu: ['thien_phu:M']}, tuan: [ty, suu]}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M']}, triet: [ty, suu]}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M']}, tuan: [ngo, mui], note: Tuần ở cung khác}
---
**Tính chất:** Sách nói Thiên Phủ rơi vào Không Vong dễ thành người bị cô lập, và phú có câu Thiên Phủ gặp chỗ Không thì tiền tài suy, khó giữ cơ nghiệp. Tuần, Triệt ở Mệnh như cái khóa trên kho của Thiên Phủ: có tài, có của mà khó phát huy, khó tích lũy như mong.

**Biểu hiện:** Thời trẻ hay thấy mình bị chặn: cố gắng nhiều mà kết quả chậm, cơ hội đến rồi lỡ. Tính dè dặt tăng thêm, ít mở lòng, đôi khi bị xem là xa cách, ít người hiểu mình. Tiền bạc không thiếu ăn nhưng khó để dành lâu; của thừa hưởng hoặc cơ nghiệp cũ dễ hao, phải tự gây dựng lại. Theo thông lệ, càng về sau càng vững vì đã quen tự lực.

**Cần lưu ý:** Chia mục tiêu thành bước nhỏ, kiên trì thay vì chờ thời cơ lớn. Giữ tài sản theo cách đơn giản, rõ ràng. Chủ động kết nối, đừng để sự dè dặt thành khoảng cách. Có Lộc Tồn, Hóa Lộc, Tả Phù, Hữu Bật hội về thì đỡ; gặp thêm Địa Không, Địa Kiếp thì càng nên thận trọng tiền bạc.

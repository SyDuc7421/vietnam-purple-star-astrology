---
key: to_hop.thien_phu_xuong_khuc.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.30 (Thiên Phủ hội Thái Dương, Xương Khúc dễ công danh khoa bảng), tr.31 (Thiên Phủ, Xương Khúc, Tả Hữu đỗ đạt cao), tr.67 (Thiên Phủ gặp Quyền Lộc, Xương, Khôi, Tả Hữu được người quyền quý nâng đỡ); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_phu
  - palace_has_any: [van_xuong, van_khuc]
  - tam_phuong_has_all: [van_xuong, van_khuc]
tests:
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', van_xuong, van_khuc]}}
- {expect: true, at: suu, stars: {suu: ['thien_phu:M', van_khuc], ti: [van_xuong]}, note: Văn Xương ở tam hợp}
- {expect: false, at: suu, stars: {suu: ['thien_phu:M', van_khuc]}, note: thiếu Văn Xương}
---
**Tính chất:** Sách cho Thiên Phủ gặp Văn Xương, Văn Khúc (thêm Tả Phù, Hữu Bật) là đỗ đạt cao; có Thái Dương cùng hội thì dễ công danh qua đường học vấn. Bài ca Mệnh cũng nói Thiên Phủ gặp Văn Xương, Thiên Khôi, Tả Phù, Hữu Bật thì được người có thế nâng đỡ mà có chức phận. Thiên Phủ cho sự vững vàng, Xương Khúc cho chữ nghĩa, nên học hành và giấy tờ là điểm mạnh.

**Biểu hiện:** Ham học, ghi nhớ tốt, viết và trình bày mạch lạc, phong thái nho nhã. Dễ thành công qua thi cử, bằng cấp, chứng chỉ; hợp việc văn phòng, tài chính, pháp chế, giáo dục, nghiên cứu, những nơi coi trọng hồ sơ chuẩn mực. Được cấp trên tin vì cẩn thận, chu đáo. Tiền bạc đến đều từ chuyên môn hơn là từ may rủi.

**Cần lưu ý:** Nên đầu tư học tiếp, lấy thêm chứng chỉ khi có dịp; biết thể hiện năng lực thay vì chỉ làm lặng lẽ. Có Thái Dương, Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt, Hóa Khoa hội về thì danh càng rõ; gặp Hóa Kỵ, Kình Dương, Đà La thì dễ vướng chuyện giấy tờ, thi cử trắc trở.

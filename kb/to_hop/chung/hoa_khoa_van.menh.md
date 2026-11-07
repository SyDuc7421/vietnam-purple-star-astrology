---
key: to_hop.chung_hoa_khoa_van.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.76 (Hóa Khoa nhập Mệnh hội Xương Khúc, Khôi Việt: công danh sáng lạng); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - {palace_has: hoa_khoa}
  - tam_phuong_has_any: [van_xuong, van_khuc, thien_khoi, thien_viet]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["hoa_khoa"], "ngo": ["van_khuc"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["hoa_khoa"]}}
---
**Tính chất:** Sách cho Hóa Khoa ở Mệnh hội Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt là công danh sáng lạng. Khoa là tiếng tăm từ học vấn, gặp thêm văn tinh và quý nhân nên càng rõ.

**Biểu hiện:** Thi cử, bằng cấp, chứng chỉ thường thuận. Được biết đến nhờ kiến thức; có thể viết, dạy, nghiên cứu, làm chuyên gia. Người khác tin vì thấy có nền tảng.

**Cần lưu ý:** Đừng dừng ở danh hiệu mà quên cập nhật. Nên chia sẻ kiến thức để mở rộng uy tín và giúp được cả người đi sau.

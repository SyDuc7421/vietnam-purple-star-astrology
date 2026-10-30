---
key: to_hop.vu_khuc_khong_kiep.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Vũ Khúc ở Điền Trạch gặp Không Kiếp vô thường, lúc còn lúc hết); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: mao, stars: {mao: ['vu_khuc:D', 'that_sat:H', dia_kiep], mui: [dia_khong]}}
- {expect: false, at: mao, stars: {mao: ['vu_khuc:D', 'that_sat:H', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Vũ Khúc ở Điền Trạch chủ tài sản tích lũy bằng sức mình. Địa Không, Địa Kiếp là hai sao làm trống, làm mất. Sách cho tổ hợp này là nhà đất vô thường: có lúc nhiều, có lúc hết sạch.

**Biểu hiện:** Tài sản lên xuống theo đợt: mua được nhà rồi phải bán để xoay vốn, hoặc đầu tư nhà đất gặp lúc thị trường đổi chiều. Có thể từng phải dọn nhà nhiều lần, sống ở nhà thuê một thời gian dài dù thu nhập không thấp. Của cha mẹ để lại khó giữ nguyên vẹn.

**Cần lưu ý:** Nên ưu tiên giữ một chỗ ở ổn định trước khi đầu tư thêm; tránh dùng nhà làm tài sản thế chấp cho việc mạo hiểm. Giao dịch nhà đất nên tìm hiểu kỹ pháp lý, quy hoạch, người bán. Có Lộc Tồn, Thiên Phủ hay Hóa Lộc hội về thì giữ được phần nào; gặp thêm Đại Hao, Tiểu Hao thì hao tán nhanh hơn.

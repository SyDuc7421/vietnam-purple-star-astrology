---
key: to_hop.vu_khuc_khoi_viet.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc gặp Khôi Việt ở miếu vượng là quan có tài); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: vu_khuc
  - brightness_in: {star: vu_khuc, levels: [M, V]}
  - palace_has_any: [thien_khoi, thien_viet]
  - tam_phuong_has_all: [thien_khoi, thien_viet]
tests:
- {expect: true, at: suu, stars: {suu: ['vu_khuc:M', 'tham_lang:M', thien_khoi], mui: [thien_viet]}}
- {expect: false, at: suu, stars: {suu: ['vu_khuc:M', 'tham_lang:M', thien_khoi]}, note: thiếu Thiên Việt}
- {expect: false, at: mao, stars: {mao: ['vu_khuc:D', 'that_sat:H', thien_khoi], mui: [thien_viet]}, note: Vũ Khúc chỉ đắc}
---
**Tính chất:** Vũ Khúc miếu vượng ở Quan Lộc là người làm việc cứng rắn, giỏi quản lý tiền và việc. Thiên Khôi, Thiên Việt là hai sao quý nhân, cơ hội được cất nhắc. Sách gọi tổ hợp này là người vừa có tài vừa có chức: giỏi kiếm tiền mà cũng được giao quyền.

**Biểu hiện:** Sự nghiệp hay đi lên nhờ được cấp trên hoặc người có vị thế để mắt, giới thiệu đúng lúc. Hợp vị trí quản lý tài chính, ngân sách, kiểm soát, điều hành doanh nghiệp, hoặc làm ở cơ quan có quy củ. Thường được tin tưởng giao giữ tiền, giữ việc quan trọng; thăng tiến theo năng lực thực chứ không chỉ nhờ quan hệ.

**Cần lưu ý:** Vũ Khúc cương, Khôi Việt lại cho danh, nên dễ bị cho là cứng nhắc hay kiêu: nên ghi nhận công người dưới quyền. Giữ minh bạch tiền bạc chung để giữ uy tín lâu. Có thêm Hóa Quyền, Hóa Lộc thì vị trí vững; gặp Kình Dương, Đà La thì đường thăng tiến có lúc bị chặn, cần kiên nhẫn.

---
key: to_hop.thien_luong_ta_huu.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (hội Xương Khúc, Tả Hữu quyền vị lớn), tr.70 (bài ca: Tả Hữu Khúc Xương hội hợp thì phú quý; gặp Cơ Nhật Xương Tả Hữu ở Tý Ngọ Dần Thân hiển đạt); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', ta_phu], tuat: [huu_bat]}}
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M'], dan: [ta_phu], ty: [huu_bat]}, note: Tả Hữu cùng chiếu về}
- {expect: false, at: thin, stars: {thin: ['thien_luong:M', 'thien_co:B', ta_phu]}, note: thiếu Hữu Bật}
---
**Tính chất:** Thiên Lương là sao che chở, thích đứng ra lo cho người khác. Tả Phù, Hữu Bật là hai sao phụ tá: có đủ cả hai hội về thì người che chở lại được người khác đỡ lưng. Sách xếp Thiên Lương gặp Tả Hữu (nhất là có thêm Văn Xương, Văn Khúc) vào thế có quyền vị, phú quý; ở Tý, Ngọ, Dần, Thân có thêm Thiên Cơ, Thái Dương thì càng hiển đạt.

**Biểu hiện:** Có uy tín tự nhiên trong tập thể, được tin giao vai trò điều phối, đứng đầu nhóm, làm trưởng bộ phận. Xung quanh có người tài giỏi sẵn lòng phụ giúp, nên làm việc lớn mà không đơn độc. Hay được mời làm cầu nối, hòa giải; bạn bè, đồng nghiệp gặp chuyện thường tìm đến. Thiên Lương hãm thì vẫn có người giúp nhưng là giúp việc vặt, khó thành thế lực.

**Cần lưu ý:** Nên chủ động xây dựng đội ngũ và phân quyền rõ, đừng ôm hết việc vì thói che chở. Ghi nhận công của người phụ giúp để giữ họ lâu dài. Gặp Địa Không, Địa Kiếp hoặc Kình Dương, Đà La thì người giúp đến rồi đi, nên chọn kỹ người thân tín.

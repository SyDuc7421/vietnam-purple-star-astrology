---
key: to_hop.thien_tuong_ta_huu.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.35 (Thiên Tướng được Tả Hữu hộ vệ nắm quyền lớn, hội Tả Hữu Xương Khúc vị đến công khanh), tr.36 (Hữu Bật đi cùng Thiên Tướng phúc đến); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_tuong
  - palace_has_any: [ta_phu, huu_bat]
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: ti, stars: {ti: ['thien_tuong:D', huu_bat], dau: [ta_phu]}}
- {expect: true, at: thin, stars: {thin: ['thien_tuong:V', tu_vi, ta_phu, huu_bat]}, note: Tả Hữu đồng cung}
- {expect: false, at: ti, stars: {ti: ['thien_tuong:D', huu_bat]}, note: thiếu Tả Phù}
---
**Tính chất:** Thiên Tướng là sao "ấn", giỏi giữ việc, giữ lời, nhưng bản chất là sao phò tá nên cần người đỡ hai bên mới phát hết sức. Tả Phù, Hữu Bật là cặp trợ lực đúng nghĩa: sách cho Thiên Tướng được Tả Hữu hộ vệ thì nắm được quyền lớn, và riêng Hữu Bật đi cùng Thiên Tướng là điềm phúc. Thiên Tướng đứng một mình (Sửu, Mùi, Tỵ, Hợi, Mão, Dậu) càng cần cặp sao này; miếu vượng thì cái tốt rõ và bền hơn. Khi Thiên Tướng hãm thì mức này giảm, vì sách cho Thiên Tướng hãm dễ thành bại thất thường.

**Biểu hiện:** Đi đâu cũng có người sẵn lòng giúp, giới thiệu, làm chứng cho mình; được tin giao việc điều phối, giữ con dấu, giữ quỹ, đứng giữa hòa giải. Hợp vai trò quản lý cần sự tín nhiệm của nhiều phía hơn là vai trò cá nhân đơn độc. Bạn bè, đồng nghiệp lâu năm là vốn quý; nhiều cơ hội đến qua người quen hơn là tự tìm. Tính hay bênh người yếu được đáp lại: giúp ai thì sau này người ấy quay lại giúp mình.

**Cần lưu ý:** Dựa vào người nhiều thì dễ ngại tự quyết, nên tập đứng tên chịu trách nhiệm những việc mình làm được. Giữ chữ tín với những người đã nâng đỡ. Có thêm Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt hội về thì càng hanh thông; gặp Địa Không, Địa Kiếp thì sự giúp đỡ hay đến muộn hoặc nửa chừng.

---
key: to_hop.liem_trinh_loc_ton.tai_bach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.29 (Liêm Trinh đắc địa gặp Lộc Tồn thì phú quý); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: liem_trinh
  - brightness_in: {star: liem_trinh, levels: [M, V, D]}
  - tam_phuong_has_any: [loc_ton]
tests:
- {expect: true, at: suu, stars: {suu: ['liem_trinh:D', that_sat], ti: [loc_ton]}}
- {expect: false, at: suu, stars: {suu: ['liem_trinh:D', that_sat]}, note: thiếu Lộc Tồn}
---
**Tính chất:** Ở Tài Bạch, Liêm Trinh đắc địa chủ kiếm tiền bằng năng lực và sự quyết đoán; Lộc Tồn chủ giữ của, tích dần. Sách cho Liêm Trinh đắc địa gặp Lộc Tồn là được phú: tiền đến không ồ ạt nhưng đều và đọng lại.

**Biểu hiện:** Thu nhập ổn định từ lương, chức vụ hoặc một nghề chắc tay; ít khi nhờ may rủi. Có thói quen để dành, mua tài sản thật có giá trị lâu dài hơn là chơi các khoản rủi ro. Quản lý tiền chặt, ghi chép rõ, tiền chung tiền riêng tách bạch. Cùng Thất Sát (Sửu, Mùi) thì kiếm tiền vất vả lúc đầu rồi tích được; cùng Thiên Tướng (Tý, Ngọ) thì dư dả, tiêu xài thoải mái mà vẫn còn.

**Cần lưu ý:** Lộc Tồn bị Kình Dương, Đà La kẹp hai bên nên dễ có người dòm ngó, nhờ vả hay tranh phần; cẩn trọng khi cho vay, bảo lãnh. Đừng vì sợ mất mà bỏ lỡ việc cần đầu tư cho bản thân. Gặp thêm Địa Không, Địa Kiếp hay Đại Hao, Tiểu Hao thì phần tích lũy dễ rò rỉ, nên giữ khoản dự phòng.

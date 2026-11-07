---
key: to_hop.chung_song_hao.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (phú nôm: Song Hao hội ở Tài Bạch: tán nhiều tụ ít); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {"expect": true, "at": "ty", "stars": {"ty": ["dai_hao"], "than": ["tieu_hao"]}}
- {"expect": false, "at": "ty", "stars": {"ty": ["dai_hao"]}}
---
**Tính chất:** Phú nôm cho Đại Hao, Tiểu Hao hội ở Tài Bạch là tán nhiều tụ ít. Ở đây xét có một sao trong cung và sao kia trong tam phương. Hai sao làm tiền chảy đi theo những khoản nhỏ và khoản lớn.

**Biểu hiện:** Chi tiêu vượt dự tính, hay có khoản phát sinh, mua sắm theo cảm hứng. Có thu nhập tốt mà khó thấy số dư tăng.

**Cần lưu ý:** Nên ghi chép chi tiêu vài tháng để biết tiền đi đâu, và đặt hạn mức cho từng khoản. Tách riêng tài khoản chi và tài khoản giữ.

---
key: to_hop.vu_khuc_pha_quan.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Vũ Khúc cùng Phá Quân ở Tài Bạch: đông lai tây khứ, tiền vào tay phải ra tay trái), tr.81 (Phá Quân cùng Vũ Khúc ở Tỵ Hợi: tiền vào cửa đông ra cửa tây); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has_all: [vu_khuc, pha_quan]
tests:
- {"expect": true, "at": "ti", "stars": {"ti": ["vu_khuc:B", "pha_quan:H"]}}
- {"expect": false, "at": "ti", "stars": {"ti": ["pha_quan:H"]}}
---
**Tính chất:** Cả hai dòng sao đều nói tiền vào rồi ra ngay. Cặp này ở Tỵ, Hợi thì Vũ Khúc bình, Phá Quân hãm, nên dù kiếm được cũng khó đọng lại.

**Biểu hiện:** Có tiền rồi dùng vào việc mới, sửa chữa, giúp người, trả nợ cũ. Thu nhập không thấp nhưng cuối kỳ ít còn. Hay có những khoản chi lớn đột ngột.

**Cần lưu ý:** Nên tự động trích một phần thu nhập ngay khi có tiền và để nơi khó rút. Trước khi chi khoản lớn, để qua vài ngày rồi quyết định.

---
key: to_hop.thien_luong_thanh_long.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (Thiên Lương gặp Thanh Long có tin vui); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: thien_luong
  - tam_phuong_has_any: [thanh_long]
tests:
- {expect: true, at: suu, stars: {suu: ['thien_luong:V', thanh_long]}}
- {expect: true, at: suu, stars: {suu: ['thien_luong:V'], dau: [thanh_long]}, note: Thanh Long ở tam hợp}
- {expect: false, at: suu, stars: {suu: ['thien_luong:V'], dan: [thanh_long]}, note: Thanh Long ngoài tam phương}
---
**Tính chất:** Thanh Long là sao vui, chủ tin mừng, sự hanh thông (theo thông lệ còn gắn với cơ hội, giấy tờ thuận lợi). Thiên Lương là sao che chở, ít bị tai họa. Sách cho Thiên Lương gặp Thanh Long thì có tin vui: phần phúc của Thiên Lương được Thanh Long làm cho hiện ra thành việc cụ thể.

**Biểu hiện:** Hay gặp dịp may đúng lúc: được báo tin trúng tuyển, được đề bạt, được giới thiệu việc, chuyện gia đình có tin vui (cưới hỏi, thêm người). Việc giấy tờ, thủ tục thường trôi chảy hơn người. Tâm tính lạc quan, dễ mang lại không khí dễ chịu cho người quanh mình, nên cũng hay được người khác chia sẻ cơ hội.

**Cần lưu ý:** Tin vui đến nhưng vẫn cần tự chuẩn bị để nắm được cơ hội; đừng chủ quan chờ may mắn. Thanh Long hợp với Hóa Khoa, Văn Xương, Văn Khúc: gặp thêm thì tin mừng thường về học hành, danh tiếng. Gặp Đại Hao, Tiểu Hao hoặc Hóa Kỵ thì niềm vui hay kèm chi phí hoặc phiền toái nhỏ, nên tính trước.

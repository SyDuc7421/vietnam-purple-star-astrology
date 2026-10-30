---
key: to_hop.vu_khuc_xuong_hoac_khuc.tu_tuc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.167 (Vũ gặp Xương hoặc Khúc ở cung Tử Tức sinh con xinh đẹp); phần còn lại theo thông lệ']
scope: tu_tuc
when:
  all:
  - palace_has: vu_khuc
  - palace_has_any: [van_xuong, van_khuc]
tests:
- {expect: true, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M', van_xuong]}}
- {expect: false, at: ngo, stars: {ngo: ['vu_khuc:V', 'thien_phu:M'], tuat: [van_xuong]}, note: Văn Xương chỉ ở tam hợp}
---
**Tính chất:** Vũ Khúc ở Tử Tức chủ con cứng cỏi, tự lập. Có Văn Xương hoặc Văn Khúc đồng cung, sách cho là con có dung mạo ưa nhìn, hơn người. Sao văn làm mềm cái cứng của Vũ Khúc, nên con vừa có cá tính vừa có nét thanh nhã.

**Biểu hiện:** Con sáng sủa, học được, thường có năng khiếu chữ nghĩa, nghệ thuật hoặc trình bày. Tính con quyết đoán nhưng biết cư xử, dễ được thầy cô, bạn bè quý. Quan hệ cha mẹ và con cởi mở hơn so với Vũ Khúc đứng riêng: con chịu chia sẻ, chịu nghe góp ý khi được giải thích có lý.

**Cần lưu ý:** Con nhiều năng khiếu thì nên giúp con chọn hướng theo sở thích thật, tránh ép theo kỳ vọng của cha mẹ. Sách nói gặp Địa Không, Linh Tinh, Hỏa Tinh thì tốt giảm đi nhiều; khi đó cần kiên nhẫn hơn trong việc dạy con.

---
key: to_hop.liem_trinh_song_hao.menh
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.163 (Liêm Trinh với Song Hao ngồi ở Tài, Mệnh thì phá tan tổ nghiệp); phần còn lại theo thông lệ']
scope: menh
when:
  all:
  - palace_has: liem_trinh
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {expect: true, at: ngo, stars: {ngo: ['liem_trinh:V', thien_tuong, dai_hao], ty: [tieu_hao]}}
- {expect: false, at: ngo, stars: {ngo: ['liem_trinh:V', thien_tuong], ty: [tieu_hao]}, note: Song Hao không có sao nào trong cung}
---
**Tính chất:** Đại Hao, Tiểu Hao luôn đứng đối nhau; một sao vào Mệnh thì sao kia chiếu thẳng. Liêm Trinh vốn ưa làm lớn, dám chi, lại gặp Song Hao (tiêu tán) thì sách cho là phá tan tổ nghiệp: của cha ông để lại khó giữ, tiền tự làm ra cũng hay chảy đi.

**Biểu hiện:** Tiêu tiền theo cảm hứng và thể diện: mời khách, sắm đồ, giúp bạn bè, đầu tư theo phong trào. Ít khi giữ được một khoản lớn lâu dài; có tiền thì nghĩ ngay việc dùng. Có xu hướng bán bớt tài sản gia đình để làm vốn hoặc trả nợ. Tính hào phóng được lòng người nhưng lúc cần thì lại thiếu. Cùng Tham Lang (Tỵ, Hợi) thì dễ hao vào ăn chơi; cùng Phá Quân (Mão, Dậu) thì hao vì đổi nghề, làm lại.

**Cần lưu ý:** Tách riêng một khoản tiết kiệm tự động, không đụng vào. Cân nhắc kỹ trước khi bán tài sản của gia đình hay đứng ra bảo lãnh. Lập ngân sách đơn giản và theo dõi chi tiêu hằng tháng. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì giữ được phần nào; thêm Địa Không, Địa Kiếp thì hao càng nhanh.

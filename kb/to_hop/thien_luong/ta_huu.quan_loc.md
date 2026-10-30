---
key: to_hop.thien_luong_ta_huu.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Lương miếu ở Ngọ hội Tả Hữu, Khôi Việt là tài văn võ), tr.70 (Tả Hữu Khúc Xương hội thì làm quan phú quý); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_luong
  - brightness_in: {star: thien_luong, levels: [M]}
  - tam_phuong_has_all: [ta_phu, huu_bat]
tests:
- {expect: true, at: ngo, stars: {ngo: ['thien_luong:M'], dan: [ta_phu], ty: [huu_bat]}}
- {expect: false, at: ngo, stars: {ngo: ['thien_luong:M'], dan: [ta_phu]}, note: thiếu Hữu Bật}
- {expect: false, at: dan, stars: {dan: ['thien_luong:V', 'thien_dong:M'], ngo: [ta_phu], than: [huu_bat]}, note: Thiên Lương vượng, không miếu}
---
**Tính chất:** Thiên Lương miếu (Ngọ, Thìn, Tuất) ở Quan Lộc đã là sự nghiệp đứng đắn, có uy tín. Tả Phù, Hữu Bật cùng hội về là có người phụ tá đắc lực; sách cho Thiên Lương miếu ở Ngọ được Tả Hữu (hoặc Khôi Việt) là người tài cả văn lẫn võ, gánh được việc lớn.

**Biểu hiện:** Làm tốt vai trò quản lý, điều hành, giám sát: vừa có chuyên môn, vừa biết dùng người. Dễ được giao lập nhóm, dẫn dự án, đứng đầu đơn vị; cấp dưới và đồng nghiệp sẵn lòng hợp tác vì tin vào sự công tâm. Sự nghiệp đi lên đều, ít đột biến, vị trí càng về sau càng vững. Hợp hành chính, quản trị, pháp chế, giáo dục, tổ chức sự kiện, những việc cần phối hợp nhiều người.

**Cần lưu ý:** Nên giao việc rõ ràng và để người phụ tá có không gian, tránh tự làm thay vì thói lo cho người. Ghi nhận công lao tập thể để giữ đội ngũ. Gặp Địa Không, Địa Kiếp, Kình Dương, Đà La thì người giúp dễ đổi lòng hoặc rời đi, nên giữ quy trình minh bạch thay vì dựa hoàn toàn vào tình cảm.

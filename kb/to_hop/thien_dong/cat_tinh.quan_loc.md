---
key: to_hop.thien_dong_cat_tinh.quan_loc
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Đồng ở Quan Lộc hội Tả Hữu, Xương Khúc, Khôi Việt càng hay); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_dong
  - any:
    - all:
      - palace_has_any: [ta_phu, huu_bat]
      - tam_phuong_has_all: [ta_phu, huu_bat]
    - all:
      - palace_has_any: [van_xuong, van_khuc]
      - tam_phuong_has_all: [van_xuong, van_khuc]
    - all:
      - palace_has_any: [thien_khoi, thien_viet]
      - tam_phuong_has_all: [thien_khoi, thien_viet]
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_dong:M', van_xuong], mao: [van_khuc]}}
- {expect: true, at: hoi, stars: {hoi: ['thien_dong:M', ta_phu], mao: [huu_bat]}, note: Tả Hữu}
- {expect: false, at: hoi, stars: {hoi: ['thien_dong:M', van_xuong], mao: [huu_bat]}, note: mỗi cặp chỉ có một sao}
---
**Tính chất:** Thiên Đồng ở Quan Lộc làm việc bằng sự hòa nhã, dễ hợp tác. Sách cho gặp các cặp cát tinh thì càng hay: Tả Phù, Hữu Bật là người trợ lực; Văn Xương, Văn Khúc là học vấn, khả năng viết, trình bày; Thiên Khôi, Thiên Việt là người trên nâng đỡ, cơ hội đến đúng lúc. Có một cặp đã tốt, càng nhiều cặp càng đủ; khi Thiên Đồng hãm thì cát tinh chủ yếu là đỡ, không làm việc thành dễ dàng.

**Biểu hiện:** Được giới thiệu việc, được cấp trên để mắt, thường có người kéo lên vị trí tốt mà không phải tranh. Hợp công việc văn phòng, giáo dục, truyền thông, hành chính, tư vấn, dịch vụ cần uy tín. Có Văn Xương, Văn Khúc thì dễ thăng tiến nhờ bằng cấp, chứng chỉ; có Thiên Khôi, Thiên Việt thì hay được giao việc quan trọng sớm hơn tuổi.

**Cần lưu ý:** Thuận lợi đến dễ nên đôi khi thiếu chủ động; nên tự đặt mốc phát triển cho mình. Trân trọng và giữ liên lạc với những người đã giúp. Gặp thêm Kình Dương, Đà La, Hóa Kỵ thì vẫn có quý nhân nhưng phải qua nhiều lần thử thách mới được việc.

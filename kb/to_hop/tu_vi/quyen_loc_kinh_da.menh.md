---
key: to_hop.tu_vi_quyen_loc_kinh_da.menh
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.22 (Tử Vi có Quyền Lộc gặp Dương Đà), tr.159 (Đế ngộ hung đồ); phần còn lại theo thông lệ']
book_notes:
- 'tr.22: Tử Vi có Quyền Lộc mà gặp Dương Đà, sách cho là sang quý nhưng tâm bất chính.'
- 'tr.159: Tử Vi thủ Mệnh hội Khoa Quyền Lộc mà gặp Kình Đà, Kỵ, Kiếp, sách gọi là người tâm thuật bất chính.'
scope: menh
when:
  all:
  - palace_has: tu_vi
  - tam_phuong_has_all: [hoa_quyen, hoa_loc]
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - tam_phuong_has_all: [kinh_duong, da_la]
tests:
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', hoa_quyen, kinh_duong], tuat: [hoa_loc]}}
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', hoa_loc, hoa_quyen], dan: [kinh_duong], ty: [da_la]}, note: Kình Đà hội ở tam phương}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', hoa_quyen, kinh_duong]}, note: thiếu Hóa Lộc}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', hoa_quyen, hoa_loc], than: [kinh_duong]}, note: Kình Dương ở ngoài tam phương}
---
**Tính chất:** Hóa Quyền, Hóa Lộc cho Tử Vi thực quyền và lộc; Kình Dương, Đà La thêm sự sắc, gắt và tính toán. Sách cho là vẫn đạt được địa vị, tiền bạc, nhưng cách đạt dễ lệch khỏi chuẩn mực: được việc mà lòng không ngay.

**Biểu hiện:** Có năng lực nắm việc, kiếm tiền, đứng ra điều hành. Hay nóng vội, muốn kết quả nhanh nên dễ đi đường tắt, dùng mánh, lách quy định. Với người dưới thì cứng rắn, dễ bị cho là lấn quyền, thiếu công bằng. Thành công đến nhưng tiếng không trọn; quanh quyền lợi hay có khiếu nại, tranh chấp, người bất mãn. Đà La nặng hơn thì làm việc kín, ít minh bạch; Kình Dương nặng hơn thì lộ, va chạm thẳng.

**Cần lưu ý:** Nên đặt nguyên tắc minh bạch trong tiền bạc, chứng từ; tìm hiểu kỹ trước khi ký kết, nhất là việc liên quan quyền hạn. Giữ chữ tín với cấp dưới giúp quyền bền hơn. Hóa Khoa, Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì giữ được danh; thêm Địa Không, Địa Kiếp hoặc Hóa Kỵ thì dễ mang tiếng hơn.

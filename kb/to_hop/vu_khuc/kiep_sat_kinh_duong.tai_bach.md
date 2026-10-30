---
key: to_hop.vu_khuc_kiep_sat_kinh_duong.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc đi cùng Kiếp Sát gặp Kình Dương, vì ham tiền mà vất vả); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has_all: [vu_khuc, kiep_sat]
  - tam_phuong_has_any: [kinh_duong]
tests:
- {expect: true, at: than, stars: {than: ['vu_khuc:V', 'thien_tuong:M', kiep_sat], ty: [kinh_duong]}}
- {expect: false, at: than, stars: {than: ['vu_khuc:V', 'thien_tuong:M', kiep_sat]}, note: thiếu Kình Dương}
---
**Tính chất:** Vũ Khúc ở Tài Bạch chủ tiền; Kiếp Sát là sao cướp đoạt, hao hụt; Kình Dương là sự giành giật. Sách tả tổ hợp này là người vì ham tiền mà vất vả quanh năm: tiền có, nhưng phải đổi bằng sức lực và căng thẳng.

**Biểu hiện:** Làm nhiều việc cùng lúc, tăng ca, chạy theo đơn hàng, ít khi cho mình nghỉ. Môi trường kiếm tiền nhiều cạnh tranh, phải giành phần, dễ bị chiếm công hay mất mối vào tay người khác. Có lúc mất tiền vì bị lừa hoặc bị người ta lấy phần, nên càng cố bù lại.

**Cần lưu ý:** Nên đặt giới hạn cho công việc, giữ sức khỏe làm vốn. Cẩn thận với đối tác lạ, kiểm tra kỹ trước khi giao tiền hoặc hàng. Có Lộc Tồn, Hóa Lộc thì công sức được đền đáp xứng hơn; gặp thêm Địa Kiếp, Đại Hao thì hao hụt tăng, nên thu hẹp rủi ro.

---
key: to_hop.liem_trinh_song_hao.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.80 (Liêm Trinh ở Tài Bạch bị Song Hao, Không Kiếp thường phá nghiệp), tr.163 (Liêm Trinh với Song Hao ngồi ở Tài, Mệnh thì phá tan tổ nghiệp); phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: liem_trinh
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {expect: true, at: dan, stars: {dan: ['liem_trinh:V', tieu_hao], than: [dai_hao]}}
- {expect: false, at: dan, stars: {dan: ['liem_trinh:V', tieu_hao]}, note: thiếu Đại Hao}
---
**Tính chất:** Ở Tài Bạch, Liêm Trinh chủ kiếm tiền bằng sự quyết đoán, dám làm. Đại Hao, Tiểu Hao đối nhau cùng chiếu vào cung tiền thì sách nói hai lần (Tài Bạch và bài phú nôm): dễ phá nghiệp. Tiền vào không ít, nhưng lỗ hổng chi tiêu và thất thoát lớn hơn.

**Biểu hiện:** Dòng tiền như cái thùng thủng: lương, lãi về rồi đi vào chi phí phát sinh, sửa chữa, khoản phạt, hàng tồn, nợ khó đòi. Kinh doanh hay mở rộng nhanh rồi phải thu hẹp, vốn mắc vào hàng hóa, máy móc. Hay chi cho quan hệ, thể diện. Liêm Trinh miếu vượng (Dần, Thân, Tý, Ngọ) thì còn gỡ lại được; hãm thì hao kéo dài.

**Cần lưu ý:** Kiểm soát chi phí cố định, rà soát định kỳ các khoản đang chảy ra. Giữ khoản dự phòng riêng, không dồn hết vốn vào một chỗ. Cẩn trọng khi cho vay, bán chịu, góp vốn với người chưa rõ. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì bớt hao; thêm Địa Không, Địa Kiếp thì sách cho là dễ phá nghiệp hơn nữa.

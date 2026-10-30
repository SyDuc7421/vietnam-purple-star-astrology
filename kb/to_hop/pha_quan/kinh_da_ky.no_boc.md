---
key: to_hop.pha_quan_kinh_da_ky.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.88 (phú nôm cung Nô Bộc: Dương Đà, Kỵ, Phá hãm thì bạn bè tôi tớ đảo điên; Phá Quân hãm ở Nô Bộc chiêu oán bội chủ); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - palace_has: pha_quan
  - brightness_in: {star: pha_quan, levels: [H]}
  - tam_phuong_has_any: [kinh_duong, da_la]
  - tam_phuong_has_any: [hoa_ky]
tests:
- {expect: true, at: hoi, stars: {hoi: ['pha_quan:H', 'vu_khuc:B', hoa_ky], mao: [kinh_duong]}}
- {expect: false, at: hoi, stars: {hoi: ['pha_quan:H', 'vu_khuc:B'], mao: [kinh_duong]}, note: thiếu Hóa Kỵ}
- {expect: false, at: ngo, stars: {ngo: ['pha_quan:M', hoa_ky], tuat: [da_la]}, note: Phá Quân miếu}
---
**Tính chất:** Phá Quân hãm ở Nô Bộc vốn chủ người dưới, bạn bè dễ sinh oán, quay lưng. Thêm Kình Dương hoặc Đà La (va chạm, ngấm ngầm) và Hóa Kỵ (thị phi, hiểu lầm), phú nôm cho là bạn bè, người giúp việc đảo điên khó lường: hôm nay thân, mai đã trở mặt.

**Biểu hiện:** Nhân viên, cộng sự hay đến rồi đi, có người rời đi mang theo khách hàng hoặc bí mật công việc. Bạn bè dễ nói sau lưng, chuyện riêng bị lộ ra ngoài. Giúp người mà bị trách, cho vay khó đòi. Làm việc nhóm hay vướng tranh cãi về công sức, quyền lợi.

**Cần lưu ý:** Nên chọn người ít mà kỹ, giao việc có văn bản rõ ràng; giữ thông tin quan trọng trong tay mình. Cân nhắc kỹ khi cho bạn bè vay tiền hay đứng tên giúp. Khi có mâu thuẫn nên giải quyết sớm, đừng để thành oán. Có Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật, Hóa Khoa hội về thì có người tốt bên cạnh; thêm Địa Không, Địa Kiếp, Hỏa Tinh, Linh Tinh thì càng nên thận trọng.

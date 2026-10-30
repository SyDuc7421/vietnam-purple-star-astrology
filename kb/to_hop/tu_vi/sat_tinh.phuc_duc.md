---
key: to_hop.tu_vi_sat_tinh.phuc_duc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.83 (Tử Vi ở Phúc Đức gặp Dương Đà, Linh Hỏa, Không Kiếp: phúc phận kém); phần còn lại theo thông lệ']
scope: phuc_duc
when:
  all:
  - palace_has: tu_vi
  - any:
    - any:
      - palace_has_any: [kinh_duong, da_la]
      - tam_phuong_has_all: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
    - all:
      - palace_has_any: [dia_khong, dia_kiep]
      - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: ty, stars: {ty: ['tu_vi:V', kinh_duong]}}
- {expect: true, at: ty, stars: {ty: ['tu_vi:V', linh_tinh], than: [hoa_tinh]}, note: Hỏa Linh}
- {expect: false, at: ty, stars: {ty: ['tu_vi:V'], than: [hoa_tinh, linh_tinh]}, note: Hỏa Linh đều ở ngoài cung}
---
**Tính chất:** Phúc Đức là đời sống tinh thần, sự an trong lòng và phúc của dòng họ. Tử Vi ở đây vốn cho hưởng phúc an lạc. Sách cho gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì phúc phận kém: điều kiện có mà cái an bị quấy.

**Biểu hiện:** Bên ngoài trông vững vàng, bên trong hay lo nghĩ, khó buông việc, nghỉ mà đầu vẫn chạy. Có điều kiện hưởng thụ nhưng ít khi trọn vui. Dòng họ có người tài, có danh nhưng ít gắn kết, việc chung của họ hàng hay có tranh cãi. Kình Dương, Đà La thì lo dai, ôm chuyện cũ; Hỏa Tinh, Linh Tinh thì bồn chồn, nóng ruột; Địa Không, Địa Kiếp thì có lúc thấy trống trải, tìm đến tâm linh.

**Cần lưu ý:** Tập thói quen thư giãn, vận động đều, giữ giấc ngủ; tham gia việc thiện, sinh hoạt tinh thần lành mạnh giúp lòng nhẹ hơn. Nếu mất ngủ, căng thẳng kéo dài nên tìm người tư vấn. Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt, Lộc Tồn hội về thì phúc được giữ lại phần lớn.

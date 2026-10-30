---
key: to_hop.tu_vi_sat_tinh.thien_di
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.77 (Tử Vi ở Thiên Di bị Dương Đà, Hỏa Linh, Không Kiếp: ra ngoài bất an); phần còn lại theo thông lệ']
scope: thien_di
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
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', kinh_duong]}}
- {expect: true, at: ngo, stars: {ngo: ['tu_vi:M', dia_kiep], tuat: [dia_khong]}, note: Không Kiếp}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M', dia_kiep]}, note: thiếu Địa Không}
- {expect: false, at: ngo, stars: {ngo: ['tu_vi:M'], than: [kinh_duong]}, note: Kình Dương ở ngoài tam phương}
---
**Tính chất:** Sách cho Tử Vi ở Thiên Di bị Kình Dương, Đà La, Hỏa Tinh, Linh Tinh hoặc Địa Không, Địa Kiếp thì ra ngoài bất an. Uy của Tử Vi vẫn còn nên ra ngoài vẫn có vị thế, nhưng sát tinh làm môi trường bên ngoài nhiều trắc trở.

**Biểu hiện:** Đi lại, công tác xa hay trục trặc: lỡ chuyến, vướng giấy tờ, hao tiền dọc đường. Môi trường bên ngoài cạnh tranh, dễ gặp người ganh, kẻ mượn uy tín mình. Chuyển chỗ ở, chỗ làm thường phải xoay xở nhiều hơn dự tính. Kình Dương, Đà La thì va chạm, chậm trễ; Hỏa Tinh, Linh Tinh thì nóng vội, xích mích bất ngờ; Địa Không, Địa Kiếp thì hao tài, kế hoạch bên ngoài hụt.

**Cần lưu ý:** Lên kế hoạch đi lại kỹ, dự phòng thời gian và tiền; cẩn thận khi tham gia giao thông. Với người mới gặp nên kiểm chứng trước khi hợp tác, góp vốn. Có Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt hội về thì vẫn có người giúp gỡ khó.

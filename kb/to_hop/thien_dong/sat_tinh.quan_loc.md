---
key: to_hop.thien_dong_sat_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.79 (Thiên Đồng ở Quan Lộc văn võ đều có khả năng nhưng cần không gặp Dương Đà, Linh Hỏa); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_dong
  - any:
    - palace_has_any: [kinh_duong, da_la]
    - all:
      - palace_has_any: [hoa_tinh, linh_tinh]
      - tam_phuong_has_all: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M', kinh_duong]}}
- {expect: true, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M', linh_tinh], ngo: [hoa_tinh]}, note: Hỏa Linh}
- {expect: false, at: dan, stars: {dan: ['thien_dong:V', 'thien_luong:M', linh_tinh]}, note: thiếu Hỏa Tinh}
---
**Tính chất:** Sách cho Thiên Đồng ở Quan Lộc có khả năng cả văn lẫn võ, với một điều kiện: không gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh. Thiên Đồng làm việc bằng sự ôn hòa, khéo léo; bốn sát tinh mang vào sự va chạm, nóng vội, dây dưa, nên làm cái mạnh nhất của sao này mất tác dụng.

**Biểu hiện:** Công việc hay có xích mích với đồng nghiệp hoặc cấp trên, dù bản thân không muốn gây chuyện. Dự án dễ bị chậm, bị làm lại, hoặc bị người khác nhận phần công. Có giai đoạn phải đổi việc vì môi trường căng thẳng. Đi theo hướng kỹ thuật, chuyên môn độc lập thường ổn hơn hướng quản lý con người.

**Cần lưu ý:** Ghi nhận công việc bằng văn bản, email rõ ràng để tránh tranh cãi về sau. Khi bất đồng, nên bình tĩnh nói chuyện trực tiếp, không để dồn nén. Có Tả Phù, Hữu Bật, Văn Xương, Văn Khúc, Thiên Khôi, Thiên Việt hội về thì sức cản giảm nhiều; Thiên Đồng miếu vượng cũng chịu được sát tốt hơn.

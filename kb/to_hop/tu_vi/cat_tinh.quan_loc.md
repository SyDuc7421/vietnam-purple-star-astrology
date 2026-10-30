---
key: to_hop.tu_vi_cat_tinh.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.78 (Tử Vi miếu vượng ở Quan Lộc hội Xương Khúc, Tả Hữu, Khôi Việt); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: tu_vi
  - brightness_in: {star: tu_vi, levels: [M, V]}
  - count_at_least: {stars: [van_xuong, van_khuc, ta_phu, huu_bat, thien_khoi, thien_viet], min: 4, where: tam_phuong}
tests:
- {expect: true, at: thin, stars: {thin: ['tu_vi:V', 'thien_tuong:V', van_xuong, ta_phu], ty: [huu_bat], than: [thien_khoi]}}
- {expect: false, at: thin, stars: {thin: ['tu_vi:V', 'thien_tuong:V', van_xuong, ta_phu], ty: [huu_bat]}, note: chỉ có ba cát tinh}
- {expect: false, at: mao, stars: {mao: ['tu_vi:B', 'tham_lang:H', van_xuong, ta_phu], mui: [huu_bat], hoi: [thien_khoi]}, note: Tử Vi bình}
---
**Tính chất:** Sách cho Tử Vi miếu vượng ở Quan Lộc hội Văn Xương, Văn Khúc, Tả Phù, Hữu Bật, Thiên Khôi, Thiên Việt thì chức vị lớn. Mỗi cặp góp một phần: Xương Khúc cho học vấn, văn bằng; Tả Hữu cho người giúp việc; Khôi Việt cho quý nhân và cơ hội được đề bạt. Có từ bốn sao trở lên trong tam phương là thế mạnh.

**Biểu hiện:** Sự nghiệp đi theo con đường chính quy, được cất nhắc nhờ năng lực và người đỡ. Dễ được giao vị trí đứng đầu nhóm, đầu ngành, đại diện tổ chức; thi tuyển, xét chọn, bổ nhiệm thường thuận. Cấp dưới đắc lực, cấp trên tin dùng, đồng nghiệp nể. Hợp quản lý nhà nước, giáo dục, quản trị doanh nghiệp lớn.

**Cần lưu ý:** Nhiều trợ lực dễ sinh ỷ lại vào quan hệ; vẫn nên giữ chuyên môn sâu và tự mình nắm việc. Hóa Quyền, Hóa Khoa hội về thì càng vững. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh thì sách cho thành bình thường, nên giữ chừng mực khi tranh vị trí.

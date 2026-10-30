---
key: to_hop.thien_co_sat_tinh.no_boc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.87 (Thiên Cơ ở Nô Bộc bị Kình Đà, Linh Hỏa, Kiếp Không thì gặp toàn người phản phúc khó chơi); phần còn lại theo thông lệ']
scope: no_boc
when:
  all:
  - palace_has: thien_co
  - any:
    - palace_has_any: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep]
    - count_at_least: {stars: [kinh_duong, da_la, hoa_tinh, linh_tinh, dia_khong, dia_kiep], min: 2, where: tam_phuong}
tests:
- {expect: true, at: hoi, stars: {hoi: ['thien_co:B', da_la]}}
- {expect: true, at: hoi, stars: {hoi: ['thien_co:B'], mao: [dia_kiep], ti: [hoa_tinh]}, note: hai sát tinh chiếu về}
- {expect: false, at: hoi, stars: {hoi: ['thien_co:B'], mao: [dia_kiep]}, note: chỉ một sát tinh chiếu}
---
**Tính chất:** Thiên Cơ ở Nô Bộc là bạn bè, cộng sự lanh lợi nhưng hay đổi. Gặp Kình Dương, Đà La, Hỏa Tinh, Linh Tinh, Địa Không, Địa Kiếp thì sách cho là gặp toàn người phản phúc, khó chơi: cái khôn của người quanh mình quay sang tính toán cho riêng họ.

**Biểu hiện:** Người làm chung bề ngoài nhiệt tình, nhiều ý tưởng nhưng hay giữ phần lợi cho mình; có người học được cách làm rồi tách ra cạnh tranh, mang theo khách hàng hay bí quyết. Nhờ việc dễ bị làm nửa chừng, hứa rồi đổi. Bạn bè ăn chơi thì đông, lúc khó cần người giúp lại ít. Chuyện tiền bạc với bạn bè, cấp dưới dễ sinh mất lòng.

**Cần lưu ý:** Nên rõ ràng quyền lợi, trách nhiệm bằng văn bản ngay từ đầu; giữ quyền kiểm soát phần cốt lõi (tài khoản, khách hàng, công thức). Hạn chế cho bạn vay, góp vốn chung khi chưa hiểu người. Có Thiên Khôi, Thiên Việt, Tả Phù, Hữu Bật, Thiên Lương hội về thì vẫn có vài người tin được.

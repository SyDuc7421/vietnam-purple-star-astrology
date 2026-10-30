---
key: to_hop.pha_quan_khong_kiep.tai_bach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.81 (Phá Quân ở Tài Bạch bị Không Kiếp nghèo khổ), tr.166–167 (phú nôm cung Tài: Phá Quân, Song Hao, Kiếp Không); phần còn lại theo thông lệ']
book_notes:
- 'tr.81: Phá Quân ở Tài Bạch bị Dương Đà, Linh Hỏa, Không Kiếp, sách đoán nghèo khổ.'
scope: tai_bach
when:
  all:
  - palace_has: pha_quan
  - palace_has_any: [dia_khong, dia_kiep]
  - tam_phuong_has_all: [dia_khong, dia_kiep]
tests:
- {expect: true, at: mui, stars: {mui: ['pha_quan:V', 'tu_vi:V', dia_kiep], hoi: [dia_khong]}}
- {expect: false, at: mui, stars: {mui: ['pha_quan:V', 'tu_vi:V', dia_kiep]}, note: thiếu Địa Không}
---
**Tính chất:** Phá Quân ở Tài Bạch chủ hao; Địa Không, Địa Kiếp chủ mất mát bất ngờ, tiền rơi vào chỗ trống. Sách cho Phá Quân gặp hai sao này ở cung này là túng thiếu; phú nôm cung Tài còn nói Phá Quân gặp cả Đại Hao, Tiểu Hao lẫn Địa Không, Địa Kiếp thì dễ trắng tay. Đây là thế hao tài rõ nhất của Phá Quân.

**Biểu hiện:** Tiền mất theo kiểu không lường trước: bị lừa, mất cắp, khoản đầu tư biến mất, đối tác bỏ đi, kế hoạch đổ vỡ giữa chừng. Hay bị cuốn vào ý tưởng làm giàu nhanh, nghe hứa hẹn lớn. Có giai đoạn làm được nhiều mà cuối cùng không giữ lại gì. Dễ chi cho những thứ không cần, mua rồi bỏ.

**Cần lưu ý:** Cẩn trọng với lời mời gọi lợi nhuận cao, làm ăn qua mạng, góp vốn với người mới quen; xem kỹ giấy tờ trước khi chuyển tiền. Tách khoản dự phòng ra chỗ khó rút. Không nên bảo lãnh, cho vay số lớn. Có Lộc Tồn, Hóa Lộc, Thiên Phủ hội về thì đỡ; thêm Đại Hao, Tiểu Hao hay Kình Dương, Đà La thì càng nên giữ chặt.

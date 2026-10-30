---
key: to_hop.thien_luong_song_hao.quan_loc
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.36 (Thiên Lương gặp Đại Hao, Tiểu Hao thì mưu việc khó thành); phần còn lại theo thông lệ']
scope: quan_loc
when:
  all:
  - palace_has: thien_luong
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {expect: true, at: mui, stars: {mui: ['thien_luong:V', tieu_hao], suu: [dai_hao]}}
- {expect: false, at: mui, stars: {mui: ['thien_luong:V'], dan: [dai_hao], than: [tieu_hao]}, note: Đại Hao, Tiểu Hao ngoài tam phương}
---
**Tính chất:** Đại Hao, Tiểu Hao luôn đứng đối nhau, chủ hao tán, rò rỉ, tiêu phí. Thiên Lương ở Quan Lộc làm việc theo lối cẩn trọng, tính xa. Sách cho Thiên Lương gặp hai sao Hao thì mưu việc khó thành: kế hoạch hay mà sức lực, tiền bạc, thời gian bị rút dần trước khi tới đích.

**Biểu hiện:** Dự án hay kéo dài quá hạn, đội chi phí, phải làm lại nhiều lần. Ý tưởng tốt nhưng thiếu nguồn lực để theo đến cùng, hoặc bị người khác hưởng phần kết quả. Hay đổi hướng giữa chừng vì cân nhắc quá lâu. Công việc liên quan tiêu dùng, dịch vụ, trung gian, sửa chữa, cứu trợ lại hợp, vì ở đó "hao" là chính nghề. Thiên Lương miếu vượng thì vẫn thành việc nhưng tốn công hơn dự tính; hãm thì dễ bỏ dở.

**Cần lưu ý:** Nên chia việc lớn thành từng chặng nhỏ có mốc rõ, kiểm soát chi phí từng chặng. Đặt giới hạn thời gian cho việc cân nhắc. Chọn cộng sự bổ sung được phần thực thi. Có Lộc Tồn, Hóa Lộc, Hóa Quyền hội về thì nguồn lực đỡ hao; gặp thêm Địa Không, Địa Kiếp thì nên thận trọng hơn với các kế hoạch tốn vốn.

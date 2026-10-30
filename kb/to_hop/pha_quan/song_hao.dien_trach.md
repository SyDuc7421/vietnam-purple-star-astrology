---
key: to_hop.pha_quan_song_hao.dien_trach
version: 1
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.89 (Phá Quân ở Tý Ngọ tại Điền Trạch tổ nghiệp vinh xương nhưng kỵ Song Hao; phú nôm: Phá Quân ở Điền Trạch tán tài); phần còn lại theo thông lệ']
scope: dien_trach
when:
  all:
  - palace_has: pha_quan
  - branch_in: [ty, ngo]
  - palace_has_any: [dai_hao, tieu_hao]
  - tam_phuong_has_all: [dai_hao, tieu_hao]
tests:
- {expect: true, at: ty, stars: {ty: ['pha_quan:M', dai_hao], ngo: [tieu_hao]}}
- {expect: false, at: ty, stars: {ty: ['pha_quan:M']}, note: không có Song Hao}
- {expect: false, at: dan, stars: {dan: ['pha_quan:H', dai_hao], than: [tieu_hao]}, note: không ở Tý Ngọ}
---
**Tính chất:** Phá Quân ở Tý, Ngọ là miếu địa; tại Điền Trạch sách cho là nhà cửa, cơ nghiệp tổ tiên được hưng thịnh. Nhưng sách dặn riêng là kỵ Đại Hao, Tiểu Hao: Phá Quân vốn là sao hao, gặp thêm hai sao hao này thì cái thịnh dễ bị tiêu tán, của có mà khó giữ.

**Biểu hiện:** Có nền nhà cửa, đất đai từ gia đình hoặc tự mua được sớm, nhưng hay phải bán đi, chuyển đổi, cầm cố khi cần tiền. Chi phí cho nhà cửa lớn: sửa chữa, xây lại, đập đi làm mới liên tục. Có thể mua bán nhà đất nhiều lần mà cuối cùng không giữ lại được bao nhiêu. Việc phân chia tài sản trong nhà dễ tốn kém, kéo dài.

**Cần lưu ý:** Nên tính kỹ trước khi sửa, xây, đổi nhà; lập kế hoạch chi phí và xem kỹ giấy tờ nhà đất. Giữ ít nhất một tài sản ổn định, hạn chế đem nhà đất ra thế chấp cho việc rủi ro. Có Lộc Tồn, Hóa Lộc, Thiên Phủ, Tả Phù, Hữu Bật hội về thì giữ được hơn; thêm Địa Không, Địa Kiếp, Kình Dương, Đà La thì càng dễ hao.

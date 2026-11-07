---
key: to_hop.tham_lang_hoa_linh.tai_bach
version: 2
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.32 (Tham Lang đi với Hỏa Linh ở Mệnh hay Tài Bạch rất hay), tr.81 (Tham Lang ở Tài Bạch gặp Hỏa Tinh: trước ba mươi tuổi vất vả, sau mới hoạnh phát); chỉ cần một trong hai sao, đồng cung hoặc xung chiếu; phần còn lại theo thông lệ']
scope: tai_bach
when:
  all:
  - palace_has: tham_lang
  - any:
    - palace_has_any: [hoa_tinh, linh_tinh]
    - doi_cung_has_any: [hoa_tinh, linh_tinh]
tests:
- {expect: true, at: mui, stars: {mui: ['tham_lang:M', 'vu_khuc:M', 'hoa_tinh:H']}}
- {expect: true, at: ngo, stars: {ngo: ['tham_lang:V'], ty: ['linh_tinh:H']}, note: Linh Tinh xung chiếu}
- {expect: false, at: mui, stars: {mui: ['tham_lang:M', 'vu_khuc:M'], hoi: ['hoa_tinh:H']}, note: Hỏa Tinh chỉ ở tam hợp}
---
**Tính chất:** Tham Lang ở Tài Bạch vốn chủ tiền đến từ giao thiệp, cơ hội. Gặp Hỏa Tinh hoặc Linh Tinh thì thành thế phát tài bất ngờ: tiền vào theo từng đợt lớn, theo thời cơ hơn là theo đồng lương đều đặn. Sách nói rõ gặp Hỏa Tinh thì trước ba mươi tuổi vất vả, sau đó mới phát mạnh. Khi Tham Lang hãm, sách cho phần phát yếu đi nhiều và tiền khó giữ.

**Biểu hiện:** Thu nhập không đều: có giai đoạn chật vật, rồi gặp một cơ hội (một thương vụ, một dự án, một lần chuyển ngành) mà tiền tăng vọt. Hợp việc ăn hoa hồng, thưởng theo kết quả, buôn bán theo mùa, kinh doanh cần nhạy thời điểm. Cách tiêu cũng mạnh tay như cách kiếm: thấy lợi là xuống tiền, ít khi chờ đợi.

**Cần lưu ý:** Tiền đến theo đợt thì nên chia phần ngay: giữ một khoản dự phòng trước khi mở rộng, tránh dồn vốn vào việc may rủi. Xem kỹ giấy tờ khi góp vốn, cho vay. Gặp thêm Địa Không, Địa Kiếp hoặc Đại Hao, Tiểu Hao thì dễ phát rồi hao nhanh; có Lộc Tồn, Hóa Lộc thì giữ được lâu hơn.

---
key: to_hop.vu_khuc_tham_lang.tai_bach
version: 3
status: draft
sources: ['tự biên soạn — bản nháp do AI viết, chưa duyệt (docs/open-questions.md K1, K2)', 'tham khảo: Tử Vi Đẩu Số Toàn Thư (Hi Di Trần Đoàn, Vũ Tài Lục dịch), tr.27 (Vũ Khúc, Tham Lang ở Tài Bạch hoặc Điền Trạch hoạnh phát), tr.80 (cùng Tham Lang sau ba mươi tuổi mới phát), tr.163 (Vũ Tham ở Tài Bạch không gặp ác sát thì hoạnh tài); phần còn lại theo thông lệ', 'cách hiểu của tác giả, chờ chuyên gia xác nhận (docs/kb-todo.md)']
scope: tai_bach
when:
  all:
  - palace_has: vu_khuc
  - any:
    - palace_has: tham_lang
    - doi_cung_has_any: [tham_lang]
  - not:
      palace_has_any: [kinh_duong, da_la, dia_khong, dia_kiep]
tests:
- {expect: true, at: suu, stars: {suu: ['vu_khuc:M', 'tham_lang:M']}}
- {expect: true, at: thin, stars: {thin: ['vu_khuc:M'], tuat: ['tham_lang:V']}, note: Tham Lang xung chiếu}
- {expect: false, at: suu, stars: {suu: ['vu_khuc:M', 'tham_lang:M', dia_kiep]}, note: có Địa Kiếp đồng cung}
---
**Tính chất:** Vũ Khúc là sao tài, Tham Lang là sao ham muốn và cơ hội. Hai sao gặp nhau ở Tài Bạch (đồng cung Sửu, Mùi hoặc xung chiếu Thìn, Tuất), không bị Kình Dương, Đà La, Địa Không, Địa Kiếp, sách cho là hoạnh phát: có những lần được tiền lớn bất ngờ. Sách cũng nói thường sau ba mươi tuổi mới phát rõ.

**Biểu hiện:** Tuổi trẻ tiền bạc chật vật, phải tích lũy kinh nghiệm và vốn; sau đó gặp một vài cơ hội đúng lúc mà nhảy vọt. Hợp kinh doanh, đầu tư, nghề có hoa hồng hoặc thưởng theo kết quả. Nhạy với thời cơ, biết lúc nào nên dồn sức.

**Cần lưu ý:** Hoạnh phát thì cũng dễ hoạnh phá: được món lớn nên giữ lại một phần, đừng dồn hết vào lần sau. Tham Lang dễ đưa đến chi tiêu cho hưởng thụ, nên đặt ngân sách. Gặp Hỏa Tinh, Linh Tinh thì được mất đều gấp, nên giữ phần dự phòng; gặp Hóa Kỵ thì nên kiểm tra kỹ giấy tờ.

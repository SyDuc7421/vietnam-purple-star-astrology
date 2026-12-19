# Checklist verify rule cách cục

Verify bằng agent tuvi-expert (`.claude/agents/tuvi-expert.md`), chỉ báo cáo, không sửa rule. Chia đợt theo chủ đề, làm nối tiếp. Verdict: pass | revise. `status` rule giữ `draft` đến khi người duyệt.

- [x] 0. cu_nhat — pass sau sửa (`d3af63a`)
- [x] 1. Tử Phủ, Phủ Tướng: tu_phu_dong_cung, tu_phu_vu_tuong, phu_tuong_trieu_vien, phu_bat_cung_chu
- [x] 2. Sát Phá Tham, Tham Vũ: sat_pha_tham, that_sat_trieu_dau, tham_vu_dong_hanh, sinh_bat_phung_thoi
- [x] 3. Cơ Nguyệt Đồng Lương, Cự: co_nguyet_dong_luong, cu_co_mao_dau, luong_trung_hoa_cai, nguyet_lang_thien_mon
- [x] 4. Nhật Nguyệt (1): nhat_nguyet_tinh_minh, nhat_nguyet_chieu_bich, nhat_xuat_phu_tang, nguyet_sinh_thuong_hai
- [x] 5. Nhật Nguyệt (2): nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai, nhat_nguyet_tang_huy, nhat_sinh_co_ban
- [x] 6. Giáp cung cát: ta_huu_giap_menh, xuong_khuc_giap_menh, khoi_viet_giap_menh, minh_chau_xuat_hai
- [x] 7. Giáp cung sát: kinh_da_giap_menh, khong_kiep_giap_menh, hoa_linh_giap_menh, hinh_tu_hiep_an
- [x] 8. Lộc: song_loc, loc_ton_thu_menh, loc_ma_giao_tri, tai_loc_hiep_ma, loc_phung_luong_sat
- [x] 9. Tứ Hóa, sát thủ Mệnh: tam_hoa_lien_chau, hoa_ky_thu_menh, kinh_duong_thu_menh, ma_lac_khong_vong
- [x] 10. Văn tinh, tạp: linh_xuong_da_vu, van_que_van_hoa, thach_trung_an_ngoc, quan_than_khanh_hoi
- [x] 11. Mệnh Thân, Tuần Triệt: menh_vo_chinh_dieu, than_menh_dong_cung, tuan_triet_an_menh

## Kết quả

(điền sau mỗi đợt; mức: cao/vừa/nhỏ)

### Đợt 1 — 4/4 revise, đã sửa
Sửa xong (agent tự kiểm lại): lỗi "KB đảo vị trí sao" của phu_tuong_trieu_vien là báo cáo sai (KB đúng: Vũ+Phủ ở Tài Bạch, Tử Vi+Tướng ở Quan Lộc); tr.118 đúng, thêm tr.117; tr.27, tr.158, tr.45 đúng. Quyết định: giữ tu_phu_vu_tuong, ba rule chồng chỉ ghi chú. Còn mở: quan_than_khanh_hoi trùng phu_bat_cung_chu khi Tả Hữu đồng cung Mệnh (kiểm ở đợt 10).

Lỗi ban đầu:
- tu_phu_dong_cung: (vừa) thiếu modifier Tuần/Triệt, sách part-08 tr.160 "Tử Phủ đồng cung ... hiềm nội trở Triệt Tuần"; (vừa) 2 test, thiếu dương Thân, dương có modifier, âm chỉ Phủ, biên Phủ ở xung; (nhỏ) definition thiếu trang (tr.22, tr.160), sách tr.22 dòng 39 ghi Tỵ Hợi là lỗi sách.
- tu_phu_vu_tuong: (cao) sách không gọi tên cách này, definition không ghi nguồn, **cần người quyết giữ/bỏ**; (vừa) trùng tu_phu_dong_cung ở Dần/Thân; (vừa) 2 test; (nhỏ) KB dẫn tr.27 chưa xác minh.
- phu_tuong_trieu_vien: (cao) KB đảo vị trí sao: Tử Vi+Tướng ở Tài Bạch, Vũ+Phủ ở Quan Lộc (KB viết ngược); (vừa) KB dẫn tr.118 đúng là tr.117, nghĩa "con quý chồng hiền"; (vừa) test chỉ phủ Hóa Kỵ; (vừa) gap_ky, gap_tuan_triet không có căn cứ sách.
- phu_bat_cung_chu: (vừa) sách nói Tả Hữu chiếu/xung, rule `trine_has_all` gồm cả đồng cung; (vừa) 2 test; (nhỏ) thiếu `evidence`, KB dẫn tr.158, tr.45 chưa xác minh.
- **Cần người quyết:** giữ `tu_phu_vu_tuong`; gộp/tách 3 rule chồng ở Dần/Thân.

### Đợt 2 — 4/4 revise, đã sửa
Đã sửa theo quyết định người dùng. Chưa làm: raise Khôi Việt/Xương Khúc cho that_sat_trieu_dau (sách không rõ any/all); tách Tuần/Triệt trên Phá Quân của sat_pha_tham (cần primitive mới); Thiên Không của sinh_bat_phung_thoi (chỉ ghi chú).

Lỗi ban đầu:
- sat_pha_tham: (vừa) thiếu modifier Tuần/Triệt, sách part-03 tr.57 "Sát Phá Tham tối kị Triệt Tuần, Phá Quân gặp Triệt ít bị hại" (ngoại lệ cần primitive tách Tuần/Triệt); (vừa) test thiếu âm Mệnh khác, biên trine 2 sát, dương Lộc Tồn; (nhỏ) definition thiếu trang; KB dẫn tr.166 đúng là tr.167; KB gap_loc "tính hao" sách tr.40 viết "tính điên".
- that_sat_trieu_dau: (vừa) 2 test, modifier chưa được test; (vừa) KB thiếu câu cân bằng "Thất Sát chuyên ỷ Dương Linh" (tr.38, 39); (nhỏ) thiếu raise Khôi Việt/Xương Khúc (tr.153).
- tham_vu_dong_hanh: (cao) modifier lower đếm Hỏa/Linh là sát tinh, ngược sách: tr.165 "tứ mộ Hỏa Linh Tham Vũ có uy quyền, chớ ngộ Kình Dương", tr.153, phú Tham Lang. Đề xuất: bỏ hoa_tinh/linh_tinh khỏi lower, thêm raise cho Hỏa/Linh khi không có Kình Dương; (vừa) 2 test, modifier chưa test; (nhỏ) definition thiếu trang (tr.139, tr.32–33); KB book_notes tr.33 "cung Thân" dễ nhầm với chi Thân.
- sinh_bat_phung_thoi: (vừa) "Không Vong" tr.139 gồm Thiên Không, rule chỉ Tuần/Triệt; (vừa) test thiếu âm Mệnh không Liêm, âm Tuần ở cung khác, dương trine ≥ 3; (nhỏ) test Liêm Tham ở Dần là giả lập.
- **Cần người quyết:** tham_vu_dong_hanh bỏ Hỏa/Linh khỏi sát tinh + thêm raise (agent đề xuất có); sat_pha_tham thêm Tuần/Triệt (cần primitive?); sinh_bat_phung_thoi tính Thiên Không; that_sat_trieu_dau chồng sat_pha_tham ở Dần/Thân/Tý/Ngọ.

### Đợt 3 — 3 revise, 1 pass, đã sửa
Sửa theo mặc định thận trọng: không thêm primitive (can năm, ngày/đêm ghi "chưa mô hình hóa"), giữ ngưỡng chung, "gặp" = đồng cung. Thêm modifier khong_kiep_ky (co_nguyet_dong_luong) và cu_mon_hoa_ky (cu_co_mao_dau). Còn mở: raise Thái Dương + Khoa Quyền Lộc (tr.65), `khong_kiep_ky` xét cả xung chiếu là diễn giải.

Lỗi ban đầu:
- co_nguyet_dong_luong: (vừa) modifier lệch sách: tr.24 chỉ nêu Kiếp Không Hóa Kỵ, rule dùng ngưỡng 6 sát tinh; (vừa) 2 test, modifier chưa test; (nhỏ) KB nói raise Thái Dương + Khoa Quyền Lộc (tr.65) nhưng rule không có; definition thiếu trang (tr.24, 37, 154).
- cu_co_mao_dau: (vừa) thiếu test modifier, âm Sửu/Mùi (hạ cách tr.34); (vừa) sách đòi can Ất Tân Kỷ Bính (tr.34, 144), DSL chưa có primitive can năm; (nhỏ) KB tr.148 sách viết Thân, không phải Dậu (nghi chép sai); (nhỏ) KB nêu Hóa Quyền/Hóa Kỵ nhưng rule không có modifier.
- luong_trung_hoa_cai: (vừa) tr.143 "gặp Không Kiếp" rule chọn đồng cung, chưa ghi là diễn giải; (vừa) thiếu test (dia_khong, âm thiếu Lộc Tồn, âm không Không/Kiếp); (nhỏ) KB tr.46 "như bị hãm" chưa xác minh.
- nguyet_lang_thien_mon — pass: (nhỏ) thiếu test gap_sat, Đà La, biên; gap_sat và gap_kinh_da chồng hiệu ứng khi Kình+Đà đồng cung; ngưỡng 2/3 Khoa Quyền Lộc là quy ước; definition thiếu trang (tr.142).
- **Cần người quyết:** thêm primitive can năm sinh và sinh ngày/đêm không; giữ ngưỡng sát tinh chung (≥2/≥3) hay sát nghĩa sách (Không Kiếp Kỵ); luong_trung_hoa_cai "gặp" = đồng cung hay tam phương.

### Đợt 4 — 4/4 revise, đã sửa
Không có lỗi `when` mức cao; thiếu chủ yếu ở test, ghi trang, chồng cách. Sửa theo mặc định thận trọng (như đợt 3): giữ phạm vi, ghi chồng cách và diễn giải vào definition, giữ Tuần/Triệt Điền Trạch kèm nguồn phú nôm, ngày/đêm và can năm ghi "chưa mô hình hóa".

Lỗi ban đầu:
- nhat_nguyet_tinh_minh: (vừa) đọc rộng (tam phương, kể cả tọa Mệnh), khớp ~8% lá số, cả 12 chi Mệnh; tr.142 chỉ nói "chiếu sáng", tr.143 nói chiếu tốt hơn tọa; (vừa) chồng 100% với nhat_xuat_phu_tang (Mệnh Mão, Hợi) và nguyet_lang_thien_mon (Mệnh Hợi); (vừa) test đặt Nhật Thìn Nguyệt Thân (không thể có); (vừa) thiếu test âm Thái Dương hãm, thiếu một sao, gap_sat tam phương, biên 1 sát; (nhỏ) gap_kinh_duong và gap_sat chồng hiệu ứng; definition thiếu tr.143, 154.
- nhat_nguyet_chieu_bich: (vừa) definition thiếu tr.88, 89 (căn cứ "Thái Dương hãm thì giảm"); (vừa) Tuần/Triệt từ phú nôm tr.89, không phải Toàn Thư; (nhỏ) raise Tả Hữu, Quyền Lộc, Lộc Tồn đọc "cùng" thành tam phương; (vừa) thiếu test âm sai chi, gap_sat, Triệt, biên Thìn, test chưa ghi đắc tính.
- nhat_xuat_phu_tang: (vừa) chồng 100% với tinh_minh, gần "Nhật chiếu lôi môn" tr.154; (nhỏ) sinh ban ngày (tr.25), tuổi Canh Tân Ất (tr.154) chưa mô hình hóa; (vừa) thiếu test gap_sat, âm Nhật Mão xung chiếu Mệnh Dậu, modifier nhánh Mệnh Hợi, Tả Hữu tam phương; (nhỏ) test Khôi Mão Việt Hợi không thể có.
- nguyet_sinh_thuong_hai: (vừa) Tuần/Triệt như trên; (nhỏ) raise đọc "cùng" thành tam phương; definition thiếu tr.89, 31, 158; sách viết "sương hải" (nghi lỗi chép); (vừa) thiếu test gap_sat, Triệt, âm sai chi, biên xung chiếu.
- **Cần người quyết (để sau, đang giữ mặc định):** thu hẹp nhat_nguyet_tinh_minh về chiếu không tọa (tr.143); gộp tinh_minh / nhat_xuat_phu_tang / nguyet_lang_thien_mon; giữ hay bỏ Tuần/Triệt Điền Trạch (phú nôm); primitive ngày/đêm và can năm (chung với đợt 3).

### Đợt 5 — 4/4 revise, đã sửa
Sửa theo mặc định thận trọng: thêm modifier có nguồn trực tiếp (Hóa Lộc giải tr.66 cho nhat_nguyet_tang_huy, Thiên Hình/Hóa Kỵ đồng cung tr.40 cho nhat_sinh_co_ban), bỏ vế không bao giờ khớp, chưa thêm modifier sáng/hãm cho hai cách giáp. Quét 10.512 lá: Nhật Nguyệt chỉ giáp Mệnh Sửu/Mùi; Thái Âm luôn đứng trước Cự Môn hai cung (không bao giờ hội tam phương); Lộc Tồn không ở tứ mộ.

Lỗi ban đầu:
- nhat_nguyet_hiep_menh: (vừa) kb-todo §2 sai: DSL đo được sáng/hãm cung giáp (`star_at`, `in_palace` + `brightness_in`), vướng là sách tr.142 không nói; (vừa) 4 test, không đắc tính, test Nhật Nguyệt đồng cung Tý không thể có; (nhỏ) `gap_cat` có `loc_ton` không bao giờ ở Sửu/Mùi; "phải có sao tốt" đọc thành raise cát tinh là diễn giải; gap_sat căn cứ tr.157, 163; thiếu tr.155, chồng cách với hiep_tai, tham_vu_dong_hanh, sat_pha_tham.
- nhat_nguyet_hiep_tai: (vừa) test Lộc Tồn Sửu không thể có; (vừa) thiếu test âm Thiên Phủ giáp Nhật Nguyệt, gap_sat, Mệnh Mùi, Vũ ở tam phương; (vừa) KB ghi "chưa xét Lộc Mã" sai, câu Hóa Kỵ/Tuần/Triệt chưa xác minh trang; (nhỏ) thiếu tr.155, 26, 27, chồng 100% hiep_menh.
- nhat_nguyet_tang_huy: (vừa) definition sai: Thái Âm không bao giờ hội Cự Môn, vế Thái Âm chết; (vừa) test 2 (Nhật Tuất V), test 7 không thể có; (vừa) thiếu Hóa Lộc giải tr.66 ("Mệnh cường" chưa mô hình hóa); (vừa) chồng trái chiều với thach_trung_an_ngoc (Mệnh Ngọ), cu_nhat (Mệnh Thân); KB ghi "chưa xét" sai; (nhỏ) thêm tr.34, 155, 26, 66; tr.148 "Mệnh Mùi Cự Nhật tọa" nghi sách chép sai.
- nhat_sinh_co_ban: (vừa) thiếu lower Hình/Kỵ đồng độ tr.40; (vừa) ngưỡng Khoa Quyền Lộc ≥ 2 là quy ước, tr.71 nói Phá Quân đơn thủ; (vừa) test Hóa Quyền Tuất, Kình Đà đồng cung không thể có, thiếu test Liêm Phá, Vũ Phá, Phá Thìn V, biên tam phương, gap_sat tam phương; (vừa) KB "chưa xét" sai, "tính hao" sách viết "tính điên"; (nhỏ) chồng với nguyet_sinh_thuong_hai (luôn kèm ở Mệnh Dậu); tuổi Giáp Quý chưa mô hình hóa.
- **Cần người quyết (để sau, đang giữ mặc định):** thêm modifier sáng/hãm cho hai cách giáp (thông lệ, sách không nói); nhat_nguyet_tang_huy có đòi Cự Môn hãm không (tr.26 không rõ; nếu không đòi thì Mệnh Ngọ, Thân vừa quý cách vừa bần tiện cách); "Mệnh cường" ở tr.66.

### Đợt 6 — 4/4 revise, đã sửa (agent bản mới, 6335eb1)
Không rule nào sai `when`. Thay test không thể có (Mệnh Tý, hai sao cùng một bên), thêm 6 modifier có nguồn (tr.45, 43, 155) hoặc theo thông lệ, KB viết lại theo từng mảng cho người xem. Quét 57.258 lá (1940–2000, đủ 12 giờ, hai giới).

Lỗi ban đầu:
- ta_huu_giap_menh (khớp 2,76%, chỉ Mệnh Sửu/Mùi): (vừa) 3 test Mệnh Tý và test "cùng một bên" không thể có; (vừa) thiếu modifier tr.45 (Tả Hữu cần chính tinh để phò; chầu Tử Vi, Nhật Nguyệt thì tốt), tr.155; (nhỏ) thiếu test biên, trang, chồng cách. Thêm raise `phu_chu_tinh` (18%), lower `vo_chinh_dieu` (24%, diễn giải "vua" là chính tinh).
- xuong_khuc_giap_menh (2,79%): (vừa) 3 test Mệnh Tý không thể có; (vừa) không có modifier, tr.155, tr.43 nói rõ; (vừa) ngưỡng sát tinh chung khớp 66% vì Không/Kiếp luôn ở tam phương Mệnh của cách; (nhỏ) hai sao giáp luôn hãm theo bảng engine, khác tr.43 (giữ theo decision 009); Tuần/Triệt rơi cung giáp ở 60% nên không thêm. Thêm raise `nhat_nguyet_thu_menh` (9%), lower `van_tinh_gap_sat` (11%, ≥ 2 Kình Đà Hỏa Linh ở một cung giáp).
- khoi_viet_giap_menh (3,29%, Mệnh Thìn tuổi Nhâm Quý, Mệnh Tuất tuổi Bính Đinh): (vừa) 6 test Khôi Hợi Việt Sửu và test "cùng một bên" không thể có, test Kình Dương ở Mệnh không thể có; (vừa) thiếu raise Tả Hữu hội (tr.45). Thêm `gap_ta_huu` (17%); (vừa) gap_sat khớp 44% (tuổi Bính, Nhâm luôn có Kình hoặc Đà ở tam phương), giữ ngưỡng, ghi chú; (nhỏ) gap_khoa_quyen khớp 51%.
- minh_chau_xuat_hai (0,84%, luôn Mệnh Mùi vô chính diệu): (vừa) KB ghi sai "sách không có mục riêng", tr.154 câu 34 có; (vừa) test Tham Lang ở Mùi và cặp Tuần [mui, thin] không thể có; (vừa) hai modifier trùng menh_vo_chinh_dieu (luôn khớp kèm 100%), chồng 100% nhat_nguyet_tinh_minh; (vừa) thiếu Tuần/Triệt đóng Mão/Hợi chắn sáng (thông lệ). Thêm lower `nhat_nguyet_tuan_triet` (39%); sau sửa 83% lá có ít nhất một điều kiện giảm, KB viết theo thực tế này.
- **Cần người quyết:** Mệnh vô chính diệu gặp Không, Kiếp, Tuần, Triệt: tr.156 nói bôn ba (giảm), thông lệ Việt (dẫn tr.151) nói đắc Tam Không là thượng cách (tăng). Rule đang theo tr.156, xét lại cùng menh_vo_chinh_dieu ở đợt 11.

### Đợt 7 — 4/4 revise, đã sửa
Không rule nào sai `when`. Thay test không thể có, bổ sung nguồn tr.152, tr.162, sửa KB nói sai về sách, thêm 2 modifier có nguồn. Quét 57.258 lá.

Lỗi ban đầu:
- kinh_da_giap_menh (8,33%): (vừa) tương đương logic loc_ton_thu_menh (khớp kèm 100%, Kình Đà luôn kẹp Lộc Tồn), người xem thấy một cách giữ của và một cách xấu trên cùng lá, definition/KB chưa nói; (vừa) KB ghi sai "sách không xếp phú hay bại", tr.152 câu 4 và tr.162 cho là xấu; (vừa) 7/9 test không thể có; (nhỏ) ngưỡng ≥ 2, "xung phá" đọc tam phương là diễn giải; tr.103 (giáp Thân, Lộc Tồn sinh vượng) chưa mô hình hóa.
- khong_kiep_giap_menh (2,67%, chỉ Mệnh Tỵ/Hợi): (vừa) 7/8 test Mệnh Tý không thể có; (nhỏ) thiếu tr.152, 162; chồng kinh_da_giap_menh 15% khi Lộc Tồn thủ Mệnh; thế giải chỉ có theo thông lệ, không thêm.
- hoa_linh_giap_menh (1,40%, Mệnh Tý Ngọ Dần Thân): (vừa) thiếu Hóa Kỵ (lời giảng tr.152), thêm lower `gap_ky` (11%); (vừa) test Kình Đà cùng ở Mệnh không thể có; (nhỏ) KB "Hỏa Linh đắc địa thì nhẹ" sai thực tế: Hỏa Tinh ở cung giáp không bao giờ miếu.
- hinh_tu_hiep_an (1,85%, giờ Sửu Tỵ Dậu Hợi): (vừa) test Kình Hợi, Liêm Dậu M/B, Triệt một cung không thể có; (vừa) thiếu Liêm Trinh gặp Hóa Kỵ (tr.29, tr.158), thêm lower `liem_hoa_ky` (11%); (vừa) chồng tu_phu_vu_tuong 75%; (nhỏ) 64% lá có điểm tăng, 63% có điểm giảm, KB viết lại: đọc theo ghi chú, không kết luận chung; Mệnh Thân (tr.142) chưa mô hình hóa.
- **Cần người quyết:** (1) hinh_tu_hiep_an: tr.142 đọc "Hình" là Thiên Hình (quý cách võ), tr.158 câu 93 đọc là Kình Dương (xấu); rule theo tr.142, có thêm rule riêng cho bản tr.158 (Liêm Tướng Kình Dương đồng cung Mệnh, 142 lá) không. (2) kinh_da_giap_menh: giữ giáp là điều kiện chính (tr.152, 162) hay thu hẹp thành "Dương Đà giáp Kỵ" (bắt buộc Hóa Kỵ ở Mệnh, tr.50, còn 0,85%); khác kết luận ở 90% lá.

### Đợt 8 — 5/5 revise, đã sửa
Không rule nào sai `when`. 25/40 test ban đầu không thể có trên lá thật; sau sửa cả 45 test đều tìm được lá thật đúng cấu hình và kết quả. Thêm 3 modifier có nguồn, KB viết lại theo mảng (tiền bạc, nghề). Quét 57.258 lá.

Lỗi ban đầu:
- song_loc (11,08%): (vừa) đọc rộng hơn tr.47 (Thân Mệnh có cả hai Lộc, 1,14%), giữ tam phương theo thông lệ, bản chữ sách đã có ở loc_ton_thu_menh.gap_hoa_loc; (vừa) 3/5 test Tuần/Triệt sai cặp cung; (vừa) thiếu Không Kiếp (tr.143, 46), thêm lower `gap_khong_kiep` (25%); (nhỏ) KB dẫn tr.47 đúng là tr.48.
- loc_ton_thu_menh (8,33%): (vừa) luôn khớp kèm kinh_da_giap_menh, thêm mục "Đọc cùng Kình Đà Giáp Mệnh" (tr.73); (vừa) trái chiều loc_phung_luong_sat 15%; (vừa) 9/13 test không xảy ra được; (vừa) thiếu tăng khi có Tử Vi, Thiên Phủ, Thiên Đồng (tr.46), thêm raise `gap_tu_phu_dong` (23%, đồng cung là diễn giải).
- loc_ma_giao_tri (8,66%): (vừa) 7/12 test không thể có (Mã Ngọ, Lộc Tồn đồng cung Đà La…); (vừa) trái chiều ma_lac_khong_vong 10%, đã giải thích; (nhỏ) Hóa Lộc và xung chiếu là thông lệ; `gap_tu_phu_xuong_khuc` rộng (65%).
- tai_loc_hiep_ma (0,13%): (vừa) KB chưa nói hình dạng cố định (chỉ tuổi Quý, Mệnh Tỵ/Hợi, Hóa Lộc của Phá Quân, 96% lá có điều kiện giảm); (vừa) "Mệnh Tràng Sinh, Đế Vượng" (tr.142) không bao giờ xảy ra; dữ liệu vòng Tràng Sinh đã có (`palace.life_stage`), thiếu primitive; (vừa) 5/8 test không thể có; (nhỏ) KB dẫn tr.167 đúng là tr.162.
- loc_phung_luong_sat (2,51%): (vừa) 2 test; (vừa) "gặp Không Kiếp" đọc tam phương (luong_trung_hoa_cai đọc đồng cung), thêm lower `khong_kiep_thu_menh` (34%, thông lệ); (vừa) luôn kèm tuan_triet_an_menh, trái chiều loc_ton_thu_menh 49%, song_loc 35%.
- **Cần người quyết:** (1) thêm primitive vòng Tràng Sinh (`palace.life_stage`) cho Mã đất Tuyệt (tr.162), tử mã (tr.47), Lộc Tồn sinh vượng (tr.103); nếu thêm, tai_loc_hiep_ma có giảm ở hơn nửa số lá. (2) loc_ton_thu_menh và kinh_da_giap_menh tương đương logic (từ đợt 7), đang chỉ chú thích.

### Đợt 9 — 4/4 revise, đã sửa
Không rule nào sai `when`. Thay 21/31 test không thể có (sau sửa cả 51 test tìm được lá thật), thêm 6 modifier có nguồn, mở rộng 1, thu hẹp `hoa_ky_thu_menh.dac_dia` (đổi hành vi). Quét 57.258 lá.

Lỗi ban đầu:
- tam_hoa_lien_chau (1,47%): (vừa) 6/7 test không thể có; (vừa) `quyen_tuan_triet` bỏ sót Hóa Quyền ở Huynh Đệ, Phụ Mẫu, mở rộng bằng `in_palace` (31% → 35%); (nhỏ) kb-todo ghi sai "DSL không gắn Hóa với cung sao gốc"; không thêm Hóa Kỵ (tr.48: Hóa Lộc không sợ Kỵ xung); thiếu nguồn tr.18, 48, 49, 139, 142, chồng sat_pha_tham 39%, co_nguyet_dong_luong 38%.
- hoa_ky_thu_menh (8,65%): (cao) `dac_dia` lấy cả đắc ở tứ mộ, khớp 85% lá; sách tr.49–50 chỉ nêu Tý Hợi miếu, Dần Mão Thân Dậu vượng; đổi thành `[M, V]`, còn 53%; (vừa) 8/9 test không thể có; (vừa) thêm `gap_cat` (≥ 3 Tử Phủ, Xương Khúc, Tả Hữu ở tam phương, tr.49, 36%, ngưỡng diễn giải), `gap_long` (Thanh Long/Long Đức đồng cung, 16%), `gap_cu_mon` (tr.157, 16%).
- kinh_duong_thu_menh (8,33%): (vừa) definition một câu, không nguồn; (vừa) thêm `gap_hoa_tinh` (Kình hãm, Hỏa ở tam phương, tr.73–74, 17%), `gap_khoi_viet` (đủ Khôi Việt tam phương, 20%, chỉ khi Kình ở tứ mộ); (nhỏ) test Kình Hỏa đồng cung tứ mộ không thể có; tr.50 tự mâu thuẫn Tý vượng/hãm, engine theo hãm; Lực Sĩ có ở đúng 50% lá, chỉ ghi chú.
- ma_lac_khong_vong (2,62%): (vừa) chồng loc_ma_giao_tri 34%, thêm KB "Đọc cùng Lộc Mã Giao Trì" (hai lớp một ý); không thêm Lộc (tr.143: Lộc không cứu); (vừa) 2/4 test không thể có; (vừa) thêm `gap_thien_hinh` (tr.47, 162, 8%); (nhỏ) luôn kèm tuan_triet_an_menh; Mã đất Tuyệt chưa mô hình hóa.
- **Cần người quyết:** (1) tam_hoa_lien_chau "Hóa Khoa gặp hung tinh": tr.49 nói khổ thi cử, tr.48 nói Khoa gặp Quyền Lộc thì dù ác sát vẫn xuất chúng; đọc đồng cung thì giảm 34% lá. (2) kinh_duong_thu_menh: phú nôm "Mã đầu đới kiếm" (tr.50) cho Kình Ngọ là uy võ, trái "Ngọ nặng nhất"; rule đang giảm ở Ngọ, KB ghi cả hai.

### Đợt 10 — 4/4 revise, đã sửa
Thay test không thể có (6/9 test ban đầu không có lá thật), thêm 8 modifier có nguồn, thu hẹp `thach_trung_an_ngoc.gap_cat` (đổi hành vi), KB có mục "Đọc cùng" cho chồng cách. Quét 57.258 lá.

Lỗi ban đầu:
- linh_xuong_da_vu (2,23%): (vừa) câu sách duy nhất (tr.155 câu 58) nói về hạn; definition một câu, không nguồn; (vừa) 2/2 test không thể có; (vừa) KB "Vũ Khúc hãm thì nặng" sai: Vũ Khúc không bao giờ hãm. Thêm lower `xuong_ham` (tr.43, 47%), `xuong_vu_hoa_ky` (tr.72, 22%); không thêm giải cách (thông lệ khớp 91%).
- van_que_van_hoa (1,32%, Mệnh Mùi giờ Mão, Mệnh Sửu giờ Dậu): (vừa) test Mệnh Thìn có Xương Khúc không thể có; (vừa) KB nêu tr.41–44 mà rule chưa xét. Thêm lower `xuong_khuc_hoa_ky` (21%), `gap_tuan_triet` (34%), raise `xuong_khuc_hoa_khoa` (20%), `gap_loc_ton` (25%); tuổi Tân luôn vừa tăng vừa giảm, KB giải thích.
- thach_trung_an_ngoc (1,42%): (vừa) Mệnh Ngọ luôn kèm nhat_nguyet_tang_huy (Thái Dương Quan Lộc Tuất luôn hãm), KB thêm "Mệnh Tý và Mệnh Ngọ khác nhau thế nào"; (vừa) `gap_cat` một sao khớp 80%, thu hẹp thành ≥ 2 trong Hóa Lộc, Quyền, Khoa, Lộc Tồn (42%); (vừa) thêm lower `gap_ky` (tr.157, 12%).
- quan_than_khanh_hoi (0,10%): (vừa) luôn kèm phu_bat_cung_chu và sat_pha_tham, ghi chú ở cả hai rule (dạng mạnh nhất của Phụ Bật Củng Chủ, tr.22), không gộp; (vừa) test "có Tả thiếu Hữu ở Mùi" không thể có; (vừa) thêm lower `gap_ky` (tr.159, 27%); (nhỏ) bộ sao khác cùng tên ở tr.159 chưa mô hình hóa.
- **Cần người quyết:** không có việc mới.

### Đợt 11 — 3/3 revise, đã sửa
Thay 6/7 test không thể có của menh_vo_chinh_dieu, thêm 2 modifier có nguồn, KB có mục "Đọc cùng". Phần Tam Không giữ hành vi. Quét 57.258 lá.

Lỗi ban đầu:
- menh_vo_chinh_dieu (16,33%): (vừa) 6/7 test không thể có, thay bằng 11 test lá thật; (vừa) definition một câu, thêm tr.16, 151, 156, 158, 161; (vừa) thiếu "Nhật Nguyệt chiếu" (tr.151), thêm raise `nhat_nguyet_chieu` (Nhật Nguyệt cùng ở tam phương, không hãm, 37%; đọc chung nam nữ là diễn giải); (nhỏ) "mượn Thiên Di" là thông lệ; "Không" đọc là Địa Không. Sau sửa 32% chỉ giảm, 30% vừa tăng vừa giảm, 15% chỉ tăng.
- than_menh_dong_cung (16,67%, giờ Tý/Ngọ): (vừa) 2 test, thêm biên; (nhỏ) thiếu tr.64; không thêm modifier; Tràng Sinh/Đế Vượng (tr.151) cần primitive.
- tuan_triet_an_menh (30,66%): (vừa) độ phân biệt thấp, luôn kèm ma_lac_khong_vong, loc_phung_luong_sat, sinh_bat_phung_thoi; 62% lá đã có cách khác đọc Tuần Triệt Mệnh, KB "Đọc cùng": một dữ kiện, không cộng dồn; (vừa) KB "Tuần Triệt đỡ phần hung (tr.57)" sai, tr.57 chỉ nói Triệt; thêm raise `triet_giai_sat` (Triệt ở Mệnh, ≥ 3 sát tam phương, 17%).
- **Cần người quyết:** Tam Không (từ đợt 6). tr.156, tr.161 cho giảm; sách Việt dẫn tr.151 cho "một Không thủ, hai Không chiếu" là thượng cách. Bộ Tuần + Triệt + Địa Không có ở 589 lá (6,3% Mệnh trống), cả 589 đang bị giảm. Agent đề xuất: giữ lower, thêm raise `dac_tam_khong` (thông lệ) và lower `tam_khong_thu_menh` (ba Không cùng ở Mệnh, 25 lá), card nói cả hai mặt.

## Tổng hợp việc cần người quyết (sau đợt 11)
1. Thêm primitive: can năm sinh, sinh ngày/đêm (đợt 3, 4); vòng Tràng Sinh `palace.life_stage` (đợt 8, 11); tách Tuần/Triệt trên Phá Quân (đợt 2).
2. Tam Không cho Mệnh vô chính diệu (đợt 6, 11): giữ giảm hay thêm raise thông lệ.
3. Chồng cách tương đương: loc_ton_thu_menh / kinh_da_giap_menh (đợt 7, 8), nhat_nguyet_tinh_minh / nhat_xuat_phu_tang / nguyet_lang_thien_mon (đợt 4): gộp hay giữ chú thích.
4. Cách đọc sách hai chiều: hinh_tu_hiep_an "Hình" là Thiên Hình hay Kình Dương (đợt 7); kinh_duong_thu_menh Kình Ngọ (đợt 9); tam_hoa_lien_chau Hóa Khoa gặp hung tinh (đợt 9); nhat_nguyet_tang_huy đòi Cự Môn hãm (đợt 5); kinh_da_giap_menh thu hẹp thành "Dương Đà giáp Kỵ" (đợt 7).
5. Phạm vi: nhat_nguyet_tinh_minh thu hẹp về chiếu (đợt 4); modifier sáng/hãm hai sao giáp (đợt 5); Tuần/Triệt Điền Trạch phú nôm (đợt 4).

## Kiểm lại test đợt 0–3 (2026-11-28)
81/133 test của 13 rule đợt 0–3 không thể có trên lá thật. Đã thay bằng test sinh từ lá thật, giữ ý định ban đầu; bỏ 4 test có ý định không bao giờ xảy ra (Liêm Tham giả lập ở Dần; Thiên Lương xung chiếu khi đủ Cơ Nguyệt Đồng Lương; Cự Cơ sai chi Mùi; Kình Dương ở Hợi). Sau sửa 131/131 test xảy ra được. Không đổi `when`, modifier, KB; 4 definition thêm chú thích quan hệ vị trí.

Lỗi rule phát hiện (chưa sửa, xét ở đợt sau):
- (vừa) sat_pha_tham khớp 24,91%: ba sao luôn tam hợp, `trine_has_all` thực chất chỉ đòi một sao; `gap_tuan_triet` 57%, `gap_loc` 58%.
- (vừa) co_nguyet_dong_luong.khong_kiep_ky khớp 76% lá của rule, gần như không phân biệt; đề xuất chỉ xét đồng cung hoặc ngưỡng 2.
- (vừa/nhỏ) cu_co_mao_dau: `branch_in [mao, dau]` luôn thỏa; "Cự Cơ Sửu Mùi hạ cách" (tr.34) không bao giờ xảy ra đồng cung, có thể sách nói thế chiếu (chưa xác minh).
- (nhỏ) sinh_bat_phung_thoi.liem_tham_ty_hoi: vế chi luôn thỏa.
- (nhỏ) nguyet_lang_thien_mon.gap_kinh_da thực tế chỉ do Đà La (29/536 lá).

Đã sửa (đổi hành vi, cùng ngày):
- sat_pha_tham: `when` đọc là Mệnh có một trong ba sao thủ (thông lệ; vế tam phương giữ, luôn thỏa), tỉ lệ khớp không đổi 24,91%. `gap_tuan_triet` 56,7% → 19,8% (Tuần/Triệt ở Mệnh, sao thủ là Thất Sát hoặc Tham Lang, diễn giải; tr.32 Tham gặp Không Vong lại đoan chính). `gap_loc` 57,5% → 18,0% (Lộc Tồn/Hóa Lộc đồng cung Mệnh; tr.38, 40). `gap_sat` còn 35%, chưa xét.
- co_nguyet_dong_luong.khong_kiep_ky 75,9% → 29,4%: tam phương ≥ 2 trong Không, Kiếp, Hóa Kỵ (tr.24, đọc là cụm sao hội, diễn giải).
- cu_co_mao_dau: bỏ vế `branch_in` luôn thỏa. sinh_bat_phung_thoi.liem_tham_ty_hoi: bỏ vế chi luôn thỏa.
- nguyet_lang_thien_mon: `gap_kinh_da` đổi thành `da_la_dong_cung` (tr.31; Kình Dương không bao giờ ở Hợi; Kình ở tam phương 177/536 lá, không tính vì sách nói đồng cung).
- **Cần người quyết:** thêm rule riêng "Cự Cơ Sửu Mùi hạ cách" (tr.34) theo cách đọc thế hội chiếu (Mệnh Sửu/Mùi có Cự Đồng hãm thủ, Cơ ở tam hợp, hoặc Cơ hãm thủ, Cự ở tam hợp; 2,68% lá), chưa xác minh với bản gốc.

## Áp primitive mới (2026-11-28, sau dcc09b2)
Thêm `year_stem_in`, `birth_hour_in`, `life_stage_in` vào DSL. 14 modifier mới ở 11 rule, test sinh từ lá thật (158/158 xảy ra được). Giờ ngày/đêm theo thông lệ (ngày Mão–Thân, đêm Dậu–Dần), sách không định nghĩa.
- Tuổi hợp cách (raise): cu_co_mao_dau (Ất Tân Kỷ Bính, tr.34, 144, 24,8%), nhat_xuat_phu_tang (Canh Tân Ất, tr.154, 33%), nguyet_lang_thien_mon (Bính Đinh Nhâm Quý, tr.154, 41%), nhat_sinh_co_ban (Giáp Quý, tr.40, 25%), nhat_nguyet_tang_huy (`tuoi_tan_thin`, Mệnh Thìn tuổi Tân, tr.34, 3,7%; bản dịch ghi Hóa Kỵ nhưng tuổi Tân Cự Môn hóa Lộc, đọc không đòi Kỵ, diễn giải).
- Ngày/đêm (raise): nhat_xuat_phu_tang `sinh_ban_ngay` (tr.26, 50%), nguyet_lang_thien_mon `sinh_ban_dem` (tr.32, 52%), nguyet_sinh_thuong_hai `sinh_ban_dem` (tr.31, 52%).
- Thiên Mã ở Tuyệt (lower `ma_dat_tuyet`, tr.162, 47; Mã không bao giờ ở Tử): tai_loc_hiep_ma 57%, loc_ma_giao_tri 18%, ma_lac_khong_vong 35%.
- than_menh_dong_cung: raise `sinh_vuong_cat` (Trường Sinh/Đế Vượng + cát tinh, tr.151, 10%), lower `tuyet_gap_sat` (Tuyệt + ≥ 2 sát, tr.152, 2,4%).
- sat_pha_tham: lower `pha_quan_gap_tuan` (Phá Quân thủ Mệnh bị Tuần; bị Triệt thì không giảm, tr.57, 5,6%).
- Không thêm: nguyet_sinh_thuong_hai tuổi Bính Đinh (trùng 100% `gap_quyen_loc`); kinh_da_giap_menh Lộc Tồn sinh vượng (tr.103 đọc hai cách, rule sắp thu hẹp); "tuổi Tí" tr.32 (cần chi năm); "hợp mệnh cục" thach_trung_an_ngoc.
- Còn: kinh_da_giap_menh test 5 không thể có (sửa khi thu hẹp); chính tả "Tràng Sinh" → "Trường Sinh" (glossary) còn ở vài definition.

## Áp các quyết định (2026-11-28)
Theo khuyến nghị (người dùng duyệt "làm theo recommend"):
- menh_vo_chinh_dieu: giữ lower tr.156; thêm raise `dac_tam_khong` (Tuần, Triệt, Địa Không: một ở Mệnh, hai ở Tài/Quan/Di; thông lệ Việt dẫn tr.151; 589 lá) và lower `tam_khong_thu_menh` (ba Không cùng ở Mệnh, tr.151, 161; 25 lá). minh_chau_xuat_hai thêm `dac_tam_khong` (27 lá). KB nói cả hai mặt.
- kinh_da_giap_menh thu hẹp thành "Dương Đà Giáp Kỵ" (bắt buộc Hóa Kỵ ở Mệnh, tr.50, 152): 8,33% → 0,85%. Hết trùng 100% với loc_ton_thu_menh; thế Kình Đà kẹp Lộc Tồn chỉ viết trong KB Lộc Tồn ("lộc bị bó", diễn giải). Bỏ modifier `gap_ky`. Còn trùng: hoa_ky_thu_menh.kinh_da_giap cùng điều kiện, KB ghi "một dữ kiện".
- nhat_nguyet_tang_huy đòi Cự Môn không miếu/vượng (tr.26): 2,87% → 1,68%, chỉ còn Mệnh Thìn, Tỵ; hết chồng trái chiều với thach_trung_an_ngoc (Mệnh Ngọ) và cu_nhat (Mệnh Thân).
- nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai: thêm lower `giap_ham` (hai sao giáp đều hãm, thông lệ; 50%, 38%). Hai sao giáp luôn cùng sáng hoặc cùng hãm.
- Chính tả Trường Sinh trong rule, KB.
- Giữ nguyên: hinh_tu_hiep_an theo tr.142; Kình Ngọ giữ giảm (KB ghi hai cách đọc); không thêm Hóa Khoa gặp hung tinh (tr.48); nhat_nguyet_tinh_minh giữ phạm vi; Tuần/Triệt Điền Trạch giữ; không gộp bộ ba Nhật Nguyệt; không thêm rule Cự Cơ Sửu Mùi; ma_dat_tuyet của tai_loc_hiep_ma (57%) giữ.

## Kiểm lại toàn bộ (2026-12-12)
Quét 63.596 lá (1940–2000, mỗi 7 ngày, đủ 12 giờ, hai giới). 45 rule đều khớp lá thật, 160 modifier không cái nào chết, KB đủ key.
- 13/509 test không thể có trên lá thật (đợt 4 chưa kiểm lại; đợt 6, 7 sót): nhat_nguyet_tinh_minh #2, #3, #10, #13, #15; nhat_nguyet_chieu_bich #10, #11, #15; xuong_khuc_giap_menh #3, #4, #5; hinh_tu_hiep_an #7, #13. Đã thay bằng cấu hình lá thật, giữ ý test. tinh_minh #2, #3 đổi ý: Nhật Nguyệt cùng ở tam phương Mệnh thì Thái Dương sáng kéo Thái Âm sáng (không có cặp Nhật sáng, Nguyệt mờ), nên thay bằng "Thái Dương chỉ đắc" và "cả hai chỉ đắc".
- Mỗi test YAML ghi `real_chart` (dob, hour, gender); `test_rule_cases_occur_on_real_charts` dựng lá đó và kiểm cấu hình test có trong lá. Test mới phải kèm `real_chart`.
- **Cần người quyết:** modifier khớp > 60% số lá có cách, gần như không phân biệt: nhat_nguyet_tinh_minh.gap_quyen_loc 70%, loc_ma_giao_tri.dong_cung 67%, loc_ma_giao_tri.gap_tu_phu_xuong_khuc 66% (đã ghi đợt 8), tai_loc_hiep_ma.gap_da_la 67% (hình dạng lá cố định), quan_than_khanh_hoi.gap_sat 63% (ít lá, ~60), nhat_nguyet_chieu_bich.gap_quyen_loc 62%. Chưa sửa.

### Đợt 12 — verify lại 45 rule trên trạng thái hiện tại, 2026-12-16 (sách không có trong container, trang chưa đối chiếu)
Quét ~75.000 lá (1940–2000, mỗi 7 ngày, đủ giờ, hai giới). 43/45 pass → `agent_reviewed` (`review.notes` ghi "Trang sách chưa đối chiếu lần này"); `expert_reviewed` vẫn chờ người duyệt.
- **Đính chính đợt 1:** câu "KB đúng: Vũ+Phủ ở Tài Bạch, Tử Vi+Tướng ở Quan Lộc" là SAI. Quét 207/207 lá phu_tuong_trieu_vien: Liêm Trinh thủ Mệnh, **Tử Vi + Thiên Tướng ở Tài Bạch, Vũ Khúc + Thiên Phủ ở Quan Lộc**, Tham Lang ở Thiên Di. KB chính và `gap_ky` (Vũ Khúc hóa Kỵ ở Quan Lộc) đã sửa.
- Sửa định nghĩa chồng cách: tu_phu_dong_cung và phu_tuong_trieu_vien loại trừ nhau (0 lá cùng khớp). Thêm mục "Đọc cùng" cho các cặp trái chiều: sinh_bat_phung_thoi × tu_phu_vu_tuong, nguyet_sinh_thuong_hai × nhat_sinh_co_ban, luong_trung_hoa_cai × song_loc/loc_ton_thu_menh.
- Thu hẹp modifier > 60%: quan_than_khanh_hoi.gap_sat chỉ Tứ Sát (Không Kiếp cố định theo giờ Tuất; 62% → 45%); loc_ma_giao_tri, tai_loc_hiep_ma `gap_tu_phu_xuong_khuc` cần ≥ 2 sao (65% → 40%, 24%). Giữ có lý do: loc_ma_giao_tri.dong_cung 69%, tai_loc_hiep_ma.gap_da_la 67% (đúng chữ sách).
- KB nhat_sinh_co_ban.gap_hinh_ky bỏ "tai nạn", "mua bảo hiểm" (ý sách sang `book_notes`).
- **Còn `draft`, cần người quyết:** nhat_nguyet_tinh_minh.gap_quyen_loc 69%, nhat_nguyet_chieu_bich.gap_quyen_loc 61%. Phương án đo: Quyền/Lộc của chính Nhật Nguyệt (39%, 40%, agent khuyến nghị, dùng `transforms`); ≥ 2 trong Khoa Quyền Lộc (44%, 34%); có cả Quyền lẫn Lộc (17%, 13%).
- Quan hệ vị trí mới (quét): Thân cư cố định theo giờ sinh (Tý Ngọ Mệnh · Sửu Mùi Phúc Đức · Dần Thân Quan Lộc · Mão Dậu Thiên Di · Thìn Tuất Tài Bạch · Tỵ Hợi Phu Thê); Tài Lộc Hiệp Mã: Đà La đồng cung Mã ⇔ Mệnh Hợi; Kình Dương thủ Mệnh có đủ Khôi Việt ở tam phương chỉ khi Kình ở Thìn, Tuất; Tử Phủ Vũ Tướng đủ bốn sao thì Liêm Trinh luôn ở Mệnh, Tài hoặc Quan.

### Rule mới ngoài Mệnh (2026-12-16, `draft`)
than_cu_quan_loc, than_cu_tai_bach, than_cu_phu_the (16,67% mỗi rule, theo giờ sinh), kinh_duong_quan_loc, kinh_duong_tai_bach, loc_ton_tai_bach, loc_ton_phu_the (8,33%). Trang dẫn lấy từ chỗ đã có trong repo; `gap_tuan_triet` của Thân cư theo thông lệ, chưa có trang. Cần người quyết: Tả Hữu ở Phu Thê (sách tr.83 "giai lão" ↔ thông lệ "dễ có người thứ ba") nên chưa viết; primitive giới tính cho lời sách về Phu Thê.

### Đợt 13 — xử lý mục cần người quyết bằng nguồn web, thêm giới tính (2026-12-16)
Nguồn: docs/research/2026-12-16-nguon-phu-the-nhat-nguyet.md (web thực hành Trung Quốc, chỉ đọc phần trích kết quả tìm kiếm). DSL thêm `gender` (9828fc8).
- nhat_nguyet_tinh_minh, nhat_nguyet_chieu_bich: `gap_quyen_loc` (69%, 61%) thay bằng `nhat_nguyet_quyen_loc` (Quyền/Lộc của chính Thái Dương, Thái Âm; tuổi Canh, Tân, Đinh, Mậu; ~40%) và `nhat_nguyet_hoa_ky` (lower, tuổi Giáp, Ất; ~20%). Pass → `agent_reviewed`. Cả 45 rule cũ nay đều `agent_reviewed`.
- Rule mới `ta_huu_phu_the` (15,3%): KB nói cả hai mặt (tr.83 "giai lão" ↔ phú sao "hai lần hôn nhân, cưới muộn tránh được"); `don_thu_gap_sat_ky` lower (13,1%): một sao, có sát hoặc Hóa Kỵ đồng cung.
- Rule mới theo giới: `thai_am_phu_the` (8,32%; `nam_mieu_vuong` raise chỉ nam mệnh, `ham_thieu_cat` lower), `thai_duong_phu_the` (8,34%; `nu_mieu_vuong_gap_cat`, `nam_mieu_vuong_gap_cat` raise, `ham_gap_sat`, `thai_duong_hoa_ky` lower). Test `test_phu_the_modifier_by_gender` kiểm đúng ghi chú theo giới.
- than_cu_phu_the: không thêm modifier theo giới (nguồn nữ mệnh chỉ một blog), chỉ ghi vào KB.
- Ba rule mới để `draft`: cần đọc nguyên trang nguồn web trước khi nâng.

### Đợt 14 — 26 rule mới, nâng 7 rule draft (2026-12-17)
Nguồn: Tử Vi Đẩu Số Toàn Thư đọc trực tiếp, trang ghi trong `definition` từng rule. Tỉ lệ khớp quét 37.572 lá. Cả 26 rule để `draft` (người viết tự kiểm, chưa có lượt review độc lập).
- Ở Mệnh: tham_hoa_tuong_phung (1,4%), nhat_le_trung_thien (0,6%), thuy_trung_que_ngac (0,8%), tu_vi_cu_ngo (0,9%), toa_quy_huong_quy (3,3%), quan_tu_tai_da (7,7%), tai_du_tu_cuu (2,7%), dao_hoa_pham_chu (1,4%), phiem_thuy_dao_hoa (1,6%), thien_am_trieu_cuong (1,4%), chung_thuy_trieu_dong (5,0%), am_duong_phan_boi (7,8%), khoa_minh_loc_am (1,3%), liem_sat_dong_cung (1,4%).
- Cung khác: than_cu_thien_di, than_cu_phuc_duc (16,7%), loc_ma_thien_di (1,4%), tai_am_thien_di (4,0%), thien_phu_tat_ach (8,3%), khong_kiep_phuc_duc (15,4%), that_sat_quan_loc (4,2%), tai_cu_tai_vi (11,0%), nhat_nguyet_phu_mau (15,1%), tu_vi_tu_tuc (8,3%), ta_huu_no_boc (15,3%), loc_ton_dien_trach (8,3%).
- DSL thêm `six_harmony: đk` (xét điều kiện tại cung lục hợp), cho khoa_minh_loc_am.
- Luôn kèm rule khác (KB ghi "cùng một dữ kiện"): bốn cách có Tham Lang/Thất Sát ở Mệnh và that_sat_quan_loc với sat_pha_tham; tu_vi_cu_ngo với tu_phu_vu_tuong; thuy_trung_que_ngac, thien_am_trieu_cuong với co_nguyet_dong_luong; loc_ma_thien_di với loc_ma_giao_tri; loc_ton_dien_trach với kinh_duong_quan_loc.
- Sách tự trái nhau, KB nêu cả hai mặt: thien_am_trieu_cuong (khen tr.24, 144, 158; chê tr.70, 113), tham_hoa_tuong_phung ở tứ mộ (tr.33, 153–154, 164; tr.149 chỉ trung bình). am_duong_phan_boi không thêm vế "Tuần Triệt làm sáng lại" của thông lệ vì tr.164 nói ngược.
- Không thêm: Mã Đầu Đới Kiếm (Kình Ngọ giữ như đã chốt); Tài Ấn Hiệp Lộc (vị trí không xảy ra trong tam phương); Kim Dư Phù Giá (sách cho là không đúng).
- Nâng `agent_reviewed` sau khi đối chiếu trang sách: than_cu_quan_loc, than_cu_tai_bach, than_cu_phu_the (trang đúng là tr.64), kinh_duong_quan_loc, kinh_duong_tai_bach, loc_ton_tai_bach, loc_ton_phu_the.
- Còn `draft` từ trước: ta_huu_phu_the, thai_am_phu_the, thai_duong_phu_the (cần đọc nguyên trang nguồn web).

### Đợt 15 — review độc lập 26 rule đợt 14 và 3 rule nguồn web (2026-12-17)
Bốn lượt `tuvi-expert` đọc lại sách và quét lá riêng: 1 pass (than_cu_thien_di), 25 revise. Không rule nào sai `when` chính trừ quan_tu_tai_da (khớp cả khi Mệnh có chính tinh khác đang sáng). Đã sửa hết mục cao và vừa, sau sửa cả 81 rule `agent_reviewed`.
- Ngược sách hoặc ngược rule cùng lá: bỏ thuy_trung_que_ngac `gap_ky` (Hóa Kỵ miếu ở Tý, tr.49); tham_hoa_tuong_phung `ham_dia` thành `ti_hoi` (tr.142, 146 khen Mão Dậu); quan_tu_tai_da `gap_ky` bỏ Kỵ miếu vượng; loc_ma_thien_di `gap_hoa_linh` chỉ còn Hỏa, Linh không sáng; loc_ton_dien_trach `gap_sat` bỏ Hỏa, Linh đi cùng Vũ, Tham (tr.89 cực tốt); phiem_thuy_dao_hoa `gap_cat` bỏ Xương Khúc (tr.32).
- Vế chết: liem_sat_dong_cung `gap_loc` bỏ Lộc Tồn (không bao giờ ở Sửu Mùi); than_cu_phuc_duc `gap_cat` bỏ Tả Hữu.
- Modifier thêm: nhat_le, toa_quy, am_duong `gap_sat`; thuy_trung `sinh_ban_dem`; tu_vi_cu_ngo `gap_hinh_ky`; toa_quy `gap_ta_huu`; quan_tu `sat_dac_dia`; tai_du `liem_trinh_ham`; dao_hoa `gap_kinh_duong`; chung_thuy `gap_tham_liem`; khoa_minh `loc_gap_tuan_triet`; loc_ma `gap_khong_kiep`; that_sat `gap_tuan_triet`; tai_cu `dong_pha_quan`; nhat_nguyet_phu_mau `gap_cu_mon`; tu_vi_tu_tuc `don_thu`; thai_am_phu_the `thai_am_hoa_ky`.
- Thu hẹp: ta_huu_no_boc `du_doi` 64% → 46%; khoa_minh `gap_sat` chỉ Kình Đà Không Kiếp.
- Cách trái chiều trên cùng lá (Tham Hỏa và Quân Tử Tại Dã; Tài Dữ Tù Cừu và Tử Phủ Vũ Tướng; Tuần Triệt ở Tham Lang): giữ cả hai, KB giải thích cách đọc.
- Nguồn web: đọc nguyên 8/15 trang; xem docs/research/2026-12-16-nguon-phu-the-nhat-nguyet.md §4.
- **Chọn theo khuyến nghị, người dùng có thể đổi:** Tham Hỏa ở Mão, Dậu không giảm; Quân Tử Tại Dã giữ lá có sát đắc địa và thêm raise; khoa_minh `gap_sat` giữ dù tr.48 nói ngược; tu_vi_tu_tuc `don_thu` chỉ ở Tý, Ngọ; Không Kiếp ở Phúc Đức Dần, Thân vẫn giảm theo tr.85.

### Đợt 16 — câu phú đối chiếu Hán văn 全書 (2026-12-18)
Corpus `docs/classics/quanshu/` (Wikisource 卷一–三). Mỗi câu có `zh` (dòng Hán, test kiểm bằng `classics.find`) hoặc `zh_missing`. Ba lượt `tuvi-expert`, mỗi file một lượt.
- **69/70 có `zh`**, 1 `zh_missing`: tu_sat_khong_vong (không có trong 卷一–三; câu gần nhất ở 卷二 mục 官禄 nói Tử Vi với Phụ Bật, không có Thất Sát).
- Nguồn: phần lớn câu Mệnh ở 卷三 mục 论诸星同垣各司所宜分别富贵贫贱夭寿 (đi theo thứ tự tr.22–41); bài quyết ở 卷一 mục 十二宫诸星得地合格诀; câu cung khác ở 卷三.
- Lỗi gõ của corpus (giữ nguyên trong `zh`, `text` đúng): 戍 thay 戌 (卷一, 卷三), 臣商 thay 巨商 (卷三).
- **Lệch phiên âm `text` so với Hán (chưa sửa, chờ người quyết có sửa `text` không):** tu_sat_hoa_quyen (桢梓 "trinh tử", text "trinh tường"), vu_khuc_mieu_vien (赫奕 "hách dịch"), vu_pha_lao_bac và pha_quan_hoa_linh (劳碌 "lao lục", text "lao bác"), am_duong_da (财散 "tài tán", text "tài sản"), liem_tuong_mieu (遇 "ngộ", text "hội"), tham_vu_tien_ban_hau_phu (thiếu 而), duong_luong_xuong_loc (胪传 "lư truyền"), tham_hoa_mieu_vuong (镇 "trấn"), cu_hoi_nhat_ti và cu_ti_nhat_hoi (日在 "nhật tại", text "nhật mệnh"), quyet_menh_ty (福兴隆 "phúc hưng long", text "phúc phi khinh"), quyet_menh_mao (đảo "vi đương"), quyet_menh_thin_tuat (宜到终 "nghi đáo chung", text "trực"), quyet_menh_ngo (紫府 "Tử Phủ", 机梁破杀, "sinh nhân phúc", 廪禄 "lẫm lộc"), quyet_menh_hoi (值 "trị thử"). Đọc quen Việt, không coi là lỗi: 夹 "hiệp", 羊刃 = Kình Dương.
- **Hán nói khác `when`/`gloss` (chưa sửa, đưa vào các đợt rule của Task 7 hoặc chờ người quyết):**
  - Cần người quyết: liem_tuong_mieu — 将军 có thể là sao Tướng Quân (vòng Bác Sĩ; lời chú xếp theo can năm) chứ không phải Thiên Tướng; 卷三 ghi Liêm Trinh miếu Dần Thân, gloss ghi thêm Tý Ngọ.
  - Điều kiện bị bỏ: kinh_duong_nhap_mieu (chú 遇吉, cần cát tinh), nhat_nguyet_giap_menh (chú 不坐空亡…本宫有吉星), co_nguyet_dong_luong (chú 命在寅申方论; when khớp rộng hơn, chồng câu _dan_than), vu_khuc_thien_di (吉多方論), am_khuc_the_cung (文昌同亦然: Văn Xương cũng được).
  - Phá cách chưa có: luong_thien_di_cat (加刑忌平常), vu_tham_tai_bach, vu_tham_dien_trach (忌空亡), phu_vu_tai_bach_quyen_loc (有左右禄存亦美: thêm cát).
  - Khác vị trí: tu_pha_tu_mo_cat (Hán 辰戌丑未, when chỉ Sửu Mùi; chỗ khác trong sách chê Thìn Tuất, nên ghi lý do), quyet_menh_ngo (when thiếu Thiên Lương, Thiên Phủ), quyet_menh_thin_tuat (gloss vế Tuất lấy ý bài Tử Vi ở Tuất gán cho Thiên Phủ), tham_hoa_linh_tu_mo (chiếu cũng tính), vu_khuc_mieu_vien (miếu viên = tứ mộ).
  - Điều kiện can năm, giờ sinh chưa mô hình (giữ trong gloss): nguyet_lang_thien_mon, luong_cu_ngo, pha_quan_ty_ngo_vo_sat, thach_trung_an_ngoc.

### Đợt 17–24 — 81 rule đối chiếu Hán văn 全書 卷一–三 (2026-12-18, 19)
Tám lượt `tuvi-expert`. Mỗi rule thêm `sources` loại `quanshu_zh` (trích đúng ký tự corpus, test kiểm), dọn mục `convention`/`inference` do migrate rút ra. Quét bằng `tools/sweep_rules.py`, 23.916 lá (bước 11 ngày). Không rule nào phải đổi điều kiện chính trừ phu_bat_cung_chu.

**Đã sửa 9 rule:**
- phu_bat_cung_chu: `when` nhận thêm Tả Hữu giáp Mệnh có Tử Vi (定贵局 夹之亦然; bản dịch tr.142 bỏ vế này); 1,92% → 2,15%.
- am_duong_phan_boi: `nhat_nguyet_quyen_loc` đổi tăng sang giảm (卷二·一 命宫 陷地虽化权禄也凶; 陷地化吉科权禄，反以凶论). Chọn giảm thay vì bỏ ghi chú là phán đoán.
- hoa_linh_giap_menh: thêm `gap_cat` tăng (卷三 吉多尚可，惟夹忌); ngưỡng ba trong sáu cát tinh là diễn giải.
- loc_ton_thu_menh: thêm Linh Tinh vào ghi chú giảm (更凑火铃空劫), Liêm Trinh vào ghi chú tăng (紫府廉同会合); đổi note_key `gap_hoa_tinh` → `gap_hoa_linh`, `gap_tu_phu_dong` → `gap_tu_phu_liem_dong`.
- tham_vu_dong_hanh: `gap_sat` tính thêm Hóa Kỵ (武曲贪狼加杀忌技艺之人).
- that_sat_trieu_dau: `gap_sat` tính thêm Hóa Kỵ (四殺忌星沖破); thêm `gap_tuan_triet` giảm (落空亡无威力).
- tu_vi_cu_ngo: chữ Hình là Kình Dương (刑乃擎羊也), không phải Thiên Hình; note_key `gap_hinh_ky` → `gap_sat_ky`.
- ta_huu_no_boc: `gap_sat` thêm Đại Hao, Tiểu Hao, Hóa Kỵ (加羊陀火铃空劫耗忌); 41% → 56%.
- tai_am_thien_di: `gap_sat` thêm Thiên Lương đồng cung Kình Dương hoặc Hóa Kỵ (加刑忌平常); 38% → 42%.
- Dữ liệu test: thay 5 `real_chart` ghi sai lá (menh_vo_chinh_dieu, luong_trung_hoa_cai).

**Không có nguồn Hán cho điều kiện chính** (dựa bản dịch, thông lệ hoặc diễn giải, ghi trong `sources`): sat_pha_tham, tu_phu_vu_tuong, sáu rule Thân (than_cu_*, than_menh_dong_cung).

**Cần người quyết — điều kiện chính:**
1. chung_thuy_trieu_dong: 太微賦 文耗居寅卯，謂之眾水朝東, 耗 là Phá Quân ở Dần Mão chứ không phải Song Hao Mão Dậu. **(a) giữ theo tr.58, 158 và thông lệ** · (b) viết lại theo Hán.
2. co_nguyet_dong_luong: chú 命在寅申方论. **(a) giữ mọi vị trí** · (b) chỉ Dần Thân (1.000/2.991 lá).
3. hinh_tu_hiep_an: 定贵局 天刑廉贞同临身命, không nhắc Thiên Tướng; 太微賦 luận xấu. **(a) giữ** · (b) siết về cùng ở Mệnh hoặc Thân.
4. phu_tuong_trieu_vien: 命寅申…上格别宫次之. (a) giữ Dần Thân · **(b) mọi cung, Dần Thân là ghi chú tăng** (1,46% → 8,38%).
5. quan_tu_tai_da: 谓四杀守身命而言临陷地是也 nghiêng về Tứ Sát hãm. (a) giữ chính tinh hãm (tr.143) · (b) theo Hán (7,21% → 16,35%), khi đó bỏ `sat_dac_dia`.
6. nhat_nguyet_hiep_menh: 不坐空亡遇逢本宫有吉星是也 là điều kiện. (a) giữ · (b) bắt buộc (2,70% → 0,71%).
7. tham_hoa_tuong_phung: 同居庙旺 và 三合照身命是也 nói khác nhau. **(a) giữ đồng cung** · (b) đòi miếu vượng · (c) thêm hội chiếu.
8. van_que_van_hoa: 昌曲未宫命丑宫…化吉者方论. **(a) giữ** · (b) thêm xung chiếu · (c) bắt buộc hóa cát.

**Cần người quyết — modifier:**
9. Nhật Nguyệt sáng mà hóa Kỵ là phúc hay hại: 太阳在寅卯辰巳午化忌，太阴在酉戌亥子化忌为福论 ↔ 太阳化忌是非. Ảnh hưởng nhat_le_trung_thien, nhat_nguyet_tinh_minh, nhat_nguyet_chieu_bich, hoa_ky_thu_menh. (a) giữ giảm · **(b) chỉ giảm khi hãm**.
10. cu_nhat `nhat_ham`: 巨日命立申宫亦妙, 申宫得地. **(a) bỏ ghi chú** · (b) giữ · (c) chờ E11.
11. kinh_duong_thu_menh: `gap_tu_phu` gắn tứ mộ (Hán: tứ mộ là tuổi sinh); `gap_hoa_tinh` nhàn cung chỉ Mão Dậu (卯酉遇擎羊为闲宫); Kình Hỏa tứ mộ sách tự mâu thuẫn. **(a) giữ cả ba** · (b) theo Hán từng điểm.
12. nhat_nguyet_tang_huy `hoa_loc_hoi`: tr.66 "vô hại" ↔ 命强化禄也无益. (a) giữ · **(b) bỏ**.
13. sat_pha_tham `gap_tuan_triet` với Tham Lang: 喜見空亡，返主端正 (tốt). (a) giữ · **(b) chỉ áp dụng cho Thất Sát**.
14. thai_am_phu_the: nữ mệnh 太阴入庙男女皆贵美夫妇 **(a) thêm ghi chú nữ** · (b) giữ; gặp sát 不克主生离 ↔ tr.82: **(a) giữ** · (b) thêm giảm.
15. ta_huu_phu_the: 左辅右弼谐老 ↔ 决定两妻成. **(a) giữ trung tính**, sửa câu definition "không trang nào dẫn được chương sách".
16. nguyet_lang_thien_mon `tuoi_hop_cach`: tr.154 Bính Đinh Nhâm Quý; Hán Bính Đinh Nhâm Mậu Ất Canh. (a) giữ · (b) theo Hán · **(c) chỉ Bính Đinh Nhâm**.

**Modifier nên thêm, có nguồn Hán, chưa làm:** ta_huu_giap_menh `gap_sat_ky` giảm (火忌冲破，虽富贵不久); loc_ton_tai_bach giảm khi Hỏa Linh Kỵ đồng cung (先无后有); menh_vo_chinh_dieu `gap_cat` tăng (财官二宫有吉星拱照，富贵全美); that_sat_trieu_dau tăng khi Khôi Việt Tả Hữu Xương Khúc hội; tu_phu_dong_cung tăng tuổi Giáp (甲人享幅终身); kinh_duong_quan_loc gặp cát (同吉星权贵); khong_kiep_giap_menh giáp Kỵ giảm (夹忌亦凶), nhiều cát đỡ (吉多凶少虽凶也吉); loc_ma_giao_tri gặp Kình, Hỏa giảm (忌见杀羊火); cu_co_mao_dau Thiên Cơ hóa Kỵ giảm.

**Chữ trong definition/KB cần sửa, không đổi điều kiện:** nhat_nguyet_phu_mau (Hán nói thẳng cho Thái Dương), nhat_nguyet_tang_huy ("chưa đối chiếu bản gốc"), tu_phu_dong_cung (câu Tỵ Hợi có trong Hán: 紫府同临巳亥), van_que_van_hoa (tên cách có trong Hán), loc_ma_giao_tri (Hỏa "không xếp xấu"), loc_ton_dien_trach KB (田园多旺自置: tự gây dựng trước, cát tinh mới thừa hưởng).

Đắc tính và Tứ Hóa so với Hán văn: E7–E14 trong `docs/open-questions.md`, báo cáo `docs/research/2026-12-18-bang-tinh-han-van.md`. that_sat_quan_loc và nhat_sinh_co_ban phụ thuộc E9, E10.

### Đợt 25 — 7 rule mới có nguồn Hán văn (2026-12-19)
Chọn từ `docs/research/2026-12-18-cach-cuc-con-thieu.md`, một lượt viết, một lượt review độc lập (cả 7 đạt sau sửa, `agent_reviewed`). Quét 23.916 lá.
- minh_loc_am_loc 1,38%; nhat_nguyet_hiep_tai_bach 2,75%; nhat_nguyet_dong_lam 1,94%; vu_khuc_thu_vien 0,71%; duong_luong_xuong_loc 2,10%; quyen_loc_sinh_phung 0,31%; khoa_quyen_doi_cung 0,89%.
- Review sửa: nhat_nguyet_dong_lam bỏ `thieu_cat` (báo ít người giúp trên lá có cát tinh ở Mệnh), thay bằng `thieu_khoa_quyen_loc`, thêm `gap_cat`, `gap_sat`, `tuoi_hop_cach`; nhat_nguyet_hiep_tai_bach và vu_khuc_thu_vien thêm `gap_sat`; duong_luong_xuong_loc `nhat_xuong_quan_loc` đòi Thái Dương không hãm.
- Chưa thêm: Tử Phủ Triều Viên (luôn trùng tu_phu_vu_tuong), Đồng Lương Dần Thân (chờ mục 2 ở trên), Tài Ấn Giáp Lộc và Tài Ấm Giáp Ấn (phải đọc lại chữ), 8 cách 定杂局 (luận hạn, cần primitive mới).
- Cần người quyết: (17) vu_khuc_thu_vien — quyển 1 vừa cho Vũ Khúc ở Mão là quý cách, vừa cho Vũ hội sát, hao, tù ở cung Chấn là xấu; **giữ là cách tốt**, KB không hứa quý hiển. (18) quyen_loc_sinh_phung — 二星 **đọc là chính tinh mang Hóa**; nếu là chính hai Hóa thì tuổi Đinh Mệnh Tý bị loại.
- Đề xuất: Hóa Lộc ở cung mộ (化禄…休向墓中藏) xét chung cho mọi rule có Hóa Lộc.

### Review cuối nhánh (2026-12-19)
- nhat_nguyet_chieu_bich: `nhat_nguyet_quyen_loc` chỉ còn tăng khi sao mang Hóa không hãm (trước đó 127/396 lá báo tăng dù sao hãm, trái với am_duong_phan_boi); còn 27% số lá khớp. nhat_nguyet_tinh_minh không có lá nào dính. Áp câu Hán mục Mệnh cung sang Điền Trạch là diễn giải; quyết cùng mục 12.
- phu_bat_cung_chu: thay một test âm ghi sai lá. Sổ `review` của 10 rule đổi hành vi ghi thêm lần sửa này.

### Quyết định 2026-12-19 (người dùng giao tự quyết: "theo đề xuất")
**18 mục ở các đợt 17–25:**
- Giữ nguyên, không đổi điều kiện: 1, 2, 3, 5, 6, 7, 8, 11, 14 (vế gặp sát), 15, 17, 18. Mục 5 giữ vì câu Hán nói "Tứ Sát … lâm hãm địa" còn mơ hồ, theo nó thì 7% lên 16% số lá mang một cách xấu. Mục 6 giữ vì hai điều kiện đã có ở ghi chú; bắt buộc thì còn 0,71%.
- 4: phu_tuong_trieu_vien nhận mọi cung, Mệnh Dần Thân thành ghi chú tăng `dan_than`; 1,46% → 8,38%. Câu phú cùng tên vẫn giữ Dần Thân vì chú Hán viết cho hai cung đó.
- 9: Nhật Nguyệt miếu vượng hóa Kỵ không xấu. Bỏ ghi chú ở nhat_nguyet_tinh_minh, nhat_le_trung_thien; nhat_nguyet_chieu_bich chỉ giảm khi sao hóa Kỵ không miếu vượng (20% → 11%); hoa_ky_thu_menh thêm `nhat_nguyet_sang` (bớt xấu, 8%).
- 10: cu_nhat bỏ `nhat_ham`. 12: nhat_nguyet_tang_huy bỏ `hoa_loc_hoi`. 13: sat_pha_tham `gap_tuan_triet` chỉ áp Thất Sát. 14: thai_am_phu_the thêm `nu_mieu_vuong`. 16: nguyet_lang_thien_mon `tuoi_hop_cach` còn Bính, Đinh, Nhâm.

**Ghi chú mới có nguồn Hán** (tỉ lệ trên số lá khớp cách, 23.916 lá quét):

| Cách | Ghi chú | Chiều | Tỉ lệ |
|---|---|---|---|
| ta_huu_giap_menh | `gap_sat_ky`: Hỏa, Linh, Kỵ ở Mệnh hoặc xung chiếu | giảm | 50% |
| loc_ton_tai_bach | `gap_hoa_linh_ky` đồng cung | giảm | 23% |
| menh_vo_chinh_dieu | `gap_cat`: Tài Bạch và Quan Lộc đều có cát tinh | tăng | 17% |
| that_sat_trieu_dau | `gap_cat`: từ ba trong sáu cát tinh | tăng | 34% |
| tu_phu_dong_cung | `tuoi_giap` | tăng | 9% |
| kinh_duong_quan_loc | `gap_cat` đồng cung | tăng | 25% |
| khong_kiep_giap_menh | `gap_ky` ở Mệnh | giảm | 13% |
| khong_kiep_giap_menh | `gap_cat`: từ ba trong sáu cát tinh | bớt xấu | 39% |
| loc_ma_giao_tri | `gap_hoa_tinh` đồng cung Mã | giảm | 8% |
| cu_co_mao_dau | `thien_co_hoa_ky` (tuổi Mậu) | giảm | 10% |

Ngưỡng số sao và việc áp câu nói về một sao sang thế giáp là diễn giải, ghi `inference` hoặc `note` trong `sources`.

**Câu phú (đợt 16):** đã sửa phiên âm `text` ở 16 câu theo Hán văn. Giữ nguyên điều kiện `when` của mọi câu đã nêu ở đợt 16:
- liem_tuong_mieu đọc 将军 là Thiên Tướng theo bản dịch (decision 008).
- Các câu bị bỏ điều kiện phụ (cần cát tinh, can năm, giờ sinh, kỵ Không Vong) vẫn khớp rộng hơn sách; điều kiện đó để ở `gloss`. Rule cùng tên đã có ghi chú tăng giảm cho các điều kiện này.
- quyet_menh_ngo chưa tính Thiên Lương, Thiên Phủ ở Ngọ dù câu Hán có nhắc.

**Đắc tính (E7–E14):** đổi Thất Sát theo Hán văn, các ô khác giữ; xem decision 006, 008 và `docs/open-questions.md`.

### Đợt 26 — verify độc lập lại 88 rule (2026-12-19)
Sáu agent chỉ đọc, chia theo nhóm; lỗi cao và vừa được kiểm lại bằng script riêng. Kết quả: 68 đạt, 20 cần sửa; 3 lỗi cao, khoảng 20 lỗi vừa, đã sửa hết. Các điểm treo do người dùng giao tự quyết ("tự quyết đi").

**Lỗi cao (báo ngược câu Hán):**
- hoa_ky_thu_menh: Nhật, Nguyệt hãm hóa Kỵ (主大凶) bị báo bớt xấu ở 139/150 lá. Thêm ghi chú giảm `sao_goc_ham` (12%), gồm cả Tham Lang hãm và Liêm Trinh ở Hợi; các lá này không còn `dac_dia`.
- kinh_duong_quan_loc: `gap_cat` chỉ khi Kình Dương nhập miếu, 25% xuống 11%.
- nhat_xuat_phu_tang: bỏ `gap_ky`, Thái Dương ở Mão luôn vượng (áp tiếp quyết định 9).

**Điều kiện đổi:**
- cu_nhat `gap_ky`: trừ Thái Dương ở Dần hóa Kỵ (25% xuống 20%).
- cu_co_mao_dau: thêm `gap_kinh_duong` (Mệnh Mão, 5%).
- kinh_da_giap_menh: thêm `gap_cat` (bớt xấu, 43%).
- ta_huu_giap_menh: `gap_sat_ky` thành `gap_hoa_tinh_ky`, bỏ Linh Tinh (50% xuống 28%).
- dao_hoa_pham_chu: `gap_ta_huu` thành `gap_phu_bat_xuong_khuc`, đòi đủ cặp Tả Hữu hoặc Xương Khúc (51%; tính lẻ từng sao thì 85%).
- loc_ton_thu_menh: `gap_co_khong_kiep` không đòi Hóa Kỵ (忌 là "kỵ gặp"), 15%.
- loc_ma_giao_tri: `gap_hoa_tinh` chỉ khi Hỏa Tinh bình hoặc hãm, 4%.
- thach_trung_an_ngoc: thêm `tuoi_binh_mau` (giảm, 22%).
- Tách nhãn `gap_sat`: ta_huu_no_boc `gap_sat_hao_ky`, thien_phu_tat_ach `gap_sat_dong_cung`, tai_am_thien_di `gap_sat_ky`.

**Giữ nguyên:** thai_duong_phu_the vẫn giảm khi Thái Dương sáng hóa Kỵ (câu 为福论 chỉ nói Mệnh); tai_loc_hiep_ma chỉ nhận Hóa Lộc; nhat_nguyet_hiep_tai_bach vẫn giảm khi giáp hãm.

**Lỗi nhỏ (lượt sau, cùng ngày):** kiểm lại từng mục với Hán văn, trang sách và YAML, rồi sửa lời nguồn, số trang, tỉ lệ cũ, KB; báo cáo gốc ở `docs/research/verify-2026-12-19/`. Không đổi điều kiện khớp của rule nào. Thêm hai ca test (that_sat_quan_loc ở cung trước đây ghi hãm, khoi_viet_giap_menh một sát tinh), bỏ sáu ca trùng hệt. Nhãn `nhat_nguyet_sang` đổi thành "Nhật, Nguyệt sáng".

**Cặp trái chiều, kết luận:** không cặp nào phải đổi rule, hai cách nói hai mặt khác nhau; KB đã thêm phần đọc cùng.
- nhat_nguyet_tang_huy với song_loc (73 lá), loc_ton_thu_menh (50): có tiền, nhưng ít được nhìn nhận, phải qua tranh cãi.
- hoa_linh_giap_menh với loc_ma_giao_tri (106): cơ hội thật, nhịp sống giục giã.
- nhat_sinh_co_ban với song_loc (95), loc_ma_giao_tri (144), và Xương Khúc được cách khác kể là cát: kiếm được, khó giữ.
- kinh_duong_quan_loc với hinh_tu_hiep_an (40): uy có, dễ va quy định.
- Hỏa Tinh được khen ở kinh_duong_thu_menh, tham_vu_dong_hanh nhưng tính là sát ở nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai.

**Vế Hán văn làm thêm (quét 23.916 lá, tỉ lệ trên số lá của cách):**

- ma_lac_khong_vong: thêm `gap_hoa_tinh` (giảm, 25/635).
- tai_loc_hiep_ma: thêm `gap_hoa_tinh` (giảm, 2/33), `gap_thien_hinh` (giảm, 3/33).
- nhat_nguyet_dong_lam: thêm `nhat_nguyet_hoa_ky` (giảm, 35/464) cho Thái Dương ở Sửu, Thái Âm ở Mùi hóa Kỵ ngay Mệnh.
- hoa_ky_thu_menh: `gap_cu_mon` không áp cho Mệnh Thìn tuổi Tân.
- ta_huu_no_boc: không làm được, vì bảng đắc tính không có Tả Phù và Hán văn quyển 1–3 không kể cung nào là vượng.

**Từng cặp ghi chú trái chiều:** liệt kê 625 cặp, tính cả ghi chú mới (một tăng, một giảm, khác rule, cùng hiện trên một lá, dùng chung ít nhất một sao). Không cặp nào phải đổi điều kiện. Mỗi cặp có ít nhất một trong 39 ghi chú hay lặp lại; 39 ghi chú này được thêm đoạn "Đọc cùng các cách khác" nói hai lời nói về hai mặt nào và đọc gộp ra sao.

**Còn lại:** tỉ lệ cũ trong `review.notes` giữ nguyên vì là nhật ký từng đợt. Câu "gặp sát thì lập gia đình muộn" ở `kb/star_palace/thai_duong/phu_the.ham.md`, `phu_the.dac_binh.md` (tr.82 ghi nhầm câu của Thiên Phủ) đã bỏ.

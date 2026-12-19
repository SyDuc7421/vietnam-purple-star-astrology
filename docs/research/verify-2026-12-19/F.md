# Nhóm F: 11 rule và mâu thuẫn chéo trên 88 rule

Chỉ đọc, không sửa repo. Số liệu: 23.916 lá của `engine/tools/sweep_rules.py`. Lá ví dụ ghi (ngày dương, giờ 0–11 từ Tý, giới).
Kết quả: 9 pass, 2 revise. Lỗi cao: 0. Vừa: 6 (2 ở phần 1, 4 ở phần 2). Nhỏ: 7.

## Phần 1. Verdict

| Rule | Verdict | Ghi chú |
|---|---|---|
| chung_thuy_trieu_dong | pass | N1 |
| dao_hoa_pham_chu | revise | V2 |
| luong_trung_hoa_cai | pass | |
| phiem_thuy_dao_hoa | revise | V1 |
| phu_bat_cung_chu | pass | |
| tai_cu_tai_vi | pass | N3; xem V5 |
| tai_du_tu_cuu | pass | N4 |
| thien_am_trieu_cuong | pass | N4 |
| thuy_trung_que_ngac | pass | |
| toa_quy_huong_quy | pass | |
| van_que_van_hoa | pass | N2 |

Với cả 11 rule: mọi `quote_zh` tra ra đúng, đúng `loc`; nhãn trong labels.ts đủ. So với 979fd5d chỉ phần `tests` đổi, `when` và `modifiers` giữ nguyên.

## Lỗi vừa

**V1. phiem_thuy_dao_hoa: KB nói tới một ghi chú không bao giờ hiện.**
- `kb/patterns/phiem_thuy_dao_hoa.gap_tuan_triet.md:9` viết "Cách Sát Phá Tham trên cùng lá ghi Tuần, Triệt là giảm"; definition `engine/src/tuvi_engine/rules/phiem_thuy_dao_hoa.yaml:8-9` nói "ngược chiều sat_pha_tham.gap_tuan_triet, giữ cả hai".
- Từ bb1660f ghi chú đó chỉ áp khi Thất Sát ở Mệnh. Quét: 114 lá có phiem_thuy.gap_tuan_triet, 0 lá có kèm sat_pha_tham.gap_tuan_triet.
- Sửa: bỏ câu "Cách Sát Phá Tham trên cùng lá… Hai lời nói hai mặt" và vế tương ứng trong definition.

**V2. dao_hoa_pham_chu: ghi nguồn sai, và điều kiện bớt thiếu Xương Khúc.**
- `engine/src/tuvi_engine/rules/dao_hoa_pham_chu.yaml:21` ghi "Tả Hữu làm bớt chỉ có ở bản dịch tr.159, không thấy dòng Hán". Có dòng Hán: 若犯帝座無制便為無益之人，得輔弼昌曲夾制則無此論 (quyển 1, 問貪狼所主若何？).
- Câu này kể cả Xương Khúc. 329 lá khớp: 144 có Tả/Hữu ở tam phương, 137 có Xương/Khúc mà không có Tả/Hữu, ví dụ (1944-11-07, 1, nữ).
- Sửa: thay ghi chú inference bằng nguồn `quanshu_zh`. Có thêm Xương Khúc không: Cần người quyết, mục 1.

**V3. cu_nhat.gap_ky (giảm) ngược hoa_ky_thu_menh (bớt xấu), không bên nào giải thích.**
- Cả 84/84 lá có cu_nhat.gap_ky đều có hoa_ky_thu_menh.dac_dia; 20 lá có thêm nhat_nguyet_sang (Thái Dương sáng ở Dần hóa Kỵ, "nhẹ đi hẳn"). Ví dụ (1944-02-17, 0, nam).
- Ở 20 lá đó, `kb/patterns/cu_nhat.gap_ky.md:9` lại dẫn "Thái Dương hãm gặp Hóa Kỵ thì việc gì cũng mờ ám": sai dữ kiện. Nó cũng trái quyết định 2026-12-19 mục 9.
- Sửa: thêm câu đọc cùng hoa_ky_thu_menh; nói câu "Thái Dương hãm" chỉ áp Mệnh Thân. Có bỏ giảm ở 20 lá không: Cần người quyết, mục 2.

**V4. nhat_xuat_phu_tang.gap_ky (giảm) ngược KB của nhat_nguyet_tinh_minh, cách luôn hiện cùng.**
- `engine/src/tuvi_engine/rules/nhat_xuat_phu_tang.yaml:51-54`: khớp 42 lá, 38 lá do chính Thái Dương ở Mão (vượng) hóa Kỵ. Cả 42 lá có nhat_nguyet_tinh_minh, KB bên đó (`:11`) nói Nhật Nguyệt sáng hóa Kỵ "không hạ cách". 19 lá còn có hoa_ky_thu_menh.nhat_nguyet_sang. Ví dụ (1944-01-26, 3, nữ); (1944-01-26, 11, nữ).
- Mục 9 đã bỏ ghi chú này ở tinh_minh và nhat_le_trung_thien, không nhắc nhat_xuat_phu_tang, nên có vẻ bị sót. Nhưng ghi chú có câu Hán riêng: 太阳化忌是非日有目还伤.
- Sửa: Cần người quyết, mục 2.

**V5. nhat_sinh_co_ban và tai_cu_tai_vi: "khó tích lũy" và "số giàu" trên cùng lá.**
- 207 lá, Mệnh Mão hoặc Dậu; 47 lá không có ghi chú tăng nào ở nhat_sinh_co_ban. Ví dụ (1944-02-06, 11, nam); không có ghi chú tăng: (1946-02-23, 11, nam).
- KB nhat_sinh_co_ban: "tiền vào rồi ra nhanh, khó tích lũy". KB tai_cu_tai_vi: "Sách nói gọn là số giàu", "của cải lớn dần theo năm". Không bên nào nhắc bên kia.
- Sửa: thêm đoạn "Đọc cùng" ở cả hai KB: có năng lực kiếm tiền thật, nhưng tính hay đổi hướng làm khó giữ.

**V6. hoa_ky_thu_menh.dac_dia (bớt xấu) ngược ghi chú "gặp Kỵ" (giảm) của nhiều cách.**
- 563/1.097 lá có dac_dia kèm ít nhất một ghi chú giảm vì cùng sao Hóa Kỵ. Ngoài cu_nhat: co_nguyet_dong_luong 92, kinh_duong_thu_menh 67, phu_tuong_trieu_vien 63, nhat_sinh_co_ban 58, am_duong_phan_boi 47, khong_kiep_giap_menh 45, cu_co_mao_dau 33 và 33, tham_hoa_tuong_phung 24, hoa_linh_giap_menh 19, thach_trung_an_ngoc 18.
- KB hoa_ky_thu_menh không có mục "Đọc cùng". phiem_thuy_dao_hoa và thuy_trung_que_ngac đã tự giải thích.
- Sửa một chỗ: thêm vào `kb/patterns/hoa_ky_thu_menh.md` đoạn "Đọc cùng": bớt xấu nói về bản thân (kín đáo, biết giữ); ghi chú giảm ở cách khác nói chỗ vướng của cách đó.

## Lỗi nhỏ

- N1 chung_thuy_trieu_dong: `engine/src/tuvi_engine/rules/chung_thuy_trieu_dong.yaml:19` còn "chờ người quyết", mục 1 đã quyết giữ.
- N2 van_que_van_hoa: `kb/patterns/van_que_van_hoa.md:5,11` nói tên cách là của thông lệ Việt; tên có trong Hán (文桂文华九重贵显, quyển 1, 斗数骨髓赋), chỉ việc gán vị trí Xương Khúc Sửu Mùi là thông lệ. Definition đã ghi đúng.
- N3 tai_cu_tai_vi: `:29` nói Tử Vi, Thiên Phủ, Vũ Khúc và Khoa Quyền chỉ là lời giảng tr.158. Hán quyển 3 có 紫府武曲临财宅更兼权禄富奢翁 (论诸星同垣各司所宜分别富贵贫贱夭寿): đúng ba sao, với Quyền Lộc. Nên thêm nguồn.
- N4 tỉ lệ cũ trong definition: tai_du_tu_cuu `:9` 2,9% (nay 2,69%), thien_am_trieu_cuong `:10` 1,5% (nay 1,34%).
- N5 Văn Xương, Văn Khúc ở Mệnh: nhat_sinh_co_ban.gap_xuong_khuc giảm, còn hoa_ky_thu_menh.gap_cat, loc_ton_thu_menh.gap_xuong_khuc (24 lá), quan_tu_tai_da.gap_cat (29 lá) tăng; KB không nối hai lời. Ví dụ (1944-02-06, 11, nam); (1945-02-14, 11, nam).
- N6 tu_vi_cu_ngo luôn kèm phu_tuong_trieu_vien (213/213) từ khi cách đó nhận mọi cung. KB tu_vi_cu_ngo chưa nhắc; KB phu_tuong_trieu_vien có tả Mệnh Ngọ.
- N7 `kb/patterns/minh_chau_xuat_hai.md:16` nói "Thái Dương hay Thái Âm hóa Kỵ thì có danh mà nhiều phiền"; ở cách này hai sao luôn sáng, trái mục 9.

## Phần 2

### (a) Cặp luôn đi cùng
- Tương đương: kinh_duong_quan_loc = loc_ton_dien_trach (1.993); tham_vu_dong_hanh = nhat_nguyet_hiep_tai (322).
- Tập con (số lá của rule trái):
  - cu_co_mao_dau (334): thai_am_phu_the, thai_duong_phu_the
  - cu_nhat (321): thai_am_phu_the
  - dao_hoa_pham_chu (329): sat_pha_tham, that_sat_quan_loc
  - kinh_da_giap_menh (209): hoa_ky_thu_menh, loc_ton_thu_menh
  - kinh_duong_quan_loc (1993): loc_ton_dien_trach
  - liem_sat_dong_cung (342): sat_pha_tham
  - loc_ma_thien_di (335): loc_ma_giao_tri
  - loc_phung_luong_sat (572): tuan_triet_an_menh
  - loc_ton_dien_trach (1993): kinh_duong_quan_loc
  - luong_trung_hoa_cai (18): loc_ton_thu_menh, song_loc
  - ma_lac_khong_vong (635): tuan_triet_an_menh
  - minh_chau_xuat_hai (213): menh_vo_chinh_dieu, nhat_nguyet_tinh_minh
  - nguyet_lang_thien_mon (214): nhat_nguyet_tinh_minh, nhat_xuat_phu_tang
  - nguyet_sinh_thuong_hai (211): nhat_sinh_co_ban, sat_pha_tham
  - nhat_nguyet_hiep_menh (646): nhat_nguyet_phu_mau
  - nhat_nguyet_hiep_tai (322): nhat_nguyet_hiep_menh, nhat_nguyet_phu_mau, sat_pha_tham, tham_vu_dong_hanh
  - nhat_nguyet_tang_huy (407): thai_am_phu_the
  - nhat_sinh_co_ban (970): sat_pha_tham
  - nhat_xuat_phu_tang (428): nhat_nguyet_tinh_minh
  - phiem_thuy_dao_hoa (385): sat_pha_tham, that_sat_quan_loc
  - quan_than_khanh_hoi (27): nhat_nguyet_chieu_bich, phu_bat_cung_chu, sat_pha_tham, than_cu_tai_bach
  - sinh_bat_phung_thoi (604): tuan_triet_an_menh
  - thach_trung_an_ngoc (335): thai_am_phu_the
  - tham_hoa_tuong_phung (327): sat_pha_tham
  - tham_vu_dong_hanh (322): nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai, nhat_nguyet_phu_mau, sat_pha_tham
  - that_sat_quan_loc (1665): sat_pha_tham
  - that_sat_trieu_dau (688): sat_pha_tham
  - thien_am_trieu_cuong (320): co_nguyet_dong_luong, thai_duong_phu_the, thien_phu_tat_ach
  - thuy_trung_que_ngac (202): co_nguyet_dong_luong
  - tu_phu_dong_cung (363): nhat_nguyet_phu_mau, tu_phu_vu_tuong
  - tu_vi_cu_ngo (213): phu_tuong_trieu_vien, tu_phu_vu_tuong
  - van_que_van_hoa (318): than_cu_thien_di
  - vu_khuc_thu_vien (169): nhat_nguyet_phu_mau, sat_pha_tham

Không tính là lỗi khi hai rule cùng chiều hoặc nói hai cung khác nhau.

### (b) Cặp trái chiều, KB đã giải thích
hoa_ky_thu_menh, kinh_da_giap_menh với loc_ton_thu_menh (209); loc_phung_luong_sat với loc_ton_thu_menh (282), song_loc (197); ma_lac_khong_vong với loc_ma_giao_tri (226); linh_xuong_da_vu với tu_phu_vu_tuong (217); nhat_sinh_co_ban với nguyet_sinh_thuong_hai (211); sinh_bat_phung_thoi với tu_phu_vu_tuong (294), phu_tuong_trieu_vien (125), và câu chung của nó phủ tai_cu_tai_vi (352); tai_du_tu_cuu với tu_phu_vu_tuong (318), tai_cu_tai_vi (217); quan_tu_tai_da với tham_hoa_tuong_phung (109); am_duong_phan_boi với duong_luong_xuong_loc (150) và các cách tốt ở Mệnh (câu chung); luong_trung_hoa_cai với song_loc, loc_ton_thu_menh (18); dao_hoa_pham_chu với chung_thuy_trieu_dong (105), phu_bat_cung_chu (86); van_que_van_hoa với hoa_ky_thu_menh (89). hinh_tu_hiep_an với tu_phu_vu_tuong (337): KB tự nói là cách hai mặt.
Chưa giải thích: V5.

### (c) Cùng dữ kiện, ngược chiều, KB đã giải thích
Tuần Triệt ở Mệnh (tuan_triet_an_menh nói cả hai chiều, luôn có trên lá); Lộc với Không Kiếp hoặc Tuần Triệt (song_loc, loc_phung_luong_sat); Nhật Nguyệt hãm hóa Quyền Lộc (am_duong_phan_boi); minh_chau_xuat_hai.nhat_nguyet_tuan_triet với menh_vo_chinh_dieu.nhat_nguyet_chieu (90); Tham Lang gặp Hỏa Linh ở tứ mộ (sat_pha_tham); Kình Dương đắc địa với ghi chú gặp sát (cần từ hai, ba sát; sat_pha_tham nói còn tùy miếu hãm).
Chưa giải thích: V3, V4, V6, N5.

## Cần người quyết
1. dao_hoa_pham_chu: có thêm Xương Khúc vào điều kiện bớt theo câu Hán không. 夾制 đọc là giáp và chế; lấy tam phương là diễn giải. Đề xuất: thêm, và giữ tam phương cho khớp Tả Hữu.
2. Áp mục 9 (Nhật Nguyệt sáng hóa Kỵ không xấu) cho nhat_xuat_phu_tang.gap_ky (38 lá) và cu_nhat.gap_ky khi Thái Dương ở Dần hóa Kỵ (20 lá) không. Đề xuất: bỏ ở nhat_xuat_phu_tang cho nhất quán; ở cu_nhat giữ giảm khi Cự Môn hóa Kỵ, bỏ khi Thái Dương sáng hóa Kỵ.

## Chưa xác minh
- Trang sách: đọc theo từ khóa, không đọc trọn trang. Chưa đối chiếu ý với: tr.20, 24, 36, 41–44, 57, 68, 70, 72, 80–81, 113, 139, 144, 146, 163.
- pytest: chạy test_rules, test_kb, test_naming (2.000 xanh), không chạy toàn bộ bộ test hay vitest.
- Phần 2(b): xếp tốt/xấu và lọc "KB có nhắc nhau" bằng heuristic, sau đó chỉ đọc KB của các cặp nhiều lá hoặc cùng mảng. Các cặp ít lá chưa đọc, gồm nhat_nguyet_tang_huy với loc_ton_thu_menh (50) và song_loc (73), hoa_linh_giap_menh với loc_ma_giao_tri (106), nhat_sinh_co_ban với song_loc (95) và loc_ma_giao_tri (144).
- Phần 2(c): 415 cặp ghi chú; đã đọc theo nhóm dữ kiện, không đọc từng cặp. Chưa kết luận: kinh_duong_quan_loc.dac_dia với hinh_tu_hiep_an.gap_kinh_duong (27), kinh_duong_thu_menh/tham_vu_dong_hanh tăng vì Hỏa Tinh với nhat_nguyet_hiep_menh/hiep_tai.gap_sat (21).

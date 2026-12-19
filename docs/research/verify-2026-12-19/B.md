# Nhóm B: cách chính tinh thủ Mệnh (16 rule)

HEAD 4cbad33. Chỉ đọc repo. Quét riêng 23.916 lá (`charts()` của sweep_rules.py). `test_rules + test_kb + test_naming`: 2000 test xanh. Không chạy vitest (nhãn ghi chú đối chiếu bằng mắt trong labels.ts, đủ).

Kết quả: 14 pass, 2 revise. 0 lỗi cao, 2 lỗi vừa, 19 lỗi nhỏ. Quy ước: có lỗi vừa trở lên thì revise; pass vẫn có thể kèm lỗi nhỏ.

Đường dẫn rút gọn: `rules/` = engine/src/tuvi_engine/rules/, `kb/` = kb/patterns/.

## Verdict

| Rule | Verdict | Khớp | Lỗi |
|---|---|---|---|
| co_nguyet_dong_luong | pass | 12,51% | N1 |
| cu_co_mao_dau | **revise** | 1,40% | V1, N2 |
| liem_sat_dong_cung | pass | 1,43% | N3, N4 |
| sat_pha_tham | pass | 24,97% | N5, N6 |
| phu_tuong_trieu_vien | pass | 8,38% | N7, N8 |
| tham_vu_dong_hanh | pass | 1,35% | N9, N10 |
| that_sat_quan_loc | pass | 6,96% | N11 |
| that_sat_trieu_dau | pass | 2,88% | không |
| tu_phu_dong_cung | pass | 1,52% | N12, N13 |
| tu_phu_vu_tuong | **revise** | 12,70% | V2 |
| tu_vi_cu_ngo | pass | 0,89% | N14 |
| tu_vi_tu_tuc | pass | 8,41% | không |
| vu_khuc_thu_vien | pass | 0,71% | N15 |
| menh_vo_chinh_dieu | pass | 16,39% | N16, N17 |
| quan_than_khanh_hoi | pass | 0,11% | N18 |
| thach_trung_an_ngoc | pass | 1,40% | N19 |

## Hai điểm được yêu cầu soi thêm

**Đắc tính Thất Sát (0adbdd7).** Engine đúng như decision 008: Tỵ Hợi B, Mão Dậu V, còn lại M (quét 12 chi). Không điều kiện `when` hay modifier nào trong nhóm sai theo giá trị cũ, đắc tính ghi trong test đều là giá trị mới. Còn lời văn cũ ở ba chỗ: N3 (liem_sat), N11 (lời test that_sat_quan_loc), N15 (vu_khuc). KB và nhãn của nhóm không có lời cũ.

**phu_tuong_trieu_vien mở mọi cung.** Đúng câu Hán quyển 3: 命寅申，府相在财帛宫，禄官朝者，上格别宫次之 (Dần Thân thượng cách, cung khác kém hơn). 2003/2003 lá có Phủ ở Quan Lộc, Tướng ở Tài Bạch. Dần Thân Liêm Trinh, Tý Ngọ Tử Vi, Thìn Tuất Vũ Khúc, sáu cung còn lại trống: đúng definition và mục "Theo cung Mệnh" của KB. KB chính và 4 ghi chú khớp rule mới. Chỗ lệch nằm ở rule khác và decision chưa cập nhật theo: V2, N7, N14, N16.

## Lỗi vừa

**V1. cu_co_mao_dau: thiếu phá cách Kình Dương ở Mão (tuổi Giáp).** rules/cu_co_mao_dau.yaml:26-49.
- Hán quyển 3, ngay sau câu rule đang trích (巨机居卯乙辛己丙至公卿): 不贵即富，甲人平常，何也，因甲禄到寅，卯宫有擎羊破格耳. Sách nói thẳng tuổi Giáp Mệnh Mão bị Kình Dương phá cách.
- Definition, sources, KB đều không nhắc. Một Kình Dương không đủ ngưỡng `gap_sat`.
- Quét: 16 lá tuổi Giáp Mệnh Mão có Kình Dương ở Mệnh, 8 lá không có ghi chú nào. Ví dụ 1944-05-15, giờ 2, nam: `cu_co_mao_dau` effects rỗng (lá có `kinh_duong_thu_menh` giảm riêng, nên người xem không mất hẳn cảnh báo).
- Đề xuất: thêm modifier lower `gap_kinh_duong` (palace_has kinh_duong, branch_in [mao]), nguồn câu trên; nhãn đã có sẵn. Thêm KB và test.

**V2. tu_phu_vu_tuong: câu chồng cách sai sau bb1660f.** rules/tu_phu_vu_tuong.yaml:8-10.
- Definition: lá có phu_tuong_trieu_vien "luôn khớp cả rule này", hai rule "đều chỉ ở Mệnh Dần, Thân", "mỗi rule chiếm khoảng 11%".
- Quét: chỉ 51% lá phu_tuong_trieu_vien khớp rule này (sáu cung vô chính diệu thì không); phu_tuong_trieu_vien chiếm 33% lá của rule này, ở cả Tý Ngọ Thìn Tuất.
- kb/tu_phu_vu_tuong.md không có mục "Đọc cùng", nên người mở thẻ này không biết Phủ Tướng Triều Viên là cùng bộ sao (thẻ kia có nói).
- Đề xuất: sửa câu definition theo số trên; thêm "Đọc cùng": cùng bộ sao với Phủ Tướng Triều Viên, Tử Phủ Đồng Cung, không cộng dồn.

## Lỗi nhỏ

- N1 co_nguyet_dong_luong.yaml:12: source ghi "chờ người quyết"; mục 2 đã chốt giữ mọi vị trí (checklist:292). Bỏ cụm này.
- N2 cu_co_mao_dau.yaml:5, 22: `thien_co_hoa_ky` ghi là suy luận, nhưng Hán quyển 2 (一 命宫) có câu gần trực tiếp: 卯酉宫入庙，与天机同度…丁戊生人有成败 (tuổi Đinh, Mậu lúc thành lúc bại). Nên thêm nguồn, dùng được cho cả `cu_mon_hoa_ky`.
- N3 liem_sat_dong_cung.yaml:6-7: "Ở Sửu Mùi hai sao đều đắc" là giá trị cũ; nay Liêm Trinh đắc, Thất Sát miếu (dòng 25 cùng file đã đúng).
- N4 liem_sat_dong_cung.yaml:20-21: hai câu Hán cho `gap_ky` đều kèm 陷地 (hãm địa), còn Sửu Mùi không hãm. Hướng giảm vẫn có tr.152, 159; nên ghi là diễn giải.
- N5 sat_pha_tham.yaml:217: lời test "gap_tuan_triet chỉ xét Thất Sát, Tham Lang" cũ, nay chỉ Thất Sát. Dòng 57, review.notes còn ghi 20% (nay 10%).
- N6 sat_pha_tham.yaml:13, 16: 只恐三方杀破狼 nằm trong quyết Tử Vi nhập hạn, 處空亡犯刑殺遭禍不輕 nằm trong đoạn luận hạn (大小二限…倒限之地), không nói cách ở Mệnh. Cho `gap_tuan_triet` nên dùng 落空亡无威力 (quyển 2, 一 命宫) như that_sat_trieu_dau.
- N7 docs/decisions/006-doi-chieu-nguon-mo.md:85: vẫn chốt phu_tuong_trieu_vien "siết lại… Mệnh Vô Chính Diệu", trái rule hiện tại. Thêm dòng ghi quyết định 2026-12-19.
- N8 kb/phu_tuong_trieu_vien.md (mục Thành cách) dẫn "Thiên Phủ rơi vào Không Vong" cho ghi chú xét Tuần Triệt ở Mệnh. Quét: 584 lá Thiên Phủ bị Tuần/Triệt; 494/596 lá có ghi chú thì Thiên Phủ không bị. YAML đã ghi là diễn giải, KB chưa nói. Sửa lời KB, hoặc xét thêm `void_on: thien_phu`.
- N9 tham_vu_dong_hanh.yaml:4: definition và KB không nêu luôn kèm nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai, sat_pha_tham (322/322 lá), dù review.notes ghi "đã ghi chú". Tỉ lệ trong review.notes cũ (19%, 11%; nay 34%, 16%).
- N10 kb/tham_vu_dong_hanh.md:5, 10: câu "ngoài ba mươi mới phát" ghi tr.20, thực ở tr.19.
- N11 that_sat_quan_loc.yaml:145: lời test "cung trước đây ghi hãm" sai: lá này ở Mùi, trước là đắc. Bốn cung trước đây hãm (Mão, Dậu, Thìn, Tuất; 645/1665 lá khớp) không có test dương nào. Sửa lời, thêm một test ở một trong bốn cung.
- N12 kb/tu_phu_dong_cung.md:5: còn ghi câu Tỵ Hợi "là lỗi của sách, không theo"; definition đã đổi (Hán 紫府同临巳亥, đọc là xung chiếu).
- N13 tu_phu_dong_cung.yaml:18, 24: trích trùng cùng một câu Hán.
- N14 tu_vi_cu_ngo.yaml:9-10 và KB "Đọc cùng": chỉ nêu Tử Phủ Vũ Tướng; nay luôn kèm cả phu_tuong_trieu_vien (213/213 lá). Thêm vào, ghi không cộng dồn.
- N15 vu_khuc_thu_vien.yaml:11, 32: "theo engine Mão không đạt [miếu vượng]" nay chỉ đúng với Vũ Khúc (đắc); Thất Sát đã vượng. Sửa lời, giữ điều kiện.
- N16 menh_vo_chinh_dieu.yaml:21-23: "DSL không có giới tính" sai, rules.py:19 đã có `gender`. Câu "Ngũ hành Mệnh gặp Không…" thiếu "Chưa mô hình hóa". Chồng cách chưa nêu phu_tuong_trieu_vien (25% lá Mệnh trống), KB "Đọc cùng" cũng chưa.
- N17 menh_vo_chinh_dieu.yaml:35, 42: hai source lồng nhau cùng một câu. Hai test dùng cùng một lá 1952-04-02 giờ 9, cùng kết quả.
- N18 quan_than_khanh_hoi.yaml:7-9: chưa nêu luôn kèm than_cu_tai_bach (giờ Tuất) và nhat_nguyet_chieu_bich (27/27 lá).
- N19 thach_trung_an_ngoc.yaml:30, 32: ghi can năm "chưa mô hình hóa", nhưng `year_stem_in` đã có. Hán quyển 2 và 3 cùng nói Tân, Quý, Đinh, Kỷ tốt, Bính, Mậu khó (丁己癸辛生人福厚，丙戊生人主困). Hiện 13/30 lá tuổi Bính được `gap_cat` tăng. Xem mục dưới.

## Cần người quyết

1. thach_trung_an_ngoc, tuổi Bính và Mậu: (a) giữ, chỉ xét Khoa Quyền Lộc; (b) thêm ghi chú giảm cho Bính, Mậu theo Hán, khi đó 13/30 lá tuổi Bính vừa tăng vừa giảm. Đề xuất (b), vì hai quyển cùng nói một ý.

## Mặc định đề xuất

Sửa V1, V2 và các lỗi nhỏ theo hướng ghi ở từng mục. Không đổi quyết định nào trong "Quyết định 2026-12-19".

## Chưa xác minh

- Câu 丙戊主男 trong corpus quyển 3 nghi chép sai từ 丙戊主困 (so với quyển 2); chưa có bản khác để đối chiếu.
- Trang sách: đã tìm từ khóa và đọc đoạn quanh đó cho hầu hết trang dẫn trong `sources`; không đọc trọn từng trang. Trang chỉ dẫn trong KB (vd tr.28, 80, 112, 129, 167) chưa kiểm.
- Nhãn UI chưa chạy vitest.

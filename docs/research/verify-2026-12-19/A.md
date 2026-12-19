# Nhóm A: Nhật Nguyệt, Cự Nhật (16 rule), HEAD 4cbad33

Kết quả: 12 pass, 4 revise. Lỗi: 1 cao, 4 vừa, 10 nhỏ. Repo không bị sửa.
Quy ước verdict: revise khi có ít nhất một lỗi cao hoặc vừa; rule chỉ có lỗi nhỏ ghi pass.

## Verdict

| Rule | Verdict | Lỗi |
|---|---|---|
| am_duong_phan_boi | pass | N7 |
| nhat_le_trung_thien | pass | |
| nhat_nguyet_chieu_bich | pass | N2, N10 |
| nhat_nguyet_dong_lam | pass | N9 |
| nhat_nguyet_hiep_menh | pass | N4, N7 |
| nhat_nguyet_hiep_tai_bach | **revise** | V4 |
| nhat_nguyet_hiep_tai | pass | |
| nhat_nguyet_phu_mau | pass | N1 |
| nhat_nguyet_tang_huy | pass | N5 |
| nhat_nguyet_tinh_minh | pass | N7 |
| nhat_sinh_co_ban | pass | |
| nhat_xuat_phu_tang | **revise** | C1, N3, N4 |
| nguyet_lang_thien_mon | pass | N7 |
| nguyet_sinh_thuong_hai | pass | N4, N8 |
| minh_chau_xuat_hai | **revise** | V3 |
| cu_nhat | **revise** | V1, V2, N6, N10 |

## Lỗi cao

**C1. nhat_xuat_phu_tang `gap_ky` bỏ sót quyết định 9.** `rules/nhat_xuat_phu_tang.yaml:51-54` (nguồn dòng 17), `kb/patterns/nhat_xuat_phu_tang.gap_ky.md:9`, `kb/patterns/nhat_xuat_phu_tang.md:11`.
- Ở cách này Thái Dương luôn ở Mão, vượng. Hán quyển 2, mục 一 命宫: 若太阳在寅卯辰巳午化忌…为福论, nêu đúng cung Mão. Quyết định 9: Nhật Nguyệt miếu vượng hóa Kỵ không xấu.
- Rule còn dựa vào 太阳化忌是非日有目还伤 (quyển 3), chính câu mà definition của nhat_nguyet_tinh_minh đã ghi là không theo.
- Quét: 42 lá có `gap_ky`, 38 do chính Thái Dương hóa Kỵ (mọi lá tuổi Giáp của cách). Cả 38 lá luôn khớp kèm nhat_nguyet_tinh_minh, có KB nói hóa Kỵ "thì không hạ cách".
- Lá cụ thể 1944-01-26, giờ chỉ số 11 (Hợi), nữ, Mệnh Mão: hoa_ky_thu_menh.nhat_nguyet_sang tăng, nhat_xuat_phu_tang.gap_ky giảm. 19 lá Mệnh Mão như vậy; 19 lá còn lại là Mệnh Hợi.
- Sửa: bỏ `gap_ky`. Nếu giữ thì chỉ cho Kỵ của Văn Xương, Văn Khúc đồng cung (4 lá). Sửa KB, sources, và ba test đang chờ `gap_ky` do Thái Dương hóa Kỵ (dob 1974-08-19, 1964-04-13 nam, 1964-04-13 nữ). Test thứ tư có `gap_ky` (1959-02-09) là Kỵ của Văn Khúc.

## Lỗi vừa

**V1. cu_nhat `gap_ky` ở Mệnh Dần.** `rules/cu_nhat.yaml:31-34`, `kb/patterns/cu_nhat.gap_ky.md:9`.
- 84 lá có `gap_ky`: 43 do Cự Môn, 30 do Thái Dương, 11 do Xương Khúc. Trong 30 lá của Thái Dương có 20 lá ở Dần (vượng), thuộc diện 为福论; 10 lá ở Thân (hãm).
- Trên 20 lá đó hoa_ky_thu_menh hiện `nhat_nguyet_sang` (tăng). Ví dụ 1944-02-17, giờ Tý, nam.
- KB giải thích bằng "Thái Dương hãm gặp Hóa Kỵ thì việc gì cũng mờ ám", sai với Mệnh Dần.
- Khác C1 ở chỗ có nguồn ngược: 巨门忌星皆不吉 (quyển 1, 斗数骨髓赋) chê Cự Môn đi cùng Kỵ. Vì vậy hướng rule ghi ở "Cần người quyết"; câu KB về Thái Dương hãm thì phải sửa dù chọn hướng nào.

**V2. KB cu_nhat còn nói "có Hóa Lộc thì đỡ hại".** `kb/patterns/cu_nhat.md:5,13`, `kb/patterns/cu_nhat.gap_ky.md:5,9`.
- Quyết định 12 theo Hán 命强化禄也无益 (quyển 2, 一 命宫), trái với bản dịch tr.66. KB nhat_nguyet_tang_huy đã sửa, KB cu_nhat thì chưa.
- Sửa: bỏ câu này ở cả hai file.

**V3. KB minh_chau_xuat_hai nói hóa Kỵ "có danh mà nhiều phiền".** `kb/patterns/minh_chau_xuat_hai.md:16`.
- Cách này Nhật Mão vượng, Nguyệt Hợi miếu, đúng hai vị trí quyển 2 cho là phúc. Cách luôn khớp kèm nhat_nguyet_tinh_minh (213/213 lá), KB bên đó nói vẫn là phúc.
- 49/213 lá của cách có chính Nhật hoặc Nguyệt hóa Kỵ. Đây là lời KB, không phải modifier.
- Sửa: thay bằng "Nhật Nguyệt đang sáng nên hóa Kỵ không hạ cách".

**V4. nhat_nguyet_hiep_tai_bach nói sai về nguồn của `giap_ham`.** `rules/nhat_nguyet_hiep_tai_bach.yaml:9,24`, `kb/patterns/nhat_nguyet_hiep_tai_bach.giap_ham.md:7`.
- Definition ghi sách không nói riêng về giáp hãm. Quyển 3, mục 财帛 (`docs/classics/quanshu/juan3.txt:653`), ngay sau câu rule trích: 左右财官兼夹拱衣禄丰隆, chú 又或财官在丑日在子月在寅是夹也.
- Nhật Tý, Nguyệt Dần giáp Sửu chính là thế giáp hãm theo bảng engine, và sách xếp dưới câu "y lộc phong long". Quét: 206/657 lá của cách đúng thế này và đang nhận `giap_ham` (giảm).
- Definition dòng 9 cũng ghi Vũ Tham Sửu là "thế trong ví dụ của sách"; ví dụ của sách (dòng 652) chỉ có Thiên Phủ Mùi.
- Sửa chắc chắn: thêm câu Hán này vào sources, bỏ lời "sách không nói", sửa câu về Vũ Tham Sửu. Hướng giảm: xem "Cần người quyết".

## Lỗi nhỏ

- **N1.** nhat_nguyet_phu_mau: `kb/patterns/nhat_nguyet_phu_mau.nhat_nguyet_sang.md:9` còn ghi vế Thái Dương "là suy từ vế hãm". Definition đã sửa: quyển 2 十二父母 có 太阳入庙无克. Ảnh hưởng lời dẫn nguồn ở 868/1954 lá có ghi chú; kết luận không đổi.
- **N2.** nhat_nguyet_chieu_bich: `kb/patterns/nhat_nguyet_chieu_bich.gap_loc_ton.md:9` ghi "Sách nói Nhật Nguyệt ở Điền Trạch gặp Lộc Tồn"; tr.89 và quyển 2 十田宅 chỉ nói Thái Âm. Câu "Lộc Tồn ở Điền Trạch" không thể xảy ra ở cách này vì Lộc Tồn không đóng tứ mộ.
- **N3.** nhat_xuat_phu_tang `tuoi_hop_cach` thiếu nguồn Hán, và Hán tự trái nhau về tuổi Canh: quyển 2 一 命宫 (`juan2.txt:625`) 六庚生人命坐卯宫第一; cùng mục (`juan2.txt:632`) 卯宫…乙辛生人财官格，甲庚生人困. tr.154 cho Canh Tân Ất. Giữ Canh được, nên ghi cả hai câu.
- **N4.** "Tả Phụ" thay vì "Tả Phù" (`kb/glossary.yaml:185`): nhat_nguyet_hiep_menh.md, nhat_nguyet_hiep_menh.gap_cat.md, nhat_xuat_phu_tang.md, nguyet_sinh_thuong_hai.md.
- **N5.** nhat_nguyet_tang_huy thiếu câu Hán trực tiếp cho Mệnh Tỵ: 巨在巳宫日在亥反为不佳 (`juan3.txt:496`); sources mới có tr.34.
- **N6.** cu_nhat: test `gap_ky` duy nhất (dob 1940-01-08, tuổi Kỷ) là Kỵ của Văn Khúc. Không có test cho hai ca chính: Cự Môn hóa Kỵ (Đinh), Thái Dương hóa Kỵ (Giáp).
- **N7.** Lời ở tr.163–164 là "phú nôm cốt tủy" của người Việt (tiêu đề ở tr.162), không phải Toàn Thư. am_duong_phan_boi (definition), nhat_nguyet_hiep_menh.gap_sat, nhat_nguyet_tinh_minh.gap_sat, nguyet_lang_thien_mon.gap_khoa_quyen_loc ghi là "sách". Phú nôm ở tr.89 thì repo đã ghi tách.
- **N8.** nguyet_sinh_thuong_hai `gap_quyen_loc` nhận Quyền, Lộc của mọi sao, còn nhat_nguyet_chieu_bich dùng cùng câu 同左右权禄 lại chỉ nhận của Nhật Nguyệt. 57/98 lá có ghi chú không phải Hóa của Thái Âm. Nên ghi lý do khác nhau vào definition; không cần đổi điều kiện.

- **N9.** nhat_nguyet_dong_lam không xét và cũng không ghi là chưa xét Nhật Nguyệt hóa Kỵ ngay tại Mệnh. Engine cho Nhật ở Sửu, Nhật Nguyệt ở Mùi là đắc, nên cả hai vế của câu Hán đều không chạm tới; nhưng Hán xếp Nhật ở Sửu là hãm (丑宫陷, quyển 2) và Nguyệt ở Mùi là hãm (卯辰巳午未為陷地, quyển 1). Dạng thủ có 17 lá Nhật Sửu hóa Kỵ và 18 lá Nguyệt Mùi hóa Kỵ. Trong khi đó nhat_nguyet_chieu_bich giảm cả khi sao chỉ đắc. Tối thiểu nên ghi "chưa mô hình hóa" vào definition.
- **N10.** nhat_nguyet_chieu_bich và cu_nhat giảm đúng khi sao hãm hóa Kỵ nhưng sources không dẫn vế 若日月陷地化忌，主大凶 (chieu_bich chỉ dẫn vế 为福 và câu Thái Âm hãm ở 十田宅). am_duong_phan_boi, nhat_nguyet_tang_huy đã dẫn.

## Trùng và trái chiều trong nhóm

- Không lá nào có cách sáng và cách hãm của nhóm cùng lúc: am_duong_phan_boi (1889 lá) không cùng lá với rule nào khác trong nhóm.
- nhat_nguyet_hiep_menh.giap_ham và nhat_nguyet_phu_mau.nhat_nguyet_ham khớp nhau ở cả 646 lá.
- Cặp tốt/xấu duy nhất luôn đi cùng: nguyet_sinh_thuong_hai với nhat_sinh_co_ban (211/211). KB đã có mục đọc cùng.
- Trùng toàn phần: nhat_xuat_phu_tang, nguyet_lang_thien_mon, minh_chau_xuat_hai luôn kèm nhat_nguyet_tinh_minh; nhat_nguyet_hiep_tai luôn kèm nhat_nguyet_hiep_menh. Đã chốt không gộp.

Quyết định 9 trong nhóm:

| Rule | Áp đúng? |
|---|---|
| nhat_nguyet_tinh_minh, nhat_le_trung_thien | đúng |
| nhat_nguyet_chieu_bich | đúng: 89 lá sao miếu vượng không giảm, 112 lá sao đắc hoặc hãm có giảm |
| am_duong_phan_boi, nhat_nguyet_tang_huy | đúng, chỉ xét Thái Dương, Thái Âm hãm |
| nhat_xuat_phu_tang | **sai** (C1) |
| cu_nhat | chưa áp ở Mệnh Dần (V1) |
| minh_chau_xuat_hai | rule không xét, KB nói ngược (V3) |

### Vế hai: 若日月陷地化忌，主大凶 (quyển 2, `juan2.txt:1285`)

| Rule | Xử lý khi sao hãm hóa Kỵ |
|---|---|
| am_duong_phan_boi | đúng: cả 382 lá đều có `nhat_nguyet_hoa_ky` (giảm) |
| nhat_nguyet_tang_huy | đúng: 32 lá Nhật hãm hóa Kỵ đều có `nhat_ham_ky` |
| nhat_nguyet_chieu_bich | đúng: 68 lá hãm đều giảm; 44 lá chỉ đắc cũng giảm (diễn giải đã ghi) |
| cu_nhat | đúng ở Mệnh Thân: 10 lá đều giảm |
| nhat_nguyet_dong_lam | không xét (N9) |
| nhat_nguyet_phu_mau, ba cách giáp | không xét Kỵ; sao không ở Mệnh nên câu này không áp trực tiếp, không tính là lỗi |
| nhat_le, tinh_minh, phu_tang, nguyet_lang, nguyet_sinh, minh_chau | Nhật Nguyệt trong cách luôn sáng, vế hai không xảy ra |

**Ngoài nhóm nhưng chạm nhóm: hoa_ky_thu_menh chỉ xử lý vế một.** Khi chính Nhật hoặc Nguyệt hãm hóa Kỵ ở Mệnh, `dac_dia` vẫn báo bớt xấu ở các cung Kỵ được coi là miếu, vượng, và không có ghi chú giảm nào cho vế hai. Quét: 102 lá (Nhật ở Tý 25, Hợi 21, Thân 10, Dậu 7; Nguyệt ở Dần 20, Mão 19). 47 lá trong đó (Nhật Hợi, Dậu; Nguyệt Mão) cùng lúc có am_duong_phan_boi.nhat_nguyet_hoa_ky giảm, nên người xem thấy hai hướng ngược nhau. Ví dụ 1944-10-27, giờ Hợi, nam, Mệnh Hợi. Mức đề xuất: cao. Sửa: không tính `dac_dia` khi Kỵ là của Nhật Nguyệt đang hãm, và cân nhắc thêm ghi chú giảm.

## Cần người quyết

1. **cu_nhat, Mệnh Dần tuổi Giáp (20 lá).** (a) Bỏ giảm khi Hóa Kỵ là của Thái Dương ở Dần, theo quyết định 9; (b) giữ giảm theo 巨门忌星皆不吉, viết lại KB cho đúng Thái Dương sáng. Đề xuất (a), vì câu quyển 2 xét đúng cung Dần.
2. **`giap_ham` (thông lệ, người dùng duyệt 2026-11-28), có bằng chứng mới ở V4.** Câu quyển 3 nói cung Tài, Quan ở Sửu, nên chạm trực tiếp nhat_nguyet_hiep_tai_bach; với nhat_nguyet_hiep_menh, nhat_nguyet_hiep_tai chỉ là liên hệ. (a) Giữ giảm theo thông lệ, ghi rõ sách vẫn tính là cách; (b) bỏ giảm ở Tài Bạch Sửu. Đề xuất (a): câu chú nằm dưới mục nói về Tả Hữu, chỉ xác nhận đó là thế giáp, không so sáng với hãm.

## Chưa xác minh

- Không chạy vitest cho nhãn; đã đối chiếu `labels.ts` bằng mắt, mọi ghi chú của nhóm đều có nhãn.
- Không dựng lại giao diện để xem người xem thấy hai ghi chú trái chiều cạnh nhau ra sao; kết luận dựa trên đầu ra `match_rules`.
- Ngoài nhóm: thai_duong_phu_the.thai_duong_hoa_ky (71 lá) và thai_am_phu_the.thai_am_hoa_ky (102 lá) vẫn giảm khi sao sáng hóa Kỵ. Chưa đọc kỹ hai rule đó; nhóm phụ trách nên xem.

## Đã kiểm

- Mọi `quote_zh` của 16 rule: có trong corpus, đúng `loc`, đã đọc ngữ cảnh quanh câu.
- Trang tr.N: đọc đoạn liên quan ở các trang được dẫn, trừ tr.33, tr.65, tr.69, tr.146 (chỉ dẫn trong KB hoặc là nguồn phụ).
- `pytest tests/test_rules.py tests/test_kb.py tests/test_naming.py`: 2000 test xanh. Bộ đầy đủ không chạy lại.
- Quét 23.916 lá ba lần; script ở `scratchpad/A_nhom/` (tên `A/` trùng file `a` có sẵn trên ổ không phân biệt hoa thường).

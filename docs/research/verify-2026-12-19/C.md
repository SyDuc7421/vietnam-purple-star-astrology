# Nhóm C: Lộc Tồn, Thiên Mã, Tứ Hóa (17 rule, HEAD 4cbad33)

14 pass, 3 revise. 1 lỗi cao, 4 lỗi vừa, 9 lỗi nhỏ. Không sửa file nào trong repo.
Quét: 23.916 lá (tools/sweep_rules.charts). Test: test_rules, test_kb, test_naming 2000 xanh (không chạy toàn bộ 3552).
Mọi quote_zh của 17 rule có trong corpus và loc khớp `find`.

| Rule | Verdict | Ghi chú |
|---|---|---|
| khoa_minh_loc_am | pass | N1 |
| khoa_quyen_doi_cung | pass | |
| loc_ma_giao_tri | pass | N2, Q1 |
| loc_ma_thien_di | pass | Q1 |
| loc_phung_luong_sat | pass | |
| loc_ton_dien_trach | pass | |
| loc_ton_phu_the | pass | N3 |
| loc_ton_tai_bach | pass | N4, N5 |
| loc_ton_thu_menh | revise | V2, V3 |
| minh_loc_am_loc | pass | |
| quyen_loc_sinh_phung | pass | |
| song_loc | pass | N4 |
| tai_loc_hiep_ma | pass | N6, Q2 |
| tam_hoa_lien_chau | revise | V4 |
| duong_luong_xuong_loc | pass | |
| ma_lac_khong_vong | pass | N6 |
| hoa_ky_thu_menh | revise | C1, V1, N7, N8, N9 |

## Lỗi cao

**C1. hoa_ky_thu_menh: Nhật, Nguyệt hãm hóa Kỵ bị báo "bớt xấu", ngược câu Hán** (hoa_ky_thu_menh.yaml:33-36, nguồn cắt câu ở quote 若太阳在寅卯…)
- 卷二 "一 命宫": …化忌为福论，**若日月陷地化忌主大凶，如廉贞在亥化忌是也**；火入泉乡又逢水命人化忌也不为害. Rule lấy vế đầu làm nhat_nguyet_sang, bỏ vế sau; definition không nhắc.
- `dac_dia` chỉ xét độ sáng của Hóa Kỵ, không xét sao gốc. Tr.162 phú nôm câu 11 cũng nói Thái Dương ở Hợi gặp Kình hay Kỵ là rất xấu.
- Quét: 150 lá Nhật/Nguyệt hãm hóa Kỵ ở Mệnh; 139 có ít nhất một ghi chú bớt xấu, 110 chỉ có bớt xấu, 102 có dac_dia. Thêm 20 lá Liêm Trinh Hợi hóa Kỵ, cả 20 có dac_dia và không có giảm.
- Lá: 1944-02-28 giờ 3 nam (Mệnh Tý), 1954-03-10 giờ 4 nam (Mệnh Hợi): ghi chú duy nhất là dac_dia.
- Tham Lang hãm cùng kiểu: 贪狼破军居陷地遇吉化忌终不利 và tr.76; 69 lá, 62 chỉ có bớt xấu (34 có gap_cat).
- Đề xuất: thêm lower `nhat_nguyet_ham_ky`; loại các lá Nhật/Nguyệt hãm và Liêm Trinh Hợi khỏi dac_dia; cân nhắc Tham Lang hãm. Ngũ hành nạp âm (水命人) ghi chưa mô hình hóa. Hợp quyết định mục 9(b) "chỉ giảm khi hãm". KB diễn đạt nhẹ, câu nặng để book_notes. Thêm test Nhật ở Tý/Hợi.

## Lỗi vừa

**V1. hoa_ky_thu_menh: ghi chú ngược chiều không có cách đọc chung** (kb/patterns/hoa_ky_thu_menh.md, mục Thành cách, phá cách)
- 490/2.077 lá (24%) có cả tăng và giảm; 193/209 lá kinh_da_giap có bớt xấu.
- Cả 20 lá Thái Dương hóa Kỵ ở Dần cùng nhận nhat_nguyet_sang ("Nhẹ đi hẳn"), gap_cu_mon và kinh_da_giap ("bại cục"). Lá: 1944-02-17 giờ 0 nam.
- KB chính chỉ bảo "đọc theo các ghi chú đi kèm". Đề xuất một câu: điều bớt xấu nói về bản thân sao, Kình Đà giáp và Cự Môn nói về sức ép chung quanh; có cả hai thì năng lực và danh vẫn có nhưng đường đi vướng.

**V2. loc_ton_thu_menh.gap_co_khong_kiep_ky đòi Hóa Kỵ mà nguồn không nói** (loc_ton_thu_menh.yaml:8, 60 và KB cùng tên)
- 卷二: 天机空劫忌相会: 忌 ở đây đọc tự nhiên là động từ "kỵ gặp nhau". Lời dịch tr.73: "Lộc Tồn rất sợ sao Thiên Cơ với Kiếp Không", không có Hóa Kỵ. KB lại ghi sách nói thêm Hóa Kỵ; `sources` không ghi đây là diễn giải.
- Quét: 81 lá có ghi chú; bỏ Hóa Kỵ thì 300 lá (15% của cách).
- Đề xuất: bỏ vế Hóa Kỵ, đổi tên note_key, KB, nhãn. Nếu giữ thì ghi inference và sửa KB.

**V3. loc_ton_thu_menh.gap_hoa_loc không còn test** (loc_ton_thu_menh.yaml, khối tests)
- Diff 979fd5d..HEAD xóa ca 1948-03-22 giờ 10 (song Lộc đồng cung) mà không thay; 16 rule còn lại đều có test cho mọi modifier. Đây là chỗ duy nhất giữ bản "song Lộc thủ Mệnh" đúng chữ sách. Đề xuất thêm một lá thật có gap_hoa_loc.

**V4. tam_hoa_lien_chau KB còn câu cũ hiện cho người xem** (kb/patterns/tam_hoa_lien_chau.md:16)
- "rule chưa xét, chờ người duyệt", trong khi definition ghi đã duyệt 2026-11-28: không thêm. Sửa thành "ở đây theo tr.48, không tính là giảm".

## Lỗi nhỏ

- N1 khoa_minh_loc_am.md: chỉ giải nghĩa Huynh Đệ, Tử Tức; 101/324 lá có Lộc ngầm ở Điền Trạch, Nô Bộc, Phụ Mẫu, Tật Ách, gồm cả ví dụ tr.153 (Mệnh Hợi, Lộc Dần là Điền Trạch). Dùng lại danh sách của minh_loc_am_loc.
- N2 loc_ma_giao_tri.md ghi 1 trên 11 lá; quét 8,41%, tức 1 trên 12.
- N3 loc_ton_phu_the.md: 妻宜年少, tr.83 "nên lấy vợ ít tuổi" là lời cho nam; KB áp cho cả nữ mà không ghi diễn giải.
- N4 song_loc (definition, KB), loc_ton_tai_bach.gap_hoa_loc: tr.162 "song Lộc doanh thương dị phú" kèm điều kiện Thiên Lương, Thiên Đồng miếu gặp Khôi, Quyền, Kỵ, Linh; đang dẫn như câu chung.
- N5 loc_ton_tai_bach.yaml, test 1944-01-25 giờ 8 nam: note "Hóa Lộc ở tam phương, không đồng cung" không nói ca này kiểm gap_hoa_linh_ky (Linh Tinh đồng cung).
- N6 卷一 xếp 刑杀同宫, 火星同宫 chung nhóm với 陀罗. loc_ma_giao_tri đã có cả ba; tai_loc_hiep_ma trích 刑杀同宫 (yaml:17) nhưng không có modifier (3/33 lá Thiên Hình, 4/33 Hỏa Tinh); ma_lac_khong_vong thiếu Hỏa Tinh (55/635 lá).
- N7 hoa_ky_thu_menh.dac_dia: 忌星入庙反为佳 nằm trong 化忌入限吉凶诀 (tr.106 "Hoá Kị nhập hạn ca"), nói về hạn. Áp cho Mệnh cần ghi inference (tr.49 có dẫn lại chung cho sao).
- N8 hoa_ky_thu_menh: 巨门在辰化忌辛生人返佳 chưa ghi "chưa mô hình hóa"; gap_cu_mon vẫn giảm (2 lá tuổi Tân, Mệnh Thìn).
- N9 Nhãn labels.ts: nhat_nguyet_sang dùng chung "sao miếu vượng", đứng cạnh "đắc địa" không rõ sao nào.

## Cần người quyết

- Q1. Hỏa Tinh miếu đồng cung Thiên Mã. loc_ma_giao_tri.gap_hoa_tinh giảm ở mọi độ sáng; loc_ma_thien_di.gap_hoa_linh chỉ giảm khi bình, hãm. Hai rule luôn khớp cùng nhau. Bằng chứng mới so với quyết định 2026-12-19: tr.162 câu 4 khen Mã gặp Linh Hỏa ở cung miếu; 66/158 lá gap_hoa_tinh là Hỏa miếu, 16 lá ở Thiên Di nhận hai cách xử lý. (a) giữ, ghi lý do khác nhau; (b) giao trì chỉ giảm khi Hỏa không miếu. Nghiêng (b).
- Q2. tai_loc_hiep_ma: Hán 武禄来夹 chỉ ghi 禄, bản dịch tr.142 ghi Hóa Lộc. Nhận cả Lộc Tồn thì có thêm thế giáp ở tuổi Đinh, Kỷ (Mệnh Tỵ) và Quý (Mệnh Hợi): 35 lá có Vũ, Lộc Tồn giáp, so với 33 lá hiện tại (có thể trùng ở tuổi Quý). Mặc định giữ theo bản dịch.

## Đã soi, không có lỗi

- Lộc Tồn và Hóa Lộc: 五财帛, 十田宅, 三妻妾, 七迁移 đều nói Lộc Tồn và rule đúng sao. 明禄暗禄, 双禄, 禄逢两杀 ghi chung; chỗ nhận Hóa Lộc đều có inference hoặc convention.
- Ám là lục hợp: đúng theo lời giảng tr.153; minh_loc_am_loc ghi inference. Đồng cung và tam phương khớp definition ở 17 rule.

## Chưa xác minh

- 忌见杀羊火: 杀 là Kiếp Sát (như KB loc_ma_giao_tri.gap_hoa_tinh viết) hay sát tinh nói chung.
- Nguồn web của tam_hoa_lien_chau (sonchu.vn, lyso.vn) không mở.
- Số liệu quét cũ trong definition (57.258, 75.144 lá) không chạy lại với mẫu đó.

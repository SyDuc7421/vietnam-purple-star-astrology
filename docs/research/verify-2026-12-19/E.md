# Nhóm E: Thân cư và các cung ngoài Mệnh (12 rule, HEAD 4cbad33)

8 pass, 4 revise. 0 lỗi cao, 3 lỗi vừa (lỗi nhãn chạm 3 rule), 8 lỗi nhỏ. Không rule nào sai `when`, sai cung hay sai chiều modifier.

| Rule | Verdict | Khớp (quét hai giới) | Lỗi |
|---|---|---|---|
| than_cu_phu_the | pass | 16,7%, chỉ giờ Tỵ Hợi | N1, N2 |
| than_cu_phuc_duc | pass | 16,7%, chỉ Sửu Mùi | N1 |
| than_cu_quan_loc | pass | 16,7%, chỉ Dần Thân | N1, N2 |
| than_cu_tai_bach | pass | 16,7%, chỉ Thìn Tuất | N1, N2 |
| than_cu_thien_di | pass | 16,7%, chỉ Mão Dậu | N1 |
| than_menh_dong_cung | pass | 16,7%, chỉ Tý Ngọ | N3 |
| ta_huu_no_boc | revise | 15,3% | V2, N4 |
| ta_huu_phu_the | pass | 15,3% | N5 |
| thai_am_phu_the | revise | 8,3% | V3, N6 |
| thai_duong_phu_the | pass | 8,2% | N7, mục cần quyết |
| tai_am_thien_di | revise | 4,0% | V1, V2 |
| thien_phu_tat_ach | revise (chỉ nhãn dùng chung) | 8,4% | V2, N8 |

thien_phu_tat_ach: YAML và KB đạt; revise chỉ vì nhãn V2.

## Lỗi vừa
- V1 tai_am_thien_di, kb/patterns/tai_am_thien_di.md:22. KB: Vũ Khúc ở Thiên Di "sách dặn đừng vội khi việc đang gấp (tr.77)". Hán quyển hai, mục 七迁移: 武曲闹忙中进少不宜静守 (lúc bận rộn mới tiến, không nên ngồi yên). Vế 不宜静守 ngược với bản dịch tr.77 ("cần tĩnh thủ"); chữ 进少 có thể lỗi bản. Câu trước đó của KB khuyên mở rộng thị trường, hợp Hán văn. Sửa: bỏ câu quy cho sách, hoặc ghi hai bản khác nhau; lời khuyên chốt khoản lớn để lại thì ghi diễn giải. Cùng ý ở kb/combos/vu_khuc/that_sat.thien_di.md:14 (ngoài nhóm).
- V2 nhãn gap_sat, frontend/src/lib/chart/labels.ts:62 "gặp nhiều sát tinh", hiện thành huy hiệu ở palace-panel.tsx:44. Ba rule dùng đuôi này với điều kiện khác. Lá có gap_sat mà không đạt ngưỡng 2 đồng cung / 3 tam phương: ta_huu_no_boc 1185/2058 (58%), trong đó 571 lá (28%) không có sát tinh nào đồng cung, chỉ Hao hoặc Kỵ; thien_phu_tat_ach 384/834 (46%); tai_am_thien_di 36/397 (9%, vế Thiên Lương gặp Kình/Kỵ). Lá ví dụ: 1944-01-26, giờ chỉ số 9, nam, Nô Bộc Tuất: chỉ có Hóa Kỵ. Sửa: đổi note_key ta_huu_no_boc (vd gap_sat_hao_ky, nhãn "gặp sát tinh/Hao/Kỵ"); hai rule kia dùng nhãn trung tính "gặp sát tinh" hoặc key riêng.
- V3 thai_am_phu_the, kb/patterns/thai_am_phu_the.thai_am_hoa_ky.md. Thêm nu_mieu_vuong làm nữ mệnh cũng nhận hai lời ngược: "Hôn nhân êm và có tình" và "một bên lo mà không nói, bên kia thấy lạnh nhạt". Trùng 102/192 lá hóa Kỵ ở mỗi giới (53%). KB không giải thích; thai_duong_hoa_ky.md có câu cho trường hợp tương tự. Sửa: thêm một câu (nền vợ chồng vẫn tốt, chỗ vướng là trao đổi) và một test nữ mệnh sáng + hóa Kỵ (test hiện chỉ có nam).

## Lỗi nhỏ
- N1 năm rule than_cu_*: KB gap_tuan_triet (và definition phu_the, quan_loc, tai_bach) ghi chưa có / chưa xác minh trang, trong khi sources đã dẫn 看身安命禄马不落空亡 (谈星要论) và 身坐空亡論榮枯. Nên ghi: ý Thân kỵ Không Vong có Hán văn, biểu hiện cụ thể theo thông lệ.
- N2 test trùng y hệt lá và cung: than_cu_phu_the [1,5], than_cu_quan_loc [1,5,7], than_cu_tai_bach [1,5,8]. Không sai, nhưng số ca thật ít hơn số test.
- N3 than_menh_dong_cung, sources inference: ghi câu của tuyet_gap_sat không có trong Hán văn quyển một đến ba. Câu phú gốc có ở 斗数骨髓赋: 命好身好限好到老荣昌，命衰身衰限衰终身乞丐. Chỉ lời chú Trường Sinh, Tuyệt (tr.151–152) là không thấy. Thêm quote, sửa câu note.
- N4 ta_huu_no_boc: 左辅独守旺相一呼百诺 có điều kiện 旺相; definition không nói rule bỏ vế này. Thêm "chưa mô hình hóa".
- N5 ta_huu_phu_the.md, đoạn Tính chất: nói sách cho giai lão còn thực hành Trung Quốc lo hai lần hôn nhân. Chính Toàn Thư quyển một, mục Hữu Bật, có 若在夫妻位，主人定二婚; và tr.83 ghi thêm ý tiền nhân Việt "lắm vợ". definition đã sửa, KB còn lời cũ.
- N6 thai_am_phu_the.yaml review.notes không ghi lần thêm nu_mieu_vuong ngày 2026-12-19, khác các rule sửa hành vi khác.
- N7 thai_duong_phu_the.ham_gap_sat.md: "Sách cũng cho Thái Dương ở Phu Thê gặp sát thì lập gia đình muộn hợp hơn" dựa câu tr.82 "Có sao Thái Dương vợ yêu thương chồng; gặp Dương Đà…". Hán mục 三妻妾 cùng vị trí là 天府相生宠爱夫主贵见羊陀火铃空劫迟娶免刑: câu của Thiên Phủ, bản dịch ghi nhầm sao. Bỏ câu hoặc dựa vào 陷地加殺，傷妻不吉. Cùng ý ở kb/star_palace/thai_duong/phu_the.ham.md:11, phu_the.dac_binh.md:11 (ngoài nhóm).
- N8 thien_phu_tat_ach definition ghi 8,6%, quét được 8,4%.

## Cần người quyết
Nhật Nguyệt miếu vượng hóa Kỵ ở Phu Thê. Quyết định 9 (2026-12-19) theo 太阳在寅卯辰巳午化忌，太阴在酉戌亥子化忌为福论 chỉ áp các rule Mệnh/chiếu; danh sách ảnh hưởng khi đó không nhắc hai rule Phu Thê. thai_duong_hoa_ky vẫn giảm cả khi sáng: 142/388 lá (37%); thai_am_hoa_ky: 204/384 (53%).
- Thái Âm: giữ giảm. Mục 三妻妾 nói thẳng cho cung này: 太阴入庙…加羊陀火铃空劫耗忌，不克主生离.
- Thái Dương: mục Thê thiếp không có câu tương ứng; câu 为福 thuộc mục Mệnh cung, áp sang Phu Thê là diễn giải. (a) giữ, ghi lý do vào definition; (b) chỉ giảm khi không miếu vượng. Đề xuất (a): web nói riêng cho Phu Thê và KB đã đọc nhẹ.

## Đã kiểm
- Mọi quote_zh của 12 rule tìm thấy đúng loc, đã đọc ngữ cảnh. Câu Hán của cung khác: các câu 空亡 nói về cung Thân nên dùng được cho than_cu_*; modifier sát/cát dẫn đúng mục cung (三妻妾, 五财帛, 六疾厄, 七迁移, 八奴仆, 九官禄, 十一福德).
- Trang 26, 27, 31, 38, 43, 63, 64, 77–84, 88, 90, 91, 141, 151, 152, 155, 159 có nội dung được dẫn (các trang ngoài 64, 77, 78, 82–84, 88, 90, 91 đọc theo dòng lọc từ khóa).
- Giới: dựng 23.916 cặp lá nam/nữ cùng ngày giờ. nam_mieu_vuong 1083/1989 chỉ ở nam, nu_mieu_vuong 1083/1989 chỉ ở nữ; không lá sáng nào thiếu ghi chú. Thái Dương: nam 403, nữ 393 trên 1969 (lệch do Hỏa Linh theo giới).
- Tả Hữu không ở Thiên Di khi sinh giờ Mão Dậu, không ở Phúc Đức khi sinh Sửu Mùi: 0 lá. Tả Phù ở Nô Bộc chỉ giờ Mão, ở Phu Thê chỉ giờ Thân.
- Test của nhóm trong tests/test_rules.py: 250 xanh. Nhãn đủ cho rule và ghi chú.

## Chưa xác minh
- Không mở lại các trang web Trung Quốc; chỉ đối chiếu với docs/research/2026-12-16-nguon-phu-the-nhat-nguyet.md.
- Các tỉ lệ đồng xuất hiện trong KB ("1 trên 12 lá…") không tính lại.

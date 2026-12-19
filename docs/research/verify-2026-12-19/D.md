# Nhóm D: sát tinh, Tuần Triệt, cách giáp cung (16 rule)

HEAD 4cbad33, chỉ đọc. Quét riêng 23.916 lá (`D/scan.py`, cùng `charts()` với sweep.txt). `tests/test_rules.py` + `tests/test_kb.py`: 1991 xanh. Không chạy vitest.
Quy ước: revise = có ít nhất một lỗi cao hoặc vừa. Mọi `quote_zh`/`loc` của 16 rule đều có thật và đúng mục.

| Rule | Verdict | Lỗi |
|---|---|---|
| hinh_tu_hiep_an | pass | N1 |
| hoa_linh_giap_menh | pass | N2 |
| khong_kiep_giap_menh | pass | N3 |
| khong_kiep_phuc_duc | pass | |
| kinh_da_giap_menh | revise | V1 |
| kinh_duong_quan_loc | revise | C1 |
| kinh_duong_tai_bach | pass | |
| kinh_duong_thu_menh | pass | |
| linh_xuong_da_vu | pass | |
| quan_tu_tai_da | pass | |
| sinh_bat_phung_thoi | revise | V2 |
| tuan_triet_an_menh | revise | V2 |
| tham_hoa_tuong_phung | pass | |
| khoi_viet_giap_menh | pass | N4, N5 |
| ta_huu_giap_menh | revise | V3, N6, N7, N8 |
| xuong_khuc_giap_menh | pass | |

## Cao
**C1. kinh_duong_quan_loc `gap_cat` bỏ mất điều kiện miếu** (`rules/kinh_duong_quan_loc.yaml:31`, mới ở bb1660f).
- Hán quyển 2 九官禄: 擎羊入庙最利武职，同吉星权贵，陷地平常，虚名而已. Vế cát tinh nằm trong vế nhập miếu; hãm thì "hư danh mà thôi". Bản dịch tr.80 cũng vậy: "nhập miếu rất lợi cho võ nghiệp thêm cát tinh quyền quí; ở hãm địa bình thường nếu có danh chỉ là hư danh".
- Quét: 265/492 lá có `gap_cat` (54%; 13,3% số lá khớp rule) là Kình hãm. Các lá này nhận cùng lúc `ham_dia` "dễ là hư danh" và `gap_cat` "cứng rắn thành quyền thật". Lá mẫu 1944-06-22 giờ 7 nữ; test dòng 91-107 đang khóa đúng hành vi này.
- Sửa: `all: [brightness_in kinh_duong [M,V,D], palace_has_any …]`, còn 227/1993 = 11,4%. Sửa definition, `kb/patterns/kinh_duong_quan_loc.md` ("Có cát tinh … thì tăng"), `.gap_cat.md`; đổi test dòng 91 thành ca âm cho gap_cat. Thêm tr.80 vào nguồn vế này.

## Vừa
**V1. kinh_da_giap_menh thiếu `gap_cat`** dù cùng câu Hán đã dùng cho khong_kiep_giap_menh.
- Hán quyển 3: 命宫三夹命凶六夹吉，三夹是劫空火铃羊陀是也 … 如吉多凶少虽凶也吉. Nguyên tắc áp cho cả ba thế giáp, gồm Kình Đà. Không Kiếp và Hỏa Linh đã có gap_cat, riêng Kình Đà không. KB (`kinh_da_giap_menh.md`, "Khi nào mạnh, yếu") còn ghi ý này là "theo thông lệ".
- Quét: 89/209 lá (43%) có từ ba cát tinh ở tam phương, hiện không được báo là đỡ.
- Sửa: thêm `gap_cat` raise cùng ngưỡng, kèm quote trên và `inference` cho ngưỡng; thêm KB, test.

**V2. tuan_triet_an_menh `triet_giai_sat` trái chiều với `gap_sat` trên cùng dữ kiện, KB không giải thích.**
- `triet_giai_sat` (`tuan_triet_an_menh.yaml:33-38`) nói ba sát tinh ở tam phương được Triệt chặn, "đến nhẹ hơn". Cùng lá, rule khác nói ba sát tinh đó làm nặng thêm.
- Quét: 1208/1280 lá có triet_giai_sat (94%) cũng có `gap_sat` giảm ở ít nhất một rule khác (đếm cả rule ngoài Mệnh; nhiều nhất sat_pha_tham 325). Với sinh_bat_phung_thoi: 105/604 lá (17%) có cả hai, cùng đếm sát ở tam phương Mệnh.
- `sinh_bat_phung_thoi.md` còn ghi "Triệt gặp sát tinh có thể hóa giải (tr.57), rule chưa xét": sai, rule tuan_triet_an_menh đã xét.
- Sửa (chỉ KB, không đổi điều kiện): `tuan_triet_an_menh.triet_giai_sat.md` thêm câu đọc cùng: ghi chú "gặp nhiều sát tinh" ở cách khác nói có sức ép, ghi chú này nói sức ép đến nhẹ và chậm hơn. Sửa câu cũ ở `sinh_bat_phung_thoi.md`.

**V3. ta_huu_giap_menh `gap_sat_ky` quá rộng, do Linh Tinh không có trong câu nguồn** (`rules/ta_huu_giap_menh.yaml:30`).
- Hán quyển 1 问左辅: 守身命 … 火忌冲破，虽富贵不久: chỉ Hỏa, Kỵ, và nói Tả Phù thủ Thân Mệnh, không nói thế giáp. Câu nói riêng về giáp (quyển 3 左右夹命为贵格 … 若不贵则大富) không nêu phá cách. Đoạn 右弼 ghi 羊陀火忌冲破, cũng không có Linh. `sources` chỉ khai diễn giải cho thế giáp, không khai việc thêm Linh.
- Quét: khớp 328/656 (50%); nền trên mọi lá, cùng điều kiện, là 41%, nên ghi chú gần như không phân biệt được gì riêng cho cách này. Riêng Linh (không Hỏa, không Kỵ) là 144/328 (44%) số lần khớp.

| Phương án | Tỉ lệ |
|---|---|
| Hiện tại (Hỏa, Linh, Kỵ; bất kỳ) | 50% |
| Bỏ Linh | 28% (184) |
| Từ hai trong ba sao | 16% (104) |
| Đủ Hỏa và Kỵ | 1,1% (7) |

- Đề xuất: bỏ Linh. KB gốc đổi "khoảng một nửa" thành "khoảng ba trên mười". Đây là mục đã chốt 2026-12-19 nên đưa vào "Cần người quyết".

## Nhỏ
- N1 hinh_tu_hiep_an: câu 106 ở tr.159, không phải tr.158, và nói Liêm Trinh ở Quan Lộc ("ư Quan Lộc"). Sai ở definition và `hinh_tu_hiep_an.liem_hoa_ky.md`. Điều kiện vẫn đứng được nhờ tr.29 và 遇刑忌則膿血不免.
- N2 hoa_linh_giap_menh `gap_cat`: Hán ghi 吉多尚可，惟夹忌…凶, tức có Kỵ thì nhiều cát cũng không đỡ. 8 lá (2,4%) nhận cả gap_cat và gap_ky; KB gap_cat nên thêm một câu.
- N3 khong_kiep_giap_menh: definition còn ghi thế giải có Khôi Việt "chưa thấy nguồn sách nên chưa đưa vào", và `convention` còn ghi "chưa thành modifier", trái với gap_cat mới. Quote 如吉多凶少虽凶也吉 khai hai lần.
- N4 khoi_viet_giap_menh: tr.157 là "Khôi Việt **đối chiếu**, Giả Nghị niên thiếu đăng khoa", lời giảng "giáp mặt nhau", tức xung chiếu, không phải giáp Mệnh. Bỏ khỏi definition, `sources` và nguồn KB. Nguồn chính 魁钺夹命为奇格, tr.46 vẫn đủ.
- N5 khoi_viet_giap_menh: ca biên "một sát tinh chưa đủ giảm" bị xóa từ 979fd5d, không có ca ghi rõ thay thế.
- N6 ta_huu_giap_menh: `sources` còn tr.80 nhưng definition không còn dùng.
- N7 ta_huu_giap_menh: mọi test có gap_sat_ky đều có Hỏa hoặc Linh; không có ca chỉ Hóa Kỵ.
- N8 nhãn `gap_sat_ky` "gặp sát tinh/Hóa Kỵ" dùng chung; ở ta_huu_giap_menh chỉ tính Hỏa, Linh, nên người xem có Kình, Đà, Không, Kiếp ở Mệnh sẽ không hiểu vì sao không hiện.

## Câu hỏi soi thêm
- **Nguồn có nói thế giáp không?** khong_kiep `gap_ky` (夹忌亦凶, ngay sau 劫空夹命为败局) và `gap_cat` (三夹 … 吉多凶少虽凶也吉): có, nói thẳng. hoa_linh `gap_cat` (lời chú của chính câu 火铃夹命): có. ta_huu `gap_sat_ky`: không, là diễn giải.
- **Ngưỡng ba trong sáu:** chấp nhận được, giữ. Nền mọi lá 36,7%; hoa_linh 24%, khong_kiep 39%. Lưu ý ở khong_kiep kết quả nghiêng theo giờ sinh: giờ Tỵ, Hợi 58,5% (Xương Khúc luôn cùng ở tam phương), giờ Sửu 19%, Mùi 22%. Nâng lên bốn thì khong_kiep còn 9,6%.
- Vế "hung ít" chưa mô hình hóa: 15/253 lá khong_kiep có gap_cat đồng thời có từ ba sát tinh ở tam phương. Ít, không cần sửa.

## Cần người quyết
1. ta_huu_giap_menh `gap_sat_ky` (chốt 2026-12-19 ở 50%). Bằng chứng mới: nền 41%, Linh không có trong câu Hán và một mình gây 44% số lần khớp. Đề xuất bỏ Linh, còn 28%.

## Mặc định đề xuất
C1, V1, V2 và các mục nhỏ: sửa như đã ghi.

## Chưa xác minh
- Có thể đọc 火 trong 火忌 là gọi tắt 火铃 (gồm Linh); không thấy câu nào trong quyển 1-3 xác nhận cho Tả Hữu.
- Nội dung "theo thông lệ" trong KB không đối chiếu nguồn ngoài.
- Nhãn UI đọc bằng mắt, không chạy vitest.

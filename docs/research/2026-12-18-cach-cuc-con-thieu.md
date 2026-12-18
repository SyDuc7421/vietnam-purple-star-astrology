# Cách cục còn thiếu rule: đối chiếu danh mục Renhuai123/ziwei-doushu với 全書 卷一–三 (2026-12-18)

## 1. Nguồn và cách làm

- Danh mục: 83 mục `name`/`source` trong `lib/ziwei/patterns*.ts` của repo GitHub `Renhuai123/ziwei-doushu` (giấy phép MIT), rút bằng `engine/tools/pattern_catalog.py` ngày 2026-12-18. **Chỉ dùng tên làm danh sách kiểm**: không chép code, không dùng dữ liệu điều kiện hay lời luận của repo đó. Chuỗi `source` của họ ghi 《紫微斗数全书·…》 cho cả những tên không có trong 卷一–三, nên không lấy làm căn cứ.
- Hán văn: `docs/classics/quanshu/juan{1,2,3}.txt` (紫微斗數全書 卷一–三, Wikisource, public domain). Mọi câu Hán dưới đây đã kiểm bằng `tuvi_engine.classics.find` và chép đúng ký tự của corpus (kể cả chữ sai sẵn như 戍 thay 戌, 幅 thay 福). "Không có trong 卷一–三" chỉ có nghĩa là không có trong ba quyển này; có thể có ở 卷四–六, 全集 hoặc sách hiện đại.
- Đối chiếu rule: đọc `when` của 81 file `engine/src/tuvi_engine/rules/*.yaml` (working tree ngày 2026-12-19, sau commit ba52152; các rule đang được đối chiếu Hán văn song song nên `sources` có thể còn đổi).
- Quét lá thật (script ở scratchpad, không lưu repo): 40.464 lá, sinh 1940-02-10 đến 2000-02-10, bước 13 ngày, đủ 12 giờ, cả hai giới (đủ 60 năm can chi). Tỉ lệ là phần lá có điều kiện đúng ở cung đang xét; điều kiện ứng viên viết bằng primitive có sẵn và chạy bằng `rules.evaluate`.

- Cột `in_quanshu` của catalog chỉ tìm chữ giản thể, trong khi nửa đầu 卷一 (太微賦, 重補斗數彀率…) là phồn thể, nên bỏ sót; bảng dưới đã tìm tay thêm bằng chữ phồn.

Tóm tắt: 83 mục (79 tên khác nhau; 日月夹命, 君臣庆会, 府相朝垣, 明珠出海 lặp hai lần) gồm **50 mục đã có rule** (46 tên), **31 mục chưa có rule nhưng có câu Hán trùng tên hoặc gần nghĩa trong 卷一–三**, **2 mục không có nguồn Hán trong corpus**. "Đã có" gồm cả rule chỉ phủ một phần (ghi trong bảng).

## 2. Bảng đối chiếu 83 mục

Cột "全書": quyển · mục nơi có câu định nghĩa hoặc câu tương ứng (không liệt kê chỗ tên chỉ xuất hiện tình cờ, như bảng an sao 卷二). "=" là trùng tên; "~" là tên khác chữ nhưng cùng nghĩa.

| # | Tên Hán | Hán Việt | Rule | 全書 卷一–三 | Điều kiện theo Hán văn (diễn ý) |
|---|---|---|---|---|---|
| 1 | 君臣庆会 | Quân Thần Khánh Hội | `quan_than_khanh_hoi` | 卷一 定贵局; 卷三 天府 | Tử Vi cùng Tả Hữu thủ Mệnh, gặp thêm Tướng, Vũ, Âm càng hay; 卷三 lại dùng tên này cho Phủ Tướng Lương (xem §4) |
| 2 | 紫府同宫 | Tử Phủ Đồng Cung | `tu_phu_dong_cung` | 卷一 骨髓赋; 卷三 紫微 | Tử Phủ đồng cung thủ Mệnh Dần/Thân, không sát; tuổi Giáp tốt |
| 3 | 府相朝垣 | Phủ Tướng Triều Viên | `phu_tuong_trieu_vien` | 卷一 定贵局; 卷三 天府 | Mệnh Dần/Thân, Phủ Tướng ở Tài, Quan chiếu về |
| 4 | 阳梁昌禄 | Dương Lương Xương Lộc | chưa | ~ 卷三 天梁; 卷二 一命宫 (文昌) | Thái Dương, Thiên Lương, Văn Xương, Lộc hội nhau: đỗ đầu thi cử |
| 5 | 武贪格 | Vũ Tham | `tham_vu_dong_hanh` | ~ 卷一 骨髓赋; 卷三 贪狼 | Vũ Tham thủ Thân/Mệnh: trước nghèo sau giàu, ba mươi tuổi mới phát |
| 6 | 杀破狼 | Sát Phá Tham | `sat_pha_tham` | 卷二 一命宫 (chỉ nhắc trong bài ca hạn Tử Vi) | Bộ Sát Phá Tham tam hợp; 卷一–三 không có câu định nghĩa thành cách |
| 7 | 机月同梁 | Cơ Nguyệt Đồng Lương | `co_nguyet_dong_luong` | 卷一 骨髓赋; 卷三 天机 | Cơ Nguyệt Đồng Lương làm lại viên; chú Hán: chỉ luận khi Mệnh Dần/Thân |
| 8 | 廉贞天相格 | Liêm Trinh Thiên Tướng | chưa | không | 卷一–三 chỉ có câu xấu Liêm Tướng gặp Kình (天相廉贞擎羊), không có cách tốt (卷二 chỉ nói Thiên Tướng hóa giải cái xấu của Liêm Trinh) |
| 9 | 武曲七杀 | Vũ Sát | chưa | ~ 卷一 定富贵贫贱十等论 (武职论) | Vũ Khúc, Thất Sát tọa Mệnh miếu vượng, thêm Quyền Lộc, Khôi Việt: võ chức |
| 10 | 天同天梁格 | Đồng Lương | chưa (luôn kèm `co_nguyet_dong_luong`) | ~ 卷一 骨髓赋; 卷三 天梁 | Đồng Lương hội ở Dần/Thân |
| 11 | 日月同宫 | Nhật Nguyệt Đồng Cung | chưa | ~ 卷三 太阳太阴拱照 | Nhật Nguyệt cùng thủ Mệnh/Thân ở Sửu Mùi; tam phương không cát thì xấu; thủ không bằng chiếu |
| 12 | 日月夹命 | Nhật Nguyệt Giáp Mệnh | `nhat_nguyet_hiep_menh` | 卷一 定贵局; 卷三 | Nhật Nguyệt giáp Mệnh, Mệnh không Không Vong, có cát tinh |
| 13 | 巨日同宫 | Cự Nhật Đồng Cung | `cu_nhat` | 卷一 骨髓赋; 卷三 巨门 | Cự Nhật thủ Mệnh Dần (Thân cũng tốt) |
| 14 | 石中隐玉 | Thạch Trung Ẩn Ngọc | `thach_trung_an_ngoc` | 卷一 骨髓赋, 女命骨髓赋; 卷二; 卷三 | Cự Môn thủ Mệnh Tý/Ngọ, thêm Khoa Quyền Lộc |
| 15 | 明珠出海 | Minh Châu Xuất Hải | `minh_chau_xuat_hai` | 卷一 定贵局 (见前批注); 卷三 | Mệnh Mùi, Nhật Mão, Nguyệt Hợi |
| 16 | 紫微入命 | Tử Vi nhập Mệnh | chưa | ~ 卷二 一命宫 (紫微守命最为良) | Tử Vi thủ Mệnh nói chung; là luận sao, không phải cách cục |
| 17 | 辅弼夹命 | Tả Hữu Giáp Mệnh | `ta_huu_giap_menh` | ~ 卷三 左辅右弼 (左右夹命) | Tả Hữu giáp Mệnh (ví dụ Mệnh Sửu, Tả Tý, Hữu Dần) |
| 18 | 昌曲夹命 | Xương Khúc Giáp Mệnh | `xuong_khuc_giap_menh` | 卷三 文昌文曲 | Xương Khúc giáp Mệnh (ví dụ Mệnh Sửu, Xương Dần, Khúc Tý) |
| 19 | 魁钺夹命 | Khôi Việt Giáp Mệnh | `khoi_viet_giap_menh` | 卷三 魁钺 | Khôi Việt giáp Mệnh (ví dụ Mệnh Thìn, Khôi Mão, Việt Tỵ) |
| 20 | 双禄朝垣 | Song Lộc Triều Viên | `song_loc` | ~ 卷三 禄存 (双禄重返); 卷一 骨髓赋 (合禄拱禄) | Lộc Tồn và Hóa Lộc cùng hội Mệnh |
| 21 | 三奇加会 | Tam Kỳ Gia Hội | `tam_hoa_lien_chau` (gần) | ~ 卷三 科权禄 (科权禄合) | Khoa Quyền Lộc hội Mệnh (xem §4 về độ hẹp của rule) |
| 22 | 羊陀夹忌 | Dương Đà Giáp Kỵ | `kinh_da_giap_menh` | 卷三 擎羊 | Hóa Kỵ thủ Mệnh, Kình Đà giáp |
| 23 | 火铃夹命 | Hỏa Linh Giáp Mệnh | `hoa_linh_giap_menh` | 卷三 火星 | Hỏa Linh giáp Mệnh là bại cục; nhiều cát còn đỡ, sợ nhất giáp Kỵ |
| 24 | 空劫夹命 | Không Kiếp Giáp Mệnh | `khong_kiep_giap_menh` | ~ 卷三 劫空 (劫空夹命); 卷一 骨髓赋 | Không Kiếp giáp Mệnh là bại cục; giáp Kỵ càng xấu |
| 25 | 廉杀羊 | Liêm Sát Dương | chưa | ~ 卷三 廉贞 | Liêm Trinh, Kình Dương (Thất Sát) ở Quan Lộc: lời nặng về hình ngục |
| 26 | 巨火羊 | Cự Hỏa Dương | chưa | ~ 卷一 骨髓赋; 卷三 巨门 | Cự Môn, Hỏa Tinh, Kình Dương: lời nặng về tự hại |
| 27 | 铃昌陀武 | Linh Xương Đà Vũ | `linh_xuong_da_vu` | ~ 卷一 骨髓赋 (铃昌罗武) | Linh, Xương, Đà, Vũ: câu nói về **hạn**, không về Mệnh |
| 28 | 马头带箭 | Mã Đầu Đới Tiễn | `kinh_duong_thu_menh` (Ngọ, một phần) | 卷三 天同 | Đồng/Tham cùng Kình ở Ngọ, tuổi Bính Mậu: giàu và sang (bí danh của #50) |
| 29 | 化禄入财 | Hóa Lộc nhập Tài | chưa | ~ 卷一 骨髓赋 (权禄守财官之位) | Quyền, Lộc giữ cung Tài, Quan; câu Hán nói chung hai Hóa, không tách Hóa Lộc ở Tài |
| 30 | 化权入官 | Hóa Quyền nhập Quan | chưa | ~ 卷一 骨髓赋 (cùng câu #29) | như #29 |
| 31 | 机月同梁三星会 | Cơ Nguyệt Đồng Lương (ba sao) | chưa (`co_nguyet_dong_luong` đòi đủ bốn) | không | Bản nới hiện đại |
| 32 | 辅弼同会 | Phụ Bật Đồng Hội | chưa | ~ 卷三 左辅右弼 | Tả Hữu ở Mệnh hoặc Thiên Di là phúc dày, ở tam phương kém hơn |
| 33 | 魁钺同会 | Khôi Việt Đồng Hội | chưa (`toa_quy_huong_quy` là dạng đối cung) | ~ 卷三 魁钺 | Khôi Việt ở Mệnh/Thân tốt nhất, tam phương kém hơn |
| 34 | 科权双会 | Khoa Quyền Song Hội | chưa | ~ 卷一 骨髓赋 (科权对拱) | Khoa, Quyền đối chiếu nhau qua Mệnh: thi cử vượt bậc |
| 35 | 财荫夹印 | Tài Ấm Giáp Ấn | chưa | = 卷一 定富局 | Thiên Tướng thủ Mệnh, Vũ Khúc và Thiên Lương giáp: **không thể xảy ra** (xem §3) |
| 36 | 日月夹财 | Nhật Nguyệt Giáp Tài | `nhat_nguyet_hiep_tai` (chỉ dạng Mệnh) | = 卷一 定富局; 太微賦, 彀率 (日月夾財); 卷三 财帛 | Vũ Khúc thủ Mệnh, Nhật Nguyệt giáp; cung Tài Bạch cũng vậy |
| 37 | 财禄夹马 | Tài Lộc Giáp Mã | `tai_loc_hiep_ma` | = 卷一 定富局 | Thiên Mã thủ Mệnh, Vũ Khúc và Lộc giáp; Mã ở đất sinh vượng càng hay |
| 38 | 荫印拱身 | Ấm Ấn Củng Thân | chưa | = 卷一 定富局 | Thân cư Điền Trạch, Lương Tướng chiếu: **không thể xảy ra** (Thân không bao giờ cư Điền) |
| 39 | 日月照璧 | Nhật Nguyệt Chiếu Bích | `nhat_nguyet_chieu_bich` | = 卷一 定富局 | Nhật Nguyệt ở Điền Trạch, ở mộ khố càng hay |
| 40 | 金灿光辉 | Kim Xán Quang Huy | `nhat_le_trung_thien` | = 卷一 定富局 | Thái Dương đơn thủ Mệnh Ngọ (Ngọ luôn đơn thủ, quét) |
| 41 | 日月夹命 | (lặp #12) | `nhat_nguyet_hiep_menh` | = 卷一 定贵局 | như #12 |
| 42 | 日出扶桑 | Nhật Xuất Phù Tang | `nhat_xuat_phu_tang` | = 卷一 定贵局 | Thái Dương Mão thủ Mệnh, hoặc thủ Quan Lộc |
| 43 | 月落亥宫 | Nguyệt Lạc Hợi Cung | `nguyet_lang_thien_mon` | = 卷一 定贵局 | Thái Âm Hợi thủ Mệnh (còn gọi 月朗天门) |
| 44 | 月生沧海 | Nguyệt Sinh Thương Hải | `nguyet_sinh_thuong_hai` | = 卷一 定贵局 | Thái Âm Tý thủ Điền Trạch |
| 45 | 辅弼拱主 | Phụ Bật Củng Chủ | `phu_bat_cung_chu` | = 卷一 定贵局 | Tử Vi thủ Mệnh, Tả Hữu chiếu; giáp cũng tính (rule đã thêm vế giáp) |
| 46 | 君臣庆会 | (lặp #1) | `quan_than_khanh_hoi` | = 卷一 定贵局 | như #1 |
| 47 | 财印夹禄 | Tài Ấn Giáp Lộc | chưa | = 卷一 定贵局 | Lộc thủ Mệnh, Lương Tướng giáp: **không thể xảy ra** (xem §3) |
| 48 | 禄马佩印 | Lộc Mã Bội Ấn | chưa | = 卷一 定贵局 | Mã có Lộc, Thiên Tướng đồng cung |
| 49 | 坐贵向贵 | Tọa Quý Hướng Quý | `toa_quy_huong_quy` | = 卷一 定贵局, 问天魁天钺 | Khôi Việt một ngồi Mệnh, một chiếu |
| 50 | 马头带剑 | Mã Đầu Đới Kiếm | `kinh_duong_thu_menh` (Ngọ, một phần) | = 卷一 骨髓赋, 定贵局, 太微賦 (馬頭帶劍); 卷三 擎羊 | Kình Dương ở Ngọ thủ Mệnh; chú 定贵局 "马有刃" đọc chữ thì không thể có |
| 51 | 七杀朝斗 | Thất Sát Triều Đẩu | `that_sat_trieu_dau` | = 卷一; 卷三 七杀 | Thất Sát thủ Mệnh Dần Thân Tý Ngọ |
| 52 | 日月并明 | Nhật Nguyệt Tịnh Minh | `nhat_nguyet_tinh_minh` | = 卷一 骨髓赋, 定贵局 | Nhật Nguyệt cùng sáng chiếu Mệnh (Nhật Thìn Nguyệt Tuất…) |
| 53 | 明珠出海 | (lặp #15) | `minh_chau_xuat_hai` | = 卷一 定贵局 | như #15 |
| 54 | 日月同临 | Nhật Nguyệt Đồng Lâm | chưa | = 卷一 骨髓赋; ~ 卷三 | Mệnh Sửu, Nhật Nguyệt đồng cung ở Mùi chiếu về: tài hầu bá |
| 55 | 刑囚夹印 | Hình Tù Giáp Ấn | `hinh_tu_hiep_an` (khác điều kiện, §4) | = 卷一 定贵局, 太微賦 (刑囚夾印, nghĩa xấu) | Thiên Hình, Liêm Trinh cùng ở Thân/Mệnh: người võ dũng |
| 56 | 科权禄拱 | Khoa Quyền Lộc Củng | `tam_hoa_lien_chau` (gần, hẹp hơn) | = 卷一 骨髓赋, 十等论, 定贵局 | Khoa Quyền Lộc củng chiếu Mệnh |
| 57 | 贪火相逢 | Tham Hỏa Tương Phùng | `tham_hoa_tuong_phung` | = 卷一 定贵局 | Tham Lang, Hỏa Tinh cùng thủ Mệnh, cả hai miếu vượng |
| 58 | 武曲守垣 | Vũ Khúc Thủ Viên | chưa | = 卷一 定贵局 | Vũ Khúc thủ Mệnh ở Mão, cung khác không tính |
| 59 | 府相朝垣 | (lặp #3) | `phu_tuong_trieu_vien` | = 卷一 定贵局 | như #3 |
| 60 | 紫府朝垣 | Tử Phủ Triều Viên | chưa (luôn kèm `tu_phu_vu_tuong`) | = 卷一 骨髓赋, 合格诀; 卷三 紫微 | Mệnh Dần/Thân, Tử Vi và Thiên Phủ chiếu về, thêm Lộc, cát càng hay |
| 61 | 文星暗拱 | Văn Tinh Ám Củng | chưa | = 卷一 骨髓赋; ~ 卷三 文昌 | Văn tinh "ám củng" Mệnh: đỗ đạt sớm (vị trí không nói rõ) |
| 62 | 权禄生逢 | Quyền Lộc Sinh Phùng | chưa | = 卷一 定贵局 | Hóa Quyền, Hóa Lộc cùng thủ Mệnh ở đất miếu vượng; hãm thì không phải |
| 63 | 羊刃入庙 | Dương Nhận Nhập Miếu | `kinh_duong_thu_menh` (modifier `dac_dia`) | = 卷一 定贵局 | Kình Dương thủ Mệnh tứ mộ, gặp cát |
| 64 | 巨机居卯 | Cự Cơ Cư Mão | `cu_co_mao_dau` | = 卷一 定贵局; 卷三 巨门 | Cự Cơ thủ Mệnh Mão (Dậu thì không bền) |
| 65 | 明禄暗禄 | Minh Lộc Ám Lộc | chưa | = 卷一 骨髓赋; 卷三 禄存 | Một Lộc ở Mệnh, một Lộc ở cung ám hợp (lục hợp) |
| 66 | 科明暗禄 | Khoa Minh Lộc Ám | `khoa_minh_loc_am` | = 卷一 定贵局; ~ 骨髓赋 (科明禄暗) | Hóa Khoa ở Mệnh, Lộc ở cung lục hợp |
| 67 | 金舆扶驾 | Kim Dư Phù Giá | chưa | = 卷一 定贵局 | Tử Vi thủ Mệnh, Nhật Nguyệt giáp: **không thể xảy ra** (quét 0 lá); 彀率 dùng tên gần giống cho Tử Vi ở mộ khố (金輿捧櫛) |
| 68 | 生不逢时 | Sinh Bất Phùng Thời | `sinh_bat_phung_thoi` | = 卷一 定贫贱局 | Mệnh gặp Không Vong, có Liêm Trinh |
| 69 | 禄逢两杀 | Lộc Phùng Lưỡng Sát | `loc_phung_luong_sat` | = 卷一 定贫贱局 | Lộc ở Mệnh bị Không Vong, thêm Không Kiếp |
| 70 | 马落空亡 | Mã Lạc Không Vong | `ma_lac_khong_vong` | = 卷一 定贫贱局 | Mã gặp Không Vong, Lộc xung hội cũng vô ích |
| 71 | 日月藏辉 | Nhật Nguyệt Tàng Huy | `nhat_nguyet_tang_huy` | = 卷一 定贫贱局 | Nhật Nguyệt phản bối gặp Cự Môn |
| 72 | 财与囚仇 | Tài Dữ Tù Cừu | `tai_du_tu_cuu` | = 卷一 定贫贱局 | Vũ Khúc, Liêm Trinh chia nhau thủ Thân Mệnh |
| 73 | 一生孤贫 | Nhất Sinh Cô Bần | `nhat_sinh_co_ban` | = 卷一 定贫贱局 | Phá Quân hãm thủ Mệnh |
| 74 | 君子在野 | Quân Tử Tại Dã | `quan_tu_tai_da` | = 卷一 定贫贱局, 問紫微 | Tứ Sát thủ Thân/Mệnh ở đất hãm (§4) |
| 75 | 两重华盖 | Lưỡng Trùng Hoa Cái | `luong_trung_hoa_cai` | = 卷一 定贫贱局 | Lộc Tồn, Hóa Lộc thủ Mệnh gặp Không Kiếp |
| 76 | 风云际会 | Phong Vân Tế Hội | chưa (hạn) | = 卷一 定杂局 | Thân Mệnh yếu nhưng hai hạn gặp Lộc Mã |
| 77 | 锦上添花 | Cẩm Thượng Thiêm Hoa | chưa (hạn) | = 卷一 定杂局; 骨髓赋 | Hạn rời sao xấu sang đất tốt; 骨髓赋 dùng cùng chữ cho 明禄暗禄 |
| 78 | 禄衰马困 | Lộc Suy Mã Khốn | chưa (hạn) | = 卷一 定杂局 | Hạn gặp Thất Sát, Lộc Mã gặp Không Vong |
| 79 | 衣锦还乡 | Y Cẩm Hoàn Hương | chưa (hạn) | = 卷一 定杂局 | Trẻ không thuận, sau bốn mươi vào vận mộ khố |
| 80 | 步数无依 | Bộ Số Vô Y | chưa (hạn) | = 卷一 定杂局 | Các hạn nối nhau không phân rõ tốt xấu |
| 81 | 水上驾星 | Thủy Thượng Giá Tinh | chưa (hạn/lưu niên) | = 卷一 定杂局 | Năm tốt năm xấu xen nhau |
| 82 | 吉凶相伴 | Cát Hung Tương Bạn | chưa (hạn) | = 卷一 定杂局 | Mệnh có chủ tinh: hạn tốt thì phát, hạn suy thì không |
| 83 | 枯木逢春 | Khô Mộc Phùng Xuân | chưa (hạn) | = 卷一 定杂局 | Mệnh suy mà hạn tốt |

Bí danh, trùng lặp:

- 马头带箭 (#28) và 马头带剑 (#50) là một cách; Renhuai tách hai mục.
- 日月同宫 (#11, Nhật Nguyệt thủ Mệnh) và 日月同临 (#54, Nhật Nguyệt đồng cung chiếu Mệnh) là hai thế khác nhau của cùng cặp sao; 卷三 so sánh trực tiếp (日月守命不如照合并明).
- 武曲守垣 (#58) là tập con của 武曲七杀 (#9): Vũ Khúc ở Mão luôn đồng cung Thất Sát (264/264 lá).
- 天同天梁 (#10) là tập con của `co_nguyet_dong_luong` (546/546 lá).
- 紫府朝垣 (#60, Mệnh Dần/Thân) là tập con của `tu_phu_vu_tuong` (1.124/1.124 lá); 53% số lá đó khớp luôn `phu_tuong_trieu_vien` (Mệnh Liêm Trinh), 47% còn lại là Mệnh Vũ Tướng.
- 双禄朝垣 (#20) = `song_loc`; 三奇加会 (#21) và 科权禄拱 (#56) cùng gần với `tam_hoa_lien_chau`; 辅弼夹命 (#17) nằm trong `ta_huu_giap_menh`, còn dạng "夹之亦然" của 辅弼拱主 (#45) đã được `phu_bat_cung_chu` gộp vào.
- 羊刃入庙 (#63) là modifier `dac_dia` của `kinh_duong_thu_menh`, không phải rule riêng.

## 3. Nên thêm rule

### 3.1 Có nguồn Hán, chưa có rule, xếp theo ích lợi cho người xem

Tỉ lệ khớp tính trên 40.464 lá, quét ở cung ghi trong cột điều kiện.

| Hạng | Cách | Câu Hán (卷 · mục) | Điều kiện bằng DSL (lời) | Khớp | Mảng nói được gì cho người xem |
|---|---|---|---|---|---|
| 1 | 明禄暗禄 Minh Lộc Ám Lộc | 「明禄暗禄锦上添花」卷一 骨髓赋; 「明禄暗禄位至公卿」卷三 禄存 | scope menh: (`palace_has` hoa_loc và `six_harmony` có loc_ton) hoặc (`palace_has` loc_ton và `six_harmony` có hoa_loc) | 1,18% (476 lá; chỉ 18 lá trùng `khoa_minh_loc_am`) | Tiền bạc: có nguồn lợi thấy được và nguồn lợi ngầm (người nâng đỡ, thu nhập phụ); sự nghiệp ổn. DSL sẵn, cùng khuôn `khoa_minh_loc_am`. Đọc "ám" là lục hợp: diễn giải, theo rule đó |
| 2 | 日月夹财 ở cung Tài Bạch (mở rộng #36) | 「武守命日月来夹是也，财帛宫亦然」卷一 定富局; 「日月夾財，不權則富」卷一 太微賦; 「日月夹财加吉曜不贵则富」「如财帛宫在未天府星守，日在午月在申夹财是也」卷三 财帛 | scope tai_bach: `flank` [thai_duong, thai_am]; modifier giáp sáng / giáp hãm, có cát tinh (加吉曜) | 2,69% (1.090), chia gần đều: giáp sáng 546 (Tài Mùi có Thiên Phủ 232, Tài Sửu có Vũ Tham 314), giáp hãm 544. Không lá nào trùng `nhat_nguyet_hiep_tai` | Tiền bạc, nói thẳng vào cung Tài: có nguồn đỡ hai bên, dễ tích lũy. Nguồn dày nhất danh sách (bốn chỗ). Ví dụ của 卷三 là thế giáp sáng, nên dạng giáp hãm cần hạ (theo thông lệ, như rule ở Mệnh). Nên viết rule riêng, không nới rule Mệnh |
| 3 | 日月同临 / 日月同宫 Nhật Nguyệt đồng cung (chiếu hoặc thủ Mệnh) | 「日月同临官居侯伯」卷一 骨髓赋; 「日月同未命安丑侯伯之材」「日月命身居丑末三方无吉反为凶」「日月守命不如照合并明」卷三 太阳太阴拱照; 「如日月同宫，看人之生时。日喜太阳，夜宜太阴」卷三 | Dạng chiếu: `branch_in` [suu], `no_main_star`, `opposite_has_any` thai_duong và thai_am. Dạng thủ: `palace_has_all` [thai_duong, thai_am] (chỉ Sửu Mùi). Modifier: ba phương không cát (lower), sinh ngày/đêm (`birth_hour_in`) | Chiếu Mệnh Sửu 0,47% (192); thủ Mệnh 1,36% (552: Sửu 360, Mùi 192) | Tính cách hai mặt (cương nhu, nóng lạnh), quan hệ với cha mẹ; câu sách cho cách đọc rõ: chiếu tốt hơn thủ, cần cát tinh ở tam phương. Thủ Mệnh không bao giờ khớp `nhat_nguyet_tinh_minh` (Nhật luôn D); hiện chưa rule nào nói riêng về thế này |
| 4 | 武曲守垣 / 武曲七杀 Vũ Sát | 「武守命卯宫是也，余不是」卷一 定贵局; 「如武曲七杀坐命庙旺宫又得三台八座加化权禄及天魁天钺并拱主为武职」卷一 十等论 | `palace_has_all` [vu_khuc, that_sat] (chỉ Mão Dậu); modifier raise cho Mão (定贵局), raise khi Quyền/Lộc + Khôi Việt hội (十等论) | 1,35% (Mão 264, Dậu 282) | Nghề: quyết đoán, hợp việc kỹ thuật, quân sự, quản lý cứng rắn; tiền đến từ sức làm. Lưu ý: 十等论 có thể chỉ liệt kê hai sao chứ không đòi đồng cung; 卷三 「武曲庙垣威名赫奕  辰戍丑未生人安命在辰戍宫为四墓」 lại cho Thìn Tuất mới là 庙垣, trái với 定贵局: ghi cả hai |
| 5 | 阳梁昌禄 Dương Lương Xương Lộc | 「天梁太阳昌禄会胪传第一名」卷三 天梁; 「会阳梁禄存财官昭卓」卷二 一命宫 (文昌) | `palace_has_any` [thai_duong, thien_luong] + `trine_has_all` [thai_duong, thien_luong, van_xuong] + `trine_has_any` [loc_ton, hoa_loc] | 2,09% (846); bỏ vế Mệnh có Dương/Lương thì 4,61% (khá rộng) | Học hành, thi cử, nghề chuyên môn, khu vực công. Đòi Mệnh có Dương hoặc Lương là diễn giải để thu hẹp |
| 6 | 紫府朝垣 Tử Phủ Triều Viên | 「紫府朝垣食禄万钟」卷一 骨髓赋; 「紫府朝垣活禄逢终身福厚至三公  命坐寅申再加吉星妙」卷三 紫微 | `branch_in` [dan, than] + `trine_has_all` [tu_vi, thien_phu] + `not palace_has_any`/`not opposite_has_any` [tu_vi, thien_phu] (cùng khuôn `phu_tuong_trieu_vien`) | 2,78% (1.124), luôn kèm `tu_phu_vu_tuong` | Sự nghiệp có nền, được cấp trên/tổ chức đỡ. Vì luôn trùng `tu_phu_vu_tuong`, có thể làm modifier raise của rule đó thay vì rule mới |
| 7 | 权禄生逢 Quyền Lộc Sinh Phùng | 「二星守命庙旺是也，陷不是」卷一 定贵局 | `palace_has_all` [hoa_quyen, hoa_loc] + chính tinh mang Hóa ở M/V (`brightness_in`) | 0,70% (284) không xét sáng; khoảng 0,26% khi loại chính tinh D/B/H (xấp xỉ) | Có quyền và có lộc cùng lúc: hợp vị trí quản lý, tự kinh doanh. Chỉ có ở tuổi Giáp (Liêm Phá), Ất (Cơ Lương), Đinh (Đồng Âm), Kỷ (Vũ Tham), Tân (Cự Nhật) |
| 8 | 科权双会 Khoa Quyền đối chiếu | 「科权对拱跃三汲于禹门」卷一 骨髓赋 | Khoa ở Mệnh và Quyền ở xung chiếu, hoặc ngược lại (`palace_has` + `opposite_has_any`) | 0,83% (334) | Học vấn, thi cử, thăng tiến nhờ danh tiếng chuyên môn |
| 9 | 同梁寅申 (天同天梁) | 「寅申最喜同梁会」卷一 骨髓赋; 「梁同机月寅申位一生利业聪明」卷三 天梁 | Modifier raise của `co_nguyet_dong_luong`: `palace_has_all` [thien_dong, thien_luong] + `branch_in` [dan, than] | 1,35% (546) | Thông minh, sống bằng nghề ổn định; làm rõ câu 「命在寅申方论」 mà rule hiện chưa xét (definition đã ghi) |
| 10 | 财印夹禄 Tài Ấn Giáp Lộc (đọc lại) | 「禄守命梁相来夹是也，入财亦然」卷一 定贵局 | Đọc chữ (Lương Tướng giáp) không thể có: Thiên Lương luôn kề Thiên Tướng. Đọc lại theo tên (财 = Vũ Khúc, 印 = Thiên Tướng): `palace_has_any` [loc_ton, hoa_loc] + `flank` [vu_khuc, thien_tuong] | 0,81% (326; Mệnh Dần Thân; 84% kèm `loc_ma_giao_tri`) | Tiền bạc, được người có của và người có chức nâng đỡ. Là diễn giải, cần ghi rõ |
| 11 | 财荫夹印 Tài Ấm Giáp Ấn (đọc lại) | 「相守命武梁来夹是也，田宅宫亦然」卷一 定富局 | Đọc chữ (Vũ Lương giáp Tướng) không thể có: Vũ Khúc và Thiên Tướng luôn cách nhau số cung chẵn. Đọc lại (财 = Lộc, 荫 = Thiên Lương): `palace_has` thien_tuong + `flank` [thien_luong, hoa_loc] | 1,31% (530) với Hóa Lộc; với Lộc Tồn 0,85% nhưng khi đó Kình Dương luôn thủ Mệnh (344/344) | Tiền bạc, nhà đất; cũng xét ở Điền Trạch theo câu Hán. Là diễn giải |

Ít ích hoặc chưa nên thêm:

| Cách | Câu Hán | Lý do |
|---|---|---|
| 禄马佩印 | 「马前有禄印星同宫是也」卷一 定贵局 | Mã + Lộc + Thiên Tướng đồng cung ở Mệnh chỉ 0,06% (24 lá, tuổi Giáp, Canh); "马前" không rõ nghĩa |
| 文星暗拱 | 「文星暗拱贾谊允矣登科」卷一 骨髓赋; 「文科拱照贾谊年少登科」卷三 | Vị trí "ám củng" không rõ; đọc là Xương/Khúc ở cung lục hợp thì khớp 15,2%, không phân biệt |
| 魁钺同会 | 「魁钺命身多折桂」卷三 魁钺 | Khôi/Việt ở Mệnh, đủ hai sao ở tam phương: 9,99%, quá rộng; `toa_quy_huong_quy` đã có dạng mạnh |
| 辅弼同会 | 「右弼左辅终身福厚」「在命宫迁移是也，三方次之」卷三 | Tả Hữu đồng cung Mệnh 1,39% (luôn Thân cư Tài Bạch, giờ Thìn/Tuất); lời chú 「左右同宫披罗衣紫」 trong corpus rối, nên viết sau khi có bản đối chiếu |
| 化禄入财, 化权入官 | 「出世荣华权禄守财官之位」卷一 骨髓赋 | Hóa Lộc ở Tài 8,09%, Hóa Quyền ở Quan 8,41%: rộng, là luận sao theo cung hơn là cách cục; hợp viết ở KB Tứ Hóa theo cung |
| 紫微入命 | 「紫微守命最为良」卷二 一命宫 | Luận sao thủ Mệnh, không phải cách cục |
| 金舆扶驾 | 「紫微守命前后有日月来夹是也」卷一 定贵局 | Không thể xảy ra: Tử Vi không bao giờ bị Nhật Nguyệt giáp (0/40.464) |
| 荫印拱身 | 「身临田宅梁相拱冲是也，勿坐空亡」卷一 定富局 | Không thể xảy ra theo cách an Thân (Thân chỉ cư Mệnh, Phúc, Quan, Di, Tài, Phu) |
| 廉杀羊, 巨火羊 | 「廉贞羊杀居官禄」卷三; 「巨火擎羊终身缢死」卷一 骨髓赋 | Lời nặng (hình ngục, tự hại): chỉ để ở `book_notes`; phần sát tinh đã có ở `liem_sat_dong_cung.gap_sat` |
| 定杂局 8 cách (#76–83) | 「身命虽弱二限逢禄马是也」 v.v. 卷一 定杂局 | Đều nói về **hạn** (đại hạn, tiểu hạn, lưu niên); DSL hiện chỉ xét lá gốc. Cần primitive mới (xét cung đại hạn/lưu niên) |

### 3.2 Có trong danh mục Renhuai nhưng không có trong 卷一–三

Không có nguồn Hán trong corpus, chưa thêm: 廉贞天相格, 机月同梁三星会. (紫微入命, 化禄入财, 化权入官, 阳梁昌禄, 武贪格, 天同天梁格, 日月同宫, 辅弼夹命, 双禄朝垣, 三奇加会, 空劫夹命, 廉杀羊, 巨火羊, 铃昌陀武, 辅弼同会, 魁钺同会, 科权双会 không có đúng tên trong corpus nhưng có câu cùng hoặc gần nghĩa, đã xếp ở trên.)

## 4. Rule hiện có mà Hán văn cho điều kiện khác (chỉ báo, chưa sửa)

| Rule | Câu Hán | Khác biệt | Số liệu |
|---|---|---|---|
| `hinh_tu_hiep_an` | 「天刑廉贞同临身命主武勇之人」卷一 定贵局 | Hán: Thiên Hình, Liêm Trinh **cùng ở** Mệnh (hoặc Thân), không nhắc Thiên Tướng. Rule: Thiên Tướng thủ Mệnh, Hình và Liêm ở tam phương. 太微賦 lại luận xấu: 「刑囚夾印，刑杖惟司」 (rule đã trích cả hai câu) | Hình Liêm đồng cung Mệnh 286 lá (0,71%, luôn giờ Tỵ, Thân cư Phu Thê); chỉ 44 lá khớp rule; rule có 724 lá ngoài cách đọc Hán |
| `tam_hoa_lien_chau` | 「科权禄拱名誉昭彰」卷一 骨髓赋; 「科权禄合富贵双全」卷三 | Hán chỉ cần ba Hóa củng chiếu Mệnh. Rule đòi mỗi Hóa một cung trong Mệnh, Tài, Quan (bỏ Thiên Di, bỏ hai Hóa đồng cung) hoặc dạng liên châu | Đủ ba Hóa ở tam phương tứ chính (bất kỳ cách xếp): 1.962 lá (4,85%), rule trùng 444; rule thêm 186 lá dạng liên châu |
| `nhat_nguyet_hiep_tai` | 「武守命日月来夹是也，财帛宫亦然」卷一 定富局; 「如财帛宫在未天府星守，日在午月在申夹财是也」卷三 财帛 | Hán tính cả Nhật Nguyệt giáp cung Tài Bạch (ví dụ Thiên Phủ thủ Tài Mùi); rule chỉ xét Mệnh | Tài Bạch có Thiên Phủ, Nhật Nguyệt giáp: 588 lá (1,45%); Tài Bạch bất kỳ: 1.090 lá (2,69%); xem hạng 2 ở §3 |
| `tai_loc_hiep_ma` | 「马守命武禄来夹是也，逢生旺尤妙」卷一 定富局 | "禄" không nói là Hóa Lộc; rule chỉ nhận Hóa Lộc | Vũ Khúc + Lộc Tồn giáp Mã: 46 lá, trong đó 26 lá mới (tuổi Kỷ, Đinh) |
| `tham_hoa_tuong_phung` | 「谓二星守命同居庙旺是也」卷一 定贵局; 「论贪狼遇火名为火贵格 三合照身命是也」卷一 女命骨髓赋 | Hán đòi cả Tham và Hỏa miếu vượng; và cho Hỏa ở tam hợp chiếu cũng thành cách. Rule chỉ xét đồng cung, `mieu_vuong` chỉ xét Tham Lang | Tham thủ Mệnh, Hỏa ở tam phương mà không đồng cung: 759 lá (1,88%), chưa rule nào bắt |
| `nhat_nguyet_chieu_bich` | 「日月临田宅宫是也，喜居墓库」卷一 定富局 | Hán: Nhật Nguyệt ở Điền Trạch, mộ khố là điểm cộng. Rule thêm dạng Thìn/Tuất (một sao ở Điền, một sao xung chiếu) ngang hàng với dạng đồng cung; definition chưa ghi đó là diễn giải | Dạng Thìn/Tuất: 1.122 lá (2,77%) |
| `quan_tu_tai_da` | 「谓四杀守身命而言临陷地是也」卷一 定贫贱局 | Hán: Tứ Sát thủ Thân/Mệnh ở đất hãm (đọc tự nhiên là sát tinh hãm); không nói chính tinh. Rule đòi chính tinh hãm và còn nâng khi sát đắc địa. Thân chưa xét. 卷一 問紫微 dùng cùng tên cho nghĩa khác: 「更與諸殺同宮，或諸吉合照，君子在野，小人在位」 | chưa quét riêng |
| `kinh_duong_thu_menh` | 「天同贪羊陀居午位丙戌镇御边疆」「为马头带箭富且贵」「马头带剑，吉多勿论」卷三; 「馬頭帶劍，鎮衛邊疆」卷一 太微賦 | Hán cho Kình ở Ngọ cùng Thiên Đồng hoặc Tham Lang là giàu sang, nhiều cát thì không luận xấu; 太微賦 cũng khen, trái với 骨髓赋 (非夭折则主刑伤). Rule giảm mọi Kình ở Ngọ (người dùng duyệt 2026-11-28, theo bản dịch tr.50) | Kình Ngọ + Đồng/Tham: 86 lá (0,21%; 13% số lá Kình Ngọ); tuổi Bính, Mậu luôn đúng vì Kình chỉ ở Ngọ với hai tuổi này |
| `quan_than_khanh_hoi` | 「紫微左右同守命是也，更会相武阴妙上」卷一 定贵局; 「天府天相天梁同君臣庆会」卷三 天府 | Rule bắt buộc Vũ, Tướng (thực tế luôn thỏa) và bỏ Thái Âm mà câu Hán nêu là điểm cộng. 卷三 dùng cùng tên cho Phủ Tướng Lương, chưa mô hình hóa | nhỏ |
| `co_nguyet_dong_luong` | 「机月同梁作吏人」「命在寅申方论，加吉不论，无吉无杀亦是平常人，凶杀空劫化忌为下格」卷三 天机 | Hán chỉ luận cách khi Mệnh Dần/Thân; rule không giới hạn (definition đã ghi "chưa xét vị trí") | Đồng Lương Dần Thân 546 lá; xem hạng 9 ở §3 |
| `khong_kiep_giap_menh` | 「劫空夹命为败局」「假如命安在亥宫，劫在子宫，空在亥宫是也」「岁限行到亦凶，夹忌亦凶孤贫刑伤」卷三 劫空 | Ví dụ trong corpus tự mâu thuẫn (Không phải ở Tuất mới là giáp), nên không dùng ví dụ để định vị. Vế "giáp Kỵ cũng xấu" chưa có modifier (rule chỉ có `gap_loc`) | nhỏ |

Ghi nhận thêm (không phải lỗi rule): bảng đắc tính 卷三 ghi 「七杀 庙辰戌丑未寅申 旺子午卯酉」, tức Thất Sát vượng ở Mão Dậu, trong khi engine cho hãm. Decision 008 đã biết mâu thuẫn này và giữ engine; câu Hán là thêm một bằng chứng cho phía "vô hãm", liên quan trực tiếp tới cách 武曲守垣 (Vũ Sát Mão) ở §3.

Quan hệ vị trí mới thấy khi quét (để bổ sung danh sách quan hệ cố định): Vũ Khúc và Thiên Tướng luôn cách nhau số cung chẵn, Thiên Lương luôn kề Thiên Tướng; Tử Vi không bao giờ bị Nhật Nguyệt giáp; Vũ Khúc ở Mão/Dậu luôn đồng cung Thất Sát, Đồng Lương chỉ đồng cung ở Dần/Thân; Tả Hữu đồng cung Mệnh thì luôn Thân cư Tài Bạch; Nhật Nguyệt đồng cung luôn có Thái Dương đắc (D).

# KB: việc còn lại (làm giàu luận giải)

Cập nhật 2026-10-31. Đã xong: bỏ giới hạn độ dài (prompt p7); `kb/to_hop/` 260 tổ hợp cho 14 chính tinh, đã review đối chiếu sách, entry nào cũng khớp được trên lá số thật; viết lại đủ 45 cách cục theo sách. Xem `git log` từ `f18ddd0`.

## 1. Đã quyết (2026-10-31)

- **Lưỡng Trùng Hoa Cái:** giữ rule (cả Lộc Tồn lẫn Hóa Lộc), sửa `gloss` trong glossary thành "và".
- **Linh Xương Đà Vũ:** giữ ở Mệnh (entry đã ghi phần này theo thông lệ).
- **Cự Nhật:** giữ rule, không mở rộng thế chiếu từ Thân.
- **~23 entry to_hop có cách hiểu câu sách chưa chắc:** giữ hết, mỗi entry có thêm dòng trong `sources`: "cách hiểu của tác giả, chờ chuyên gia xác nhận". Tìm bằng `grep -rl "chờ chuyên gia xác nhận" kb/to_hop`. Chi tiết từng điểm:
  - "Không Vong" hiểu là Tuần Triệt: `tham_lang_tuan_triet.menh`, `vu_khuc_tuan_triet.tai_bach`, `thien_phu_khong_vong.menh`, `.tai_bach`.
  - Điều kiện rộng hơn lời sách: `tham_lang_khong_kiep.menh`, `tu_vi_pha_quan_kinh_da.menh`, `thien_phu_tu_sat.menh`, `cu_mon_kinh_da.menh`, `thai_am_thai_duong_tu_sat.tat_ach`, `thai_am_thai_duong_xuong_khuc_ta_huu.quan_loc`, `thai_am_thien_co_xuong_khuc.menh`.
  - `thien_phu_quyen_loc.*`: "quyền lộc" hiểu là ≥ 2 trong Hóa Quyền, Hóa Lộc, Lộc Tồn.
  - `vu_khuc_tham_lang.tai_bach`, `.dien_trach`: chưa loại Hỏa Linh khỏi "không gia ác sát".
  - `thien_tuong_sat_tinh.phuc_duc`, `that_sat_kinh_hinh.menh`, `thien_co_sat_tinh.tat_ach`, `thien_luong_hoa_da.menh`, `thien_co_xuong_khuc.menh` (câu ở tr.68, tr.147), `thai_duong_xuong_khuc_khoi_viet.tai_bach` ("Bài Tạch" hiểu là Tài Bạch).

  - Lô 2026-11-07 (nhóm `chung`): `tuan_triet.huynh_de` ("chim đầu đàn" đọc được hai cách), `loc_ton_sat.tu_tuc`, `loc_ton_sat_hao.no_boc` ("Sát" gồm sao nào; Kình Đà luôn giáp Lộc Tồn nên không tính), `quyen_loc.tu_tuc` ("Quyền Lộc" hiểu là ≥ 2 trong Hóa Quyền, Hóa Lộc, Lộc Tồn), `khong_kiep.tu_tuc`, `khong_kiep.huynh_de` (một trong hai sao), `khoi_viet_van.tu_tuc` ("Văn tinh").
  - Sách tự mâu thuẫn hoặc phân biệt không rõ lý do (lô 2): `cu_mon_thien_co.phuc_duc`, `thien_dong_cu_mon.phuc_duc`, `tu_vi_pha_quan.phuc_duc`, `tu_vi_pha_quan.phu_mau`, `thien_dong_thien_luong.dien_trach`, `thien_dong_thai_am_ham.phu_mau`, `thien_co_cu_mon_mao.dien_trach`, `thien_co_cu_mon_dau.dien_trach` (Mão, Dậu cùng đắc tính mà sách cho khác nhau).
  - Cách đọc câu phú (lô 2): `chung_nhat_nguyet_tuan_triet.phu_mau` (đọc nhẹ, xét một trong hai sao), `chung_thien_luong.phu_mau` (thu hẹp: Lương sáng, không Tứ Sát), `chung_tuan_triet.dien_trach`.
  - Lô Phu Thê, Quan Lộc: `liem_trinh_tham_lang.quan_loc`, `tu_vi_tham_lang.quan_loc`, `liem_trinh_pha_quan.quan_loc`, `vu_khuc_pha_quan.quan_loc`, `thien_co_thai_am_ham.quan_loc` (lời khen của sách đặt cạnh luật hãm), `thien_co_cu_mon_mao.quan_loc`, `thien_co_cu_mon_dau.quan_loc` (Mão, Dậu cùng đắc tính), `vu_khuc_thien_phu.quan_loc` ("Liêm Trinh, Vũ Khúc" là cả ba sao hay từng cặp), `chung_loc_ton_cat.quan_loc`, `chung_hoa_ky.phu_the`, `chung_dao_hong_thien_di.phu_the`, `chung_loc_ton_co.phu_the`.
  - Lô Thiên Di, Tài Bạch: sách có hai dòng khác nhau hoặc đọc được nhiều cách: `thien_dong_thai_am.thien_di`, `thien_dong_thai_am_ham.thien_di`, `thien_co_thai_am.tai_bach`, `thien_co_thai_am_ham.tai_bach`, `thien_co_thien_luong.tai_bach`, `thai_duong_cu_mon.tai_bach`, `liem_trinh_thien_phu.thien_di`, `vu_khuc_thien_phu.thien_di`, `chung_khong_kiep.thien_di`, `chung_khong_kiep.tai_bach`, `chung_song_hao.tai_bach`, `chung_tu_sat_hoi.tai_bach`.
  - Lô Mệnh: `chung_xuong_khuc` ("vượng cung" đọc là đắc), `chung_ta_huu_sat`, `chung_khoi_viet_xuong` (chuyển "hạn" thành bản mệnh), `chung_hoa_quyen_cat`, `chung_hoa_linh_ham`, `chung_hoa_linh_tu_phu`, `chung_khong_kiep_ham`, `chung_khong_kiep_ti_hoi`, `chung_van_khuc_hoa_ky`, `chung_long_phuong_mao_dau`, `chung_giap_liem_sat`, `thai_duong_thai_am_vo_hoa`, `thai_duong_thai_am_khoa_quyen_loc`, `thien_co_khoa_quyen_loc`.

## 2. Modifier cho rule (đã thêm 2026-10-31)

Đã thêm 67 modifier cho 25/45 rule (tổng 108 entry ghi chú trong `kb/cach_cuc/`), mỗi modifier có entry KB, test đúng/sai trong YAML rule, nhãn UI (`CACH_NOTE_LABEL`), và khớp ít nhất một lá số thật. Chưa thêm (sách không nói rõ hoặc DSL không diễn đạt được):

- `ta_huu_giap_menh`: sách không nói điều kiện thêm (chỉ là thông lệ). `loc_phung_luong_sat`: đợt verify 8 thêm `khong_kiep_thu_menh` (thông lệ: Không Kiếp ở Mệnh nặng hơn chiếu); cát tinh đỡ chưa thêm (không nguồn sách).
- `nhat_nguyet_hiep_menh`, `nhat_nguyet_hiep_tai`: "hai sao giáp sáng hay hãm" — đo được bằng primitive có sẵn (`in_palace` + `brightness_in`, hoặc `star_at` vì hai sao giáp luôn cùng sáng/cùng hãm) nhưng sách không nói, chờ người quyết.
- `nhat_nguyet_tang_huy`: Hóa Lộc đỡ — đã thêm `hoa_loc_hoi` (Hóa Lộc ở tam phương, đợt verify 5); phần "Mệnh vững" chưa mô hình hóa.
- `tai_loc_hiep_ma`, `ma_lac_khong_vong`: engine có `palace.life_stage` nhưng DSL chưa có primitive đọc vòng Tràng Sinh (ma_lac_khong_vong: Mã ở đất Tuyệt, tr.162). Quét đợt 8: Mệnh của `tai_loc_hiep_ma` luôn ở Lâm Quan hoặc Tuyệt (Đế Vượng không bao giờ ở Dần Thân Tỵ Hợi), nên vế "Tràng Sinh, Đế Vượng càng hay" (tr.142) không xảy ra; vế còn đáng làm là Mã ở đất Tuyệt (tr.162, 57% lá) — cần primitive mới.
- `tam_hoa_lien_chau`: Hóa Khoa gặp hung tinh — DSL làm được (sao Hóa đóng cùng cung sao gốc: `same_palace`, `transforms`), chưa thêm vì sách tự trái nhau: tr.49 cho Khoa rơi vào Kình Đà Không Kiếp thì khổ thi cử, tr.48 cho Khoa thủ Mệnh gặp Quyền Lộc dù gặp ác sát vẫn xuất chúng (chờ người quyết; đọc đồng cung thì khớp 34% lá). Đợt verify 9: Hóa Quyền gặp Tuần/Triệt đã xét cả Huynh Đệ, Phụ Mẫu của dạng liên châu (`in_palace`). Hóa Kỵ không xét: tr.48 cho Hóa Lộc không sợ Kỵ xung chiếu.
- `menh_vo_chinh_dieu`: đợt verify 11 thêm raise `nhat_nguyet_chieu` (Thái Dương, Thái Âm cùng ở tam phương, không hãm; tr.151, 37% lá Mệnh trống; câu sách đứng sau câu nữ mệnh, đọc chung cho nam nữ là diễn giải). Tam Không vẫn chờ người quyết: sách không định nghĩa sao; nếu đọc là Tuần, Triệt, Địa Không (một thủ Mệnh, hai ở tam phương) thì có ở 589/9.350 lá Mệnh trống (6,3%), thêm Thiên Không thì 1.227 (13,1%); các lá này hiện đều bị giảm theo tr.156. Ngũ hành Mệnh gặp Không (tr.158 câu 85) chưa mô hình hóa.
- `tuan_triet_an_menh`: đợt verify 11 thêm raise `triet_giai_sat` (Triệt đóng Mệnh, ≥ 3 sát tinh ở tam phương; phú tiền nhân dẫn tr.57; 17% lá). Không lặp modifier "Tuần Triệt chặn sao tốt": đã có trong `gap_tuan_triet` của từng cách. `than_menh_dong_cung`: không thêm modifier (tr.64 chỉ nói khuếch đại Mệnh; Tràng Sinh, Đế Vượng ở tr.151 câu 2 cần primitive vòng Tràng Sinh).
- `cu_nhat`: Hóa Lộc đỡ khi Thái Dương hãm + Kỵ (điều kiện ba lớp, quá hẹp). `hoa_ky_thu_menh`: "cát tinh hội thì đỡ" (tr.49) — đợt verify 9 thêm lại `gap_cat` với ngưỡng ≥ 3 trong Tử Phủ Xương Khúc Tả Hữu ở tam phương (36% lá; ≥ 1 sao thì 80%); thêm `gap_long` (Thanh Long/Long Đức đồng cung, tr.49, 16%), `gap_cu_mon` (tr.157, 16%); `dac_dia` chỉ lấy miếu, vượng (bỏ bậc đắc tứ mộ, 85% → 53%).
- `kinh_duong_thu_menh`: Đà La không bao giờ vào tam phương của Kình Dương, nên vế "Đà Hỏa xung" (tr.74) chỉ còn Hỏa Tinh: đợt verify 9 thêm `gap_hoa_tinh` (Kình hãm, Hỏa ở tam phương, 17%) và `gap_khoi_viet` (đủ Khôi Việt, quý nhân thủ chiếu tr.73, 20%). Chưa xét: Lực Sĩ (tr.50, 50% lá); "Mã đầu đới kiếm" Kình Dương ở Ngọ (phú nôm, tr.50) trái câu Ngọ nặng nhất — chờ người quyết.
- Đợt verify 10: `van_que_van_hoa` chưa xét Quyền Lộc (tr.41, 54% lá, quá rộng) và Nhật Nguyệt hội (tr.41, tr.156, 36%); `linh_xuong_da_vu` không có giải cách (sách không nêu; "có Lộc, Khoa thì nhẹ" khớp 91% lá) và chưa xét phần hạn (ý chính tr.155, cần luận theo đại/tiểu hạn); `thach_trung_an_ngoc` chưa xét "hợp mệnh cục" (tr.69); `quan_than_khanh_hoi` bản tr.159 (Tử Vi có Xương Khúc, Phủ, Tướng, Lương, Đồng trợ) chưa làm rule riêng. `thach_trung_an_ngoc.gap_cat` thu hẹp từ "có ít nhất một" (80% lá) thành "từ hai" (42%).
- Hai modifier đọc rộng hơn lời sách (≥ 2 trong Hóa Khoa, Hóa Quyền, Hóa Lộc): `nhat_sinh_co_ban.gap_khoa_quyen_loc`, `nguyet_lang_thien_mon.gap_khoa_quyen_loc`. Muốn bám chữ sách thì bỏ cả hai.
- Hai modifier Tuần/Triệt ở Điền Trạch (`nguyet_sinh_thuong_hai`, `nhat_nguyet_chieu_bich`) thêm theo phú nôm tr.89; bỏ nếu không muốn.

## 3. Khác

- Luận hạn và prompt theo khảo sát engine trả phí: `docs/research/2026-11-12-engine-luan-giai-co-phi.md` (đã làm mục 4 kể cả section chuyên đề, việc còn lại mục 5: lưu nguyệt, hỏi thêm câu, Tứ Hóa đại hạn, nghiệm lý).

- Chưa chạy thử với model thật (AI3 trong `docs/open-questions.md`): chưa đo độ dài, chi phí sau khi bỏ giới hạn.
- Quy tắc hình học khi viết to_hop mới: Kình Dương, Đà La không bao giờ có một sao trong cung mà sao kia ở tam phương (cả hai cùng chiếu về thì được); luôn quét lá số thật để không có điều kiện không bao giờ khớp. Quét đủ 60 năm: mẫu 10 năm chỉ có 10 can chi nên báo nhầm entry không khớp.
- Kình Dương, Đà La luôn giáp Lộc Tồn trên mọi lá số, không bao giờ đồng cung hay vào tam phương của nó: điều kiện `giap` với Lộc Tồn luôn đúng, không phân biệt được gì.
- Tag đắc tính trong `tests` không được kiểm (test dựng lá số tay), nên đối chiếu với engine khi viết entry mới.

## 4. Đào sâu tổ hợp (làm từ 2026-11-07)

Tỉ lệ cung không có tổ hợp nào, quét 60 năm: Tử Tức 98% → 40%, Phu Thê 76% → 38%, Huynh Đệ 100% → 48%, Điền Trạch 80% → 47%, Quan Lộc 72% → 49%, Phụ Mẫu 78% → 55%, Nô Bộc 88% → 58%, Phúc Đức 86% → 63%, Tật Ách 72% → 63%. Thiên Di 81% → 41%, Tài Bạch 64% → 31%. Mệnh 49% → 24% (riêng Vô Chính Diệu 100% → 51%). Độ phủ chỉ là số đo có nội dung hay không, không đo được chất lượng; một phần đến từ entry khớp rộng (`tuan_triet` ~31%, `chung_thien_luong` ~18%).

Khi viết tiếp: tách theo đắc tính hoặc địa chi khi sách có luật nền (vd Thái Dương, Thái Âm hãm ở Phụ Mẫu), đừng chỉ thêm entry. Soát cả hai dòng sao của một cặp vì sách hay nói khác nhau, và câu phú nôm cuối mỗi cung.

Nhiều cặp chỉ xuất hiện ở cung hãm (đo bằng engine): Liêm Tham, Liêm Phá, Đồng Cự H/H; Tử Tham B/H, Vũ Phá B/H, Vũ Sát Đ/H. Câu khen của sách về các cặp này vẫn giữ, nhưng phải nêu đắc tính thật và luật hãm của sao đó. Cơ Âm thì Dần H/H, Thân V/V nên phải tách.

Đã soát toàn bộ 470 entry theo điểm này bằng quét lá số (2026-11-07): chỉ xét sao chủ ghi trong tên entry, lọc các entry có lúc hãm mà thân bài không nhắc (59 entry), đọc phần Tính chất rồi sửa 14 entry khen mà bỏ qua việc sao hãm. Chưa xét: sao thứ hai trong cặp, entry không có sao chủ (`chung`).

Đã đối chiếu 260 entry cũ với sách bằng 5 sub-agent (2026-11-07), sửa các lỗi đã kiểm chứng, gộp 2 cặp entry trùng điều kiện. Góp ý mức thấp chưa làm: `pha_quan_loc_ma.menh`, `thien_luong_ta_huu.quan_loc` (`when` rộng hơn câu sách, nên ghi vào `sources`); `pha_quan_tu_sat.menh` ("cung Thân" là Thân của Mệnh); `tham_lang_hoa_linh.menh` ("sách cho" cần điều kiện đắc địa); `thien_tuong_khong_kiep.tat_ach`, `that_sat_hoa_linh.tat_ach` (nêu đủ cung); `thai_duong_xuong_khuc_khoi_viet.tai_bach`, `thien_phu_khong_vong.tai_bach` (cách nới so với sách); `liem_trinh_tu_sat.tai_bach`, `cu_mon_tu_sat.dien_trach` (nói rõ theo độ sáng); `thien_co_hoa_ky.menh` (có thể dùng `hoa_of`); `liem_trinh_van_xuong.menh`.

Ghi chú từ lô Mệnh: Thái Dương luôn cách Thiên Đồng 2 cung nên câu "Lộc chủ Thiên Đồng ngộ Thái Dương" (tr.75) không khớp được theo tam phương, đã bỏ. Văn Xương, Văn Khúc cao nhất là đắc nên "vượng cung" đọc là đắc. Địa Không, Địa Kiếp đắc ở Dần, Thân, Tỵ, Hợi theo engine, còn sách chỉ nói Tỵ, Hợi; chưa có entry cho Dần, Thân.

Công cụ mới trong DSL: `hoa_of` (Hóa của đúng sao gốc), `o_cung` (điều kiện ở cung khác). Nhóm `to_hop/chung/` cho câu sách không gắn với chính tinh nào. Nên đưa đắc/hãm vào `when` khi sách phân biệt.

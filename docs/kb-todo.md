# KB: việc còn lại (làm giàu luận giải)

Cập nhật 2026-10-31. Đã xong: bỏ giới hạn độ dài (prompt p7); `kb/to_hop/` 260 tổ hợp cho 14 chính tinh, đã review đối chiếu sách, entry nào cũng khớp được trên lá số thật; viết lại đủ 45 cách cục theo sách. Xem `git log` từ `f18ddd0`.

## 1. Cần người quyết

**Cách cục**
- **Lưỡng Trùng Hoa Cái:** rule đòi cả Lộc Tồn lẫn Hóa Lộc; glossary `gloss` ghi "hoặc". Sách tr.143: "Lộc Tồn, Hóa Lộc gặp Không Kiếp". Chọn một, sửa bên còn lại.
- **Linh Xương Đà Vũ:** sách chỉ nói về hạn (tr.155); rule đang xét ở Mệnh. Giữ, hay chuyển sang luận hạn?
- **Cự Nhật:** tr.34 khen cả thế Cự Nhật ở Thân chiếu về Mệnh Dần; rule chỉ xét hai sao ở ngay Mệnh. Mở rộng không?

**to_hop — cách hiểu câu sách** (đã giữ, ghi trong `sources`)
- "Không Vong" hiểu là Tuần Triệt: `tham_lang_tuan_triet.menh`, `vu_khuc_tuan_triet.tai_bach`, `thien_phu_khong_vong.menh`, `.tai_bach` (sách có chỗ cho Không Vong là Thiên Không hoặc Địa Không).
- Điều kiện rộng hơn lời sách: `tham_lang_khong_kiep.menh` (sách nói cùng Vũ, Phá, Liêm), `tu_vi_pha_quan_kinh_da.menh` (sách: cả Dương Đà), `thien_phu_tu_sat.menh` (sách: Hỏa Linh Dương Đà vây), `cu_mon_kinh_da.menh` (nội dung nói ba sao gặp nhau), `thai_am_thai_duong_tu_sat.tat_ach` (một sát tinh đã khớp), `thai_am_thai_duong_xuong_khuc_ta_huu.quan_loc` và `thai_am_thien_co_xuong_khuc.menh` (một sao của cặp đã khớp).
- `thien_phu_quyen_loc.*`: hiểu "quyền lộc" là ≥ 2 trong Hóa Quyền, Hóa Lộc, Lộc Tồn, không đòi Vũ Khúc (nghĩa đen không bao giờ khớp).
- `vu_khuc_tham_lang.tai_bach`, `.dien_trach`: sách "không gia ác sát"; điều kiện loại Kình, Đà, Không, Kiếp nhưng chưa loại Hỏa Linh (Tham Hỏa vốn là hoạnh phát).
- `vu_khuc_hoa_quyen.menh`, `thai_duong_hoa_loc.thien_di`: DSL không biết Hóa thuộc sao nào; Hóa đồng cung có thể của sao khác.
- `thien_tuong_sat_tinh.phuc_duc`: câu tr.84 có thể chỉ áp khi Thiên Tướng cùng Thái Dương.
- `that_sat_kinh_hinh.menh`: tr.91 là phú cung Tật Ách; đặt ở Mệnh là suy rộng.
- `thien_co_sat_tinh.tat_ach`: tr.90 không rõ là Thiên Cơ đơn thủ hay Cơ Âm.
- `thien_luong_hoa_da.menh`: "nhàn cung" hiểu là Thiên Lương hãm.
- `thien_co_xuong_khuc.menh`: chưa tìm lại được câu ở tr.67, tr.148.
- `thai_duong_xuong_khuc_khoi_viet.tai_bach`: tr.25 "Bài Tạch" hiểu là Tài Bạch (lỗi chuyển mã).

## 2. Gợi ý modifier cho rule (sách nói, rule chưa xét)

Thêm modifier = thêm `note_key` + entry KB + test trong YAML rule.

- `cu_nhat`: Thái Dương hãm + Hóa Kỵ giảm, Hóa Lộc đỡ (tr.66); Cự Môn Hóa Kỵ giảm (tr.157); Kình Đà ở Mệnh Thân nặng (tr.34).
- `hinh_tu_hiep_an`: Kình Dương hội Liêm Trinh giảm mạnh (tr.35, 158); Thiên Hình miếu gặp Xương Khúc tăng (tr.55); Liêm Trinh miếu tăng (tr.29); Thiên Tướng gặp Triệt giảm (tr.36).
- `hoa_ky_thu_menh`: Tử Phủ, Xương Khúc, Tả Hữu hội đỡ (tr.49); đủ tứ sát nặng (tr.49); có Hóa Quyền thành mưu lược (tr.50); Kình Đà giáp Mệnh thành bại cục (tr.50).
- `kinh_da_giap_menh`: Mệnh có Hóa Kỵ thành bại cục (tr.50); thêm Hỏa Linh, Không Kiếp xung phá xấu (tr.103).
- `khoi_viet_giap_menh`: Khoa Quyền gặp Khôi Việt tăng (tr.156); nhiều sát tinh giảm (tr.46).
- `khong_kiep_giap_menh`: Mệnh có Lộc Tồn hoặc Hóa Lộc thì lộc bị hãm (tr.46, 143).
- `hoa_linh_giap_menh`: cát tinh đỡ, hung tinh nặng (tr.50).
- `sinh_bat_phung_thoi`: thêm Hỏa Tinh, sát tinh nặng (tr.29); Liêm Tham Tỵ Hợi gặp Tuần Triệt lại hóa hay (tr.130); Liêm Trinh miếu có cát tinh đỡ.
- `song_loc`: Lộc Tồn gặp Tuần Triệt hao (tr.157); sách nói ở Thân Mệnh, rule xét cả tam phương.
- `ta_huu_giap_menh`: Mệnh vô chính diệu hoặc chính tinh hãm giảm (tr.45); sát, Kỵ, Tuần Triệt ở hai cung giáp.
- `tai_loc_hiep_ma`: Tràng Sinh, Đế Vượng ở Mệnh tăng (tr.142); Mã gặp Tuần Triệt, Đà La, ở đất Tuyệt giảm (tr.47, 143, 167).
- `tam_hoa_lien_chau`: Hóa Kỵ, Tuần Triệt giảm (tr.139); Hóa Khoa gặp hung tinh giảm (tr.49).
- `kinh_duong_thu_menh`: Hỏa Tinh đồng cung ở tứ mộ tăng (tr.50); Tử Phủ hội tăng (tr.74); Đà Hỏa + Không Kiếp, Hóa Kỵ giảm (tr.50, 74); đối chiếu bảng hãm Tý Ngọ Mão Dậu với engine.
- `loc_ma_giao_tri`: Thiên Mã gặp Đà La, Hỏa Tinh, Thiên Hình giảm (tr.47); Tử Phủ, Xương Khúc tăng.
- `loc_ton_thu_menh`: Xương Khúc tăng (tr.73); Hóa Lộc thành song lộc; Đà Hỏa, Thiên Cơ + Không Kiếp Kỵ giảm.
- `loc_phung_luong_sat`: Không Kiếp đóng ngay Mệnh nặng hơn.
- `ma_lac_khong_vong`: Đà La, Không Kiếp nặng hơn; Tử Phủ, Xương Khúc đỡ (tr.47).
- `menh_vo_chinh_dieu`: sát tinh đắc địa tọa thủ phát nhanh không bền; Tam Không; Không Kiếp hoặc Tuần Triệt bôn ba; Nhật Nguyệt chiếu thông minh (tr.151, 156, 161).
- `minh_chau_xuat_hai`: Tuần Triệt, Không Kiếp ở Mệnh giảm (tr.156).
- `nhat_nguyet_hiep_menh`, `nhat_nguyet_hiep_tai`: hai sao giáp sáng hay hãm; `hiep_tai` gặp Lộc Tồn, Thiên Mã tăng (tr.26–27).
- `nhat_nguyet_tang_huy`: sát tinh, Không Kiếp giảm (tr.69, 79); Thái Dương hãm Hóa Kỵ giảm, Hóa Lộc đỡ (tr.66).
- `nhat_sinh_co_ban`: Thiên Lương, Lộc Tồn giải; Khoa Quyền Lộc tăng; Xương Khúc, Hỏa Linh, Tứ Sát giảm (tr.40, 71).
- `nhat_nguyet_tinh_minh`: Xương Khúc, Hóa Lộc, Hóa Quyền tăng (tr.156); sát tinh, Kình Dương giảm (tr.157, 163).
- `nhat_xuat_phu_tang`: Xương Khúc, Khôi Việt, Tả Hữu, Lộc Tồn tăng (tr.25, 154); Hóa Kỵ giảm (tr.26).
- `nguyet_lang_thien_mon`: Khoa Quyền Lộc tăng (tr.163); Kình Đà đồng cung giảm (tr.31).
- `nguyet_sinh_thuong_hai`, `nhat_nguyet_chieu_bich`: Tả Hữu, Quyền Lộc, Lộc Tồn tăng.

## 3. Khác

- Panel cung trên UI chưa hiện to_hop (hiện chỉ AI dùng).
- Chưa chạy thử với model thật (AI3 trong `docs/open-questions.md`): chưa đo độ dài, chi phí sau khi bỏ giới hạn.
- Quy tắc hình học khi viết to_hop mới: Kình Dương, Đà La không bao giờ có một sao trong cung mà sao kia ở tam phương (cả hai cùng chiếu về thì được); luôn quét lá số thật để không có điều kiện không bao giờ khớp.

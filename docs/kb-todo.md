# KB: việc còn dở (làm giàu luận giải)

Cập nhật 2026-10-31. Bối cảnh: luận giải AI bị chê chung chung → bỏ giới hạn độ dài (prompt p7), thêm `kb/to_hop/` (tổ hợp sao tại cung), viết lại cách cục theo sách. Phần đã xong xem `git log` từ `f18ddd0`.

## 1. Cách cục chưa viết lại (12 cách)

Còn bản cũ 3 câu, cần viết lại theo cấu trúc **Tính chất · Biểu hiện · Thành cách, phá cách · Cần lưu ý** (180–350 chữ; ghi chú modifier 60–150 chữ), trang sách cụ thể trong `sources`, câu nặng vào `book_notes`:

`cu_nhat` · `hinh_tu_hiep_an` · `hoa_ky_thu_menh` · `hoa_linh_giap_menh` · `khoi_viet_giap_menh` · `khong_kiep_giap_menh` · `kinh_da_giap_menh` · `sinh_bat_phung_thoi` · `song_loc` · `ta_huu_giap_menh` · `tai_loc_hiep_ma` · `tam_hoa_lien_chau`

Kiểm: `cd engine && uv run pytest -q tests/test_kb.py tests/test_rules.py`.

## 2. Review to_hop chưa xong

Đối chiếu sách cho từng entry: trang đúng, `when` khớp lời sách (không rộng hơn), không lọt câu nặng, cụ thể hơn `star_palace`, không chép nguyên văn.

- Đã review: Tham Lang, Tử Vi, Thiên Tướng; một phần Phá Quân, Thiên Lương.
- Chưa: Thái Dương, Thiên Đồng, Vũ Khúc, Liêm Trinh, Phá Quân (phần còn lại), Thiên Lương (phần còn lại), Thất Sát, Thiên Cơ, Thiên Phủ, Thái Âm, Cự Môn.
- Riêng Cự Môn: một số entry chỉ là cặp chính tinh cố định (Cự Môn + Thái Dương / Thiên Cơ / Thiên Đồng ở một cung, không sao thứ ba) — xem có lặp `star_palace` không, lặp thì bỏ.
- Sau khi sửa điều kiện: quét lá số thật để không entry nào không bao giờ khớp (script mẫu: dựng lá số 1950–2010 mọi giờ, gọi `to_hop.combo_matches` tại cung `scope`).
- Quy tắc hình học: Kình Dương, Đà La không bao giờ có một sao trong cung mà sao kia ở tam phương (cả hai cùng chiếu về thì được).

## 3. Cần người quyết

- **Lưỡng Trùng Hoa Cái:** rule đòi cả Lộc Tồn lẫn Hóa Lộc; glossary `gloss` ghi "hoặc". Sách tr.143: "Lộc Tồn, Hóa Lộc gặp Không Kiếp". Chọn một, sửa bên còn lại.
- **Linh Xương Đà Vũ:** sách chỉ nói về hạn (tr.155); rule đang xét ở Mệnh. Giữ, hay chuyển sang luận hạn?
- **to_hop mức trung bình (đã giữ, có ghi chú trong `sources`):** `tham_lang_tuan_triet.menh` (hiểu "Không Vong" là Tuần Triệt), `tham_lang_khong_kiep.menh` (sách nói cùng Vũ, Phá, Liêm), `thien_tuong_sat_tinh.phuc_duc` (câu sách có thể chỉ áp khi cùng Thái Dương), `tu_vi_pha_quan_kinh_da.menh` (sách nói cả Dương Đà), `thien_phu_quyen_loc.*` (đổi thành ≥ 2 trong Hóa Quyền, Hóa Lộc, Lộc Tồn vì nghĩa đen không bao giờ khớp).

## 4. Gợi ý modifier cho rule (sách nói, rule chưa xét)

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

Thêm modifier = thêm `note_key` + entry KB + test trong YAML rule.

## 5. Khác

- Panel cung trên UI chưa hiện to_hop (hiện chỉ AI dùng).
- Chưa chạy thử với model thật (AI3 trong `docs/open-questions.md`): chưa đo độ dài, chi phí sau khi bỏ giới hạn.

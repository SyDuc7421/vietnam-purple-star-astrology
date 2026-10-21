# 003 — Id nạp âm và sửa chính tả từ lasotuvi

- Trạng thái: **cần review thuật ngữ** · 2026-10-22

lasotuvi ghi một số tên nạp âm sai chính tả, sinh ra id sai. Engine chuẩn hóa (`NAP_AM_FIX` trong `chart.py`):

| lasotuvi | id chuẩn | Hiển thị |
|---|---|---|
| GIÁNG HẠ THỦY | `gian_ha_thuy` | Giản Hạ Thủy (澗下水) |
| TRUYỀN TRUNG THỦY | `tuyen_trung_thuy` | Tuyền Trung Thủy (泉中水) |
| TÒNG BÁ MỘC | `tung_bach_moc` | Tùng Bách Mộc |
| XOA XUYẾN KIM | `thoa_xuyen_kim` | Thoa Xuyến Kim |
| LỘ BÀN THỔ | `lo_bang_tho` | Lộ Bàng Thổ |

"Phú Đăng Hỏa" (`phu_dang_hoa`) giữ nguyên, một số nguồn viết "Phúc Đăng Hỏa".

Cũng trong nhóm này: sao `luu_nien_van_tinh` ("LN Văn Tinh") là sao gốc an theo can năm sinh, không phải sao lưu của năm xem như SPEC v0.3 P8 ghi.

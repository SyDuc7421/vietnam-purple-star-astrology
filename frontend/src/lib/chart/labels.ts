import type { Branch, Brightness, Element, Star, Stem } from "./types";

// Nhãn hiển thị tạm. Sẽ thay bằng glossary / i18n/vi.json (SPEC §5.4, §7.1).

export const BRANCH_LABEL: Record<Branch, string> = {
  ty: "Tý", suu: "Sửu", dan: "Dần", mao: "Mão", thin: "Thìn", ti: "Tỵ",
  ngo: "Ngọ", mui: "Mùi", than: "Thân", dau: "Dậu", tuat: "Tuất", hoi: "Hợi",
};

export const STEM_LABEL: Record<Stem, string> = {
  giap: "Giáp", at: "Ất", binh: "Bính", dinh: "Đinh", mau: "Mậu",
  ky: "Kỷ", canh: "Canh", tan: "Tân", nham: "Nhâm", quy: "Quý",
};

export const PALACE_LABEL: Record<string, string> = {
  menh: "Mệnh", phu_mau: "Phụ Mẫu", phuc_duc: "Phúc Đức", dien_trach: "Điền Trạch",
  quan_loc: "Quan Lộc", no_boc: "Nô Bộc", thien_di: "Thiên Di", tat_ach: "Tật Ách",
  tai_bach: "Tài Bạch", tu_tuc: "Tử Tức", phu_the: "Phu Thê", huynh_de: "Huynh Đệ",
};

// Cách cục (SPEC §6.2) — tên tạm, mô tả đầy đủ nằm ở KB (M4)
export const PATTERN_LABEL: Record<string, string> = {
  tu_phu_dong_cung: "Tử Phủ Đồng Cung", tu_phu_vu_tuong: "Tử Phủ Vũ Tướng", sat_pha_tham: "Sát Phá Tham",
  co_nguyet_dong_luong: "Cơ Nguyệt Đồng Lương", cu_nhat: "Cự Nhật", nhat_nguyet_tinh_minh: "Nhật Nguyệt Tịnh Minh",
  nhat_xuat_phu_tang: "Nhật Xuất Phù Tang", nguyet_lang_thien_mon: "Nguyệt Lãng Thiên Môn",
  minh_chau_xuat_hai: "Minh Châu Xuất Hải", thach_trung_an_ngoc: "Thạch Trung Ẩn Ngọc",
  phu_tuong_trieu_vien: "Phủ Tướng Triều Viên", tham_vu_dong_hanh: "Tham Vũ Đồng Hành", cu_co_mao_dau: "Cự Cơ Mão Dậu",
  ta_huu_giap_menh: "Tả Hữu Giáp Mệnh", xuong_khuc_giap_menh: "Xương Khúc Giáp Mệnh",
  khoi_viet_giap_menh: "Khôi Việt Giáp Mệnh", kinh_da_giap_menh: "Dương Đà Giáp Kỵ",
  khong_kiep_giap_menh: "Không Kiếp Giáp Mệnh", hoa_linh_giap_menh: "Hỏa Linh Giáp Mệnh",
  loc_ma_giao_tri: "Lộc Mã Giao Trì", song_loc: "Song Lộc", tam_hoa_lien_chau: "Tam Hóa Liên Châu",
  hoa_ky_thu_menh: "Hóa Kỵ thủ Mệnh", menh_vo_chinh_dieu: "Mệnh Vô Chính Diệu", than_menh_dong_cung: "Thân Mệnh Đồng Cung",
  linh_xuong_da_vu: "Linh Xương Đà Vũ", van_que_van_hoa: "Văn Quế Văn Hoa", loc_ton_thu_menh: "Lộc Tồn thủ Mệnh",
  kinh_duong_thu_menh: "Kình Dương thủ Mệnh", tuan_triet_an_menh: "Tuần Triệt án Mệnh",
  nhat_nguyet_hiep_tai: "Nhật Nguyệt Hiệp Tài", tai_loc_hiep_ma: "Tài Lộc Hiệp Mã", nhat_nguyet_chieu_bich: "Nhật Nguyệt Chiếu Bích", nhat_nguyet_hiep_menh: "Nhật Nguyệt Hiệp Mệnh", nguyet_sinh_thuong_hai: "Nguyệt Sinh Thương Hải", phu_bat_cung_chu: "Phụ Bật Củng Chủ", quan_than_khanh_hoi: "Quân Thần Khánh Hội", that_sat_trieu_dau: "Thất Sát Triều Đẩu", hinh_tu_hiep_an: "Hình Tù Hiệp Ấn", sinh_bat_phung_thoi: "Sinh Bất Phùng Thời", nhat_nguyet_tang_huy: "Nhật Nguyệt Tàng Huy", loc_phung_luong_sat: "Lộc Phùng Lưỡng Sát", ma_lac_khong_vong: "Mã Lạc Không Vong", nhat_sinh_co_ban: "Nhất Sinh Cô Bần", luong_trung_hoa_cai: "Lưỡng Trùng Hoa Cái",
  than_cu_quan_loc: "Thân cư Quan Lộc", than_cu_tai_bach: "Thân cư Tài Bạch", than_cu_phu_the: "Thân cư Phu Thê",
  kinh_duong_quan_loc: "Kình Dương ở Quan Lộc", kinh_duong_tai_bach: "Kình Dương ở Tài Bạch",
  loc_ton_tai_bach: "Lộc Tồn ở Tài Bạch", loc_ton_phu_the: "Lộc Tồn ở Phu Thê",
  ta_huu_phu_the: "Tả Hữu ở Phu Thê", thai_am_phu_the: "Thái Âm ở Phu Thê", thai_duong_phu_the: "Thái Dương ở Phu Thê",
  tham_hoa_tuong_phung: "Tham Hỏa Tương Phùng", nhat_le_trung_thien: "Nhật Lệ Trung Thiên",
  thuy_trung_que_ngac: "Thủy Trừng Quế Ngạc", tu_vi_cu_ngo: "Tử Vi Cư Ngọ", toa_quy_huong_quy: "Tọa Quý Hướng Quý",
  quan_tu_tai_da: "Quân Tử Tại Dã", tai_du_tu_cuu: "Tài Dữ Tù Cừu", dao_hoa_pham_chu: "Đào Hoa Phạm Chủ",
  phiem_thuy_dao_hoa: "Phiếm Thủy Đào Hoa", thien_am_trieu_cuong: "Thiện Ấm Triều Cương",
  chung_thuy_trieu_dong: "Chúng Thủy Triều Đông", am_duong_phan_boi: "Âm Dương Phản Bối",
  khoa_minh_loc_am: "Khoa Minh Lộc Ám", liem_sat_dong_cung: "Liêm Sát Đồng Cung",
  than_cu_thien_di: "Thân cư Thiên Di", than_cu_phuc_duc: "Thân cư Phúc Đức", loc_ma_thien_di: "Lộc Mã ở Thiên Di",
  tai_am_thien_di: "Tài Ấm Tọa Thiên Di", thien_phu_tat_ach: "Thiên Phủ ở Tật Ách",
  khong_kiep_phuc_duc: "Không Kiếp ở Phúc Đức", that_sat_quan_loc: "Thất Sát Cư Quan", tai_cu_tai_vi: "Tài Cư Tài Vị",
  nhat_nguyet_phu_mau: "Nhật Nguyệt ở Phụ Mẫu", tu_vi_tu_tuc: "Tử Vi ở Tử Tức", ta_huu_no_boc: "Tả Hữu ở Nô Bộc",
  loc_ton_dien_trach: "Lộc Tồn ở Điền Trạch",
  minh_loc_am_loc: "Minh Lộc Ám Lộc",
  nhat_nguyet_hiep_tai_bach: "Nhật Nguyệt Hiệp Tài Bạch",
  nhat_nguyet_dong_lam: "Nhật Nguyệt Đồng Lâm",
  vu_khuc_thu_vien: "Vũ Khúc Thủ Viên",
  duong_luong_xuong_loc: "Dương Lương Xương Lộc",
  quyen_loc_sinh_phung: "Quyền Lộc Sinh Phùng",
  khoa_quyen_doi_cung: "Khoa Quyền Đối Củng",
};

// note_key của modifier → mô tả ngắn (phần đuôi sau id cách cục)
export const PATTERN_NOTE_LABEL: Record<string, string> = {
  gap_sat: "gặp nhiều sát tinh", gap_loc: "gặp Lộc", gap_cat: "gặp cát tinh", gap_tuan_triet: "gặp Tuần/Triệt", gap_ky: "gặp Hóa Kỵ", dong_cung: "Mã, Lộc đồng cung",
  dac_dia: "đắc địa", ham_dia: "hãm địa", ma_khong_vong: "Mã gặp Tuần/Triệt", nhat_ham: "Thái Dương hãm", dau: "Mệnh ở Dậu",
  ham: "Thái Dương hãm", gap_triet: "gặp Triệt", gap_quyen: "gặp Hóa Quyền", gap_quyen_loc: "gặp Quyền/Lộc",
  gap_khoa_quyen: "gặp Khoa Quyền", gap_khoa_quyen_loc: "gặp Khoa Quyền Lộc", gap_loc_ton: "gặp Lộc Tồn",
  gap_loc_ma: "gặp Lộc Tồn và Mã", gap_ta_huu: "gặp Tả Hữu", gap_khoi_viet: "gặp Khôi Việt",
  gap_xuong_khuc: "gặp Xương Khúc", gap_tu_phu: "gặp Tử Vi, Thiên Phủ", gap_tu_phu_xuong_khuc: "gặp Tử Phủ, Xương Khúc", gap_tu_phu_liem_dong: "đồng cung Tử, Phủ, Liêm, Đồng", khong_kiep_thu_menh: "Không/Kiếp ở Mệnh",
  gap_hoa_tinh: "gặp Hỏa Tinh", gap_hoa_linh: "gặp Hỏa/Linh", gap_hoa_linh_khong_kiep: "gặp Hỏa Linh, Không Kiếp",
  gap_khong_kiep: "gặp Địa Không/Địa Kiếp", gap_kinh_duong: "gặp Kình Dương", da_la_dong_cung: "Đà La đồng cung",
  gap_tu_sat: "gặp đủ tứ sát", gap_co_khong_kiep: "gặp Cơ, Không Kiếp", gap_hoa_loc: "Hóa Lộc đồng cung",
  gap_hoa_tinh_tu_mo: "Hỏa Tinh đồng cung ở tứ mộ", gap_da_la: "Mã đồng cung Đà La", gap_thien_hinh: "Mã đồng cung Thiên Hình",
  hinh_mieu_gap_van: "Hình miếu gặp Xương Khúc", liem_mieu: "Liêm Trinh miếu", liem_hoa_ky: "Liêm Trinh hóa Kỵ", kinh_da_giap: "Kình Đà giáp Mệnh",
  liem_tham_ty_hoi: "Liêm Tham Tỵ Hợi", loc_ton_tuan_triet: "Lộc Tồn gặp Tuần/Triệt", nhat_ham_ky: "Thái Dương hãm hóa Kỵ",
  quyen_tuan_triet: "Hóa Quyền gặp Tuần/Triệt", sat_dac_dia: "sát tinh đắc địa tọa thủ",
  hoa_loc_hoi: "Hóa Lộc hội", gap_hinh_ky: "gặp Thiên Hình/Hóa Kỵ",
  khong_kiep_ky: "gặp Không, Kiếp, Hóa Kỵ", cu_mon_hoa_ky: "Cự Môn hóa Kỵ", hoa_linh_tu_mo: "Hỏa/Linh không gặp Kình Dương",
  phu_chu_tinh: "phò Tử Vi/Nhật Nguyệt", vo_chinh_dieu: "Mệnh vô chính diệu", nhat_nguyet_thu_menh: "Nhật Nguyệt thủ Mệnh",
  van_tinh_gap_sat: "Xương/Khúc bị sát vây", nhat_nguyet_tuan_triet: "Nhật/Nguyệt gặp Tuần/Triệt",
  gap_cu_mon: "Cự Môn đồng cung", gap_long: "gặp Thanh Long/Long Đức",
  xuong_ham: "Văn Xương hãm", xuong_vu_hoa_ky: "Văn Xương/Vũ Khúc hóa Kỵ",
  xuong_khuc_hoa_ky: "Văn Xương/Văn Khúc hóa Kỵ", xuong_khuc_hoa_khoa: "Văn Xương/Văn Khúc hóa Khoa",
  nhat_nguyet_chieu: "Nhật Nguyệt sáng chiếu", triet_giai_sat: "Triệt chặn sát tinh",
  tuoi_hop_cach: "tuổi hợp cách", sinh_ban_ngay: "sinh ban ngày", sinh_ban_dem: "sinh ban đêm",
  tuoi_tan_thin: "tuổi Tân, Mệnh Thìn", ma_dat_tuyet: "Mã ở đất Tuyệt", pha_quan_gap_tuan: "Phá Quân gặp Tuần",
  sinh_vuong_cat: "Trường Sinh/Đế Vượng, có cát tinh", tuyet_gap_sat: "ở Tuyệt, gặp sát tinh",
  dac_tam_khong: "đắc Tam Không", tam_khong_thu_menh: "ba Không cùng ở Mệnh", giap_ham: "hai sao giáp đều hãm",
  nhat_nguyet_quyen_loc: "Nhật/Nguyệt hóa Quyền/Lộc", nhat_nguyet_hoa_ky: "Nhật/Nguyệt hóa Kỵ", don_thu_gap_sat_ky: "một sao, gặp sát/Kỵ",
  nam_mieu_vuong: "nam mệnh, sao miếu vượng", nu_mieu_vuong: "nữ mệnh, sao miếu vượng", gap_hoa_linh_ky: "gặp Hỏa/Linh/Hóa Kỵ",
  sao_goc_ham: "sao hóa Kỵ đang hãm", gap_hoa_tinh_ky: "gặp Hỏa Tinh/Hóa Kỵ", gap_phu_bat_xuong_khuc: "gặp Tả Hữu/Xương Khúc",
  tuoi_binh_mau: "tuổi Bính, Mậu", gap_sat_hao_ky: "gặp sát tinh/Hao/Hóa Kỵ", gap_sat_dong_cung: "sát tinh đồng cung",
  tuoi_giap: "tuổi Giáp", thien_co_hoa_ky: "Thiên Cơ hóa Kỵ",
  ham_thieu_cat: "hãm, ít cát tinh", nu_mieu_vuong_gap_cat: "nữ mệnh, sao sáng gặp cát tinh",
  nam_mieu_vuong_gap_cat: "nam mệnh, sao sáng gặp cát tinh", ham_gap_sat: "hãm, gặp sát tinh", thai_duong_hoa_ky: "Thái Dương hóa Kỵ", thai_am_hoa_ky: "Thái Âm hóa Kỵ",
  mieu_vuong: "Tham Lang miếu vượng", gap_sat_ky: "gặp sát tinh/Hóa Kỵ", da_ky_thien_di: "Đà La/Hóa Kỵ ở Thiên Di", gap_kinh_da_ky: "gặp Kình Đà/Hóa Kỵ",
  gap_co_cu: "gặp Thiên Cơ/Cự Môn", gap_vu_khuc: "gặp Vũ Khúc", gap_tu_sat_dong: "Tứ Sát đồng cung", dan_than: "ở Dần, Thân",
  nhat_nguyet_sang: "Nhật, Nguyệt sáng", nhat_nguyet_ham: "sao hãm", du_doi: "đủ Tả Hữu",
  ti_hoi: "ở Tỵ, Hợi", liem_trinh_ham: "Liêm Trinh hãm", gap_tham_liem: "gặp Tham Lang/Liêm Trinh", loc_gap_tuan_triet: "Lộc gặp Tuần/Triệt",
  don_thu: "Tử Vi đơn thủ", dong_pha_quan: "Phá Quân đồng cung",
  giap_sang: "hai sao giáp đều sáng", chieu_menh: "Nhật Nguyệt chiếu Mệnh", thieu_khoa_quyen_loc: "thiếu Khoa Quyền Lộc",
  gap_quyen_loc_khoi_viet: "gặp Quyền/Lộc, Khôi/Việt", nhat_xuong_quan_loc: "Nhật, Xương ở Quan Lộc",
};

// Tổ hợp sao (kb/combos): phần sau sao chủ trong key `combo.<sao>_<tổ hợp>.<cung>` → tên hiển thị
export const COMBO_LABEL: Record<string, string> = {
  ac_sat: "ác sát tinh", bach_ho: "Bạch Hổ", cat_tinh: "cát tinh", co_hao: "Thiên Cơ, Đại/Tiểu Hao",
  co_loc_ma: "Thiên Cơ, Lộc, Mã", cu_mon_sat: "Cự Môn, sát tinh", da_ho_tue: "Đà La, Bạch Hổ, Thái Tuế",
  da_hoa: "Đà La, Hỏa Tinh", da_ky: "Đà La, Hóa Kỵ", dia_kiep: "Địa Kiếp", dieu_ma: "Thiên Diêu, Thiên Mã",
  duong_linh: "Kình Dương, Linh Tinh", hao_sat: "Hao, sát tinh", hinh_dieu: "Thiên Hình, Thiên Diêu",
  hinh_ky: "Thiên Hình, Hóa Kỵ", ho_tue_hinh: "Bạch Hổ, Thái Tuế, Thiên Hình", hoa_da: "Hỏa Tinh, Đà La",
  hoa_duong: "Hỏa Tinh, Kình Dương", hoa_khoa: "Hóa Khoa", hoa_ky: "Hóa Kỵ", hoa_linh: "Hỏa Tinh, Linh Tinh",
  hoa_loc: "Hóa Lộc", hoa_quyen: "Hóa Quyền", khoa_quyen: "Hóa Khoa, Hóa Quyền", khoc_hu: "Thiên Khốc, Thiên Hư",
  khoi_viet: "Thiên Khôi, Thiên Việt", khong_kiep: "Địa Không, Địa Kiếp", khong_vong: "Tuần, Triệt",
  kiep_sat_kinh_duong: "Kiếp Sát, Kình Dương", kinh_da: "Kình Dương, Đà La", kinh_da_hoa_tinh: "Kình Dương, Đà La, Hỏa Tinh",
  kinh_da_ky: "Kình Dương, Đà La, Hóa Kỵ", kinh_da_xung_chieu: "Kình Dương, Đà La chiếu về", kinh_duong: "Kình Dương",
  kinh_duong_hoa_linh: "Kình Dương, Hỏa Tinh, Linh Tinh", kinh_hinh: "Kình Dương, Thiên Hình", kinh_hoa: "Kình Dương, Hỏa Tinh",
  kinh_kiep: "Kình Dương, Địa Kiếp", kinh_ta_huu: "Kình Dương, Tả Phù, Hữu Bật", liem_kinh: "Liêm Trinh, Kình Dương",
  liem_trinh_hao: "Liêm Trinh, Hao", liem_trinh_hoa_tinh: "Liêm Trinh, Hỏa Tinh", liem_trinh_sat_tinh: "Liêm Trinh, sát tinh",
  liem_trinh_tu_sat: "Liêm Trinh, Tứ Sát", linh_tinh: "Linh Tinh", loc_ma: "Lộc, Mã", loc_quyen: "Hóa Lộc, Hóa Quyền",
  loc_ton: "Lộc Tồn", loc_ton_ta_huu: "Lộc Tồn, Tả Phù, Hữu Bật", luc_sat: "Lục Sát",
  luong_hinh_ky: "Thiên Lương, Thiên Hình, Hóa Kỵ", luong_loc_ma: "Thiên Lương, Lộc, Mã",
  nhat_xuong_loc: "Thái Dương, Văn Xương, Lộc", pha_hoa: "Phá Quân, Hỏa Tinh", pha_quan_kinh_da: "Phá Quân, Kình Dương, Đà La",
  quan_phu: "Quan Phù", quyen_loc: "Hóa Quyền, Hóa Lộc", quyen_loc_kinh_da: "Hóa Quyền, Hóa Lộc, Kình Đà",
  sat_tinh: "sát tinh", song_hao: "Đại Hao, Tiểu Hao", ta_huu: "Tả Phù, Hữu Bật", ta_huu_loc: "Tả Hữu, Lộc",
  ta_huu_van_xuong: "Tả Hữu, Văn Xương", ta_huu_xuong_khuc: "Tả Hữu, Xương Khúc", tang_ho: "Tang Môn, Bạch Hổ",
  tau_thu: "Tấu Thư", thai_am: "Thái Âm", thai_am_kinh_hoa: "Thái Âm, Kình Dương, Hỏa Tinh",
  thai_am_sat: "Thái Âm, sát tinh", thai_duong: "Thái Dương", thai_duong_tu_sat: "Thái Dương, Tứ Sát",
  thai_duong_xuong_khuc: "Thái Dương, Xương Khúc", thai_duong_xuong_khuc_ta_huu: "Thái Dương, Xương Khúc, Tả Hữu",
  thai_tue: "Thái Tuế", tham_lang: "Tham Lang", tham_lang_sat_ky: "Tham Lang, sát tinh, Hóa Kỵ", thanh_long: "Thanh Long",
  that_sat_hoa_ky: "Thất Sát, Hóa Kỵ", that_sat_hoa_quyen: "Thất Sát, Hóa Quyền", that_sat_hoa_tinh: "Thất Sát, Hỏa Tinh",
  that_sat_thien_khong: "Thất Sát, Thiên Không", thien_co_xuong_khuc: "Thiên Cơ, Xương Khúc",
  thien_dong_kinh_hoa: "Thiên Đồng, Kình Dương, Hỏa Tinh", thien_hinh: "Thiên Hình", thien_luong_tu_sat: "Thiên Lương, Tứ Sát",
  thien_ma: "Thiên Mã", thien_phu_kinh_duong: "Thiên Phủ, Kình Dương", thien_phu_ta_huu: "Thiên Phủ, Tả Hữu",
  tu_sat: "Tứ Sát", tuan_triet: "Tuần, Triệt", van_khuc: "Văn Khúc", van_xuong: "Văn Xương",
  vu_khuc_tu_sat: "Vũ Khúc, Tứ Sát", xuong_hoac_khuc: "Văn Xương hoặc Văn Khúc", xuong_khuc: "Văn Xương, Văn Khúc",
  xuong_khuc_khoi_viet: "Xương Khúc, Khôi Việt",
  co_qua: "Cô Thần, Quả Tú", cu_mon: "Cự Môn", dau_quan: "Đẩu Quân", hinh_hao: "Thiên Hình, Hao",
  hoa_linh_kinh: "Hỏa Tinh, Linh Tinh, Kình Dương", khoi_viet_van: "Khôi Việt, Văn tinh", kinh_hu: "Kình Dương, Thiên Hư",
  loc_ton_sat: "Lộc Tồn, sát tinh", loc_ton_sat_hao: "Lộc Tồn, sát tinh, Hao", long_phuong: "Long Trì, Phượng Các",
  menh_sat: "sát tinh, Mệnh gặp Tứ Sát", tang_ma: "Tang Môn, Thiên Mã", that_sat: "Thất Sát", thien_co: "Thiên Cơ",
  thien_dong: "Thiên Đồng", thien_phu: "Thiên Phủ", tu_vi: "Tử Vi", tuong_quan_loc_ma: "Tướng Quân, Lộc, Mã",
  vu_khuc: "Vũ Khúc",
  cu_mon_dan: "Cự Môn ở Dần", cu_mon_dau: "Cự Môn ở Dậu", cu_mon_mao: "Cự Môn ở Mão", cu_mon_than: "Cự Môn ở Thân",
  ham_sat: "ở Tỵ/Hợi, gặp sát tinh", liem_trinh: "Liêm Trinh", nhat_nguyet_tuan_triet: "Thái Dương, Thái Âm, Tuần Triệt",
  da_la_ham: "Đà La hãm", da_la_tu_mo_tu_phu: "Đà La ở tứ mộ, Tử Phủ", giap_liem_sat: "Liêm Trinh, Thất Sát giáp cung",
  hoa_khoa_van: "Hóa Khoa, văn tinh", hoa_linh_ham: "Hỏa Linh hãm", hoa_linh_tu_phu: "Hỏa Linh sáng, Tử Phủ, Tham Lang",
  hoa_quyen_cat: "Hóa Quyền, cát tinh", hong_loan_bat_toa: "Hồng Loan, Bát Tọa",
  khoa_quyen_loc: "Khoa, Quyền, Lộc", khoi_viet_xuong: "Khôi Việt, Văn Xương", khong_kiep_ham: "Không Kiếp hãm",
  khong_kiep_ti_hoi: "Không Kiếp ở Tỵ Hợi", long_phuong_mao_dau: "Long Phượng ở Mão Dậu",
  thai_am_khoa_quyen_loc: "Thái Âm, có Khoa Quyền Lộc", thai_am_vo_hoa: "Thái Âm, không Khoa Quyền Lộc", van_khuc_hoa_ky: "Văn Khúc, Hóa Kỵ hoặc Hỏa Tinh",
  loc_ton_khong_kiep: "Lộc Tồn, Không Kiếp", nhat_nguyet_giap: "Thái Dương, Thái Âm giáp cung", tu_sat_hoi: "Tứ Sát ở Hợi",
  cu_mon_khong_sat: "Cự Môn, không sát tinh", dao_hong_thien_di: "Đào Hồng ở Thiên Di", duc_dao: "Thiên Nguyệt Đức, Đào Hồng",
  loc_ton_cat: "Lộc Tồn, cát tinh", loc_ton_co: "Lộc Tồn, Hỏa Linh hoặc Tuần Triệt", phuc_ky: "Phục Binh, Hóa Kỵ", ta_huu_sat: "Tả Hữu, sát tinh",
  pha_quan: "Phá Quân", thai_am_ham: "Thái Âm hãm", tang_hoa: "Tang Môn, Hỏa Tinh", thien_luong: "Thiên Lương", thien_tuong: "Thiên Tướng",
};

const MAIN_STARS = [
  "tu_vi", "thien_co", "thai_duong", "vu_khuc", "thien_dong", "liem_trinh", "thien_phu",
  "thai_am", "tham_lang", "cu_mon", "thien_luong", "that_sat", "thien_tuong", "pha_quan",
];

/** `combo.thai_duong_hinh_ky.phu_mau` → "Thái Dương + Thiên Hình, Hóa Kỵ" */
export function comboTitle(key: string) {
  const rest = key.replace(/^combo\./, "").split(".")[0];
  // Nhóm `chung`: câu sách không gắn với chính tinh nào
  if (rest.startsWith("chung_")) return COMBO_LABEL[rest.slice(6)] ?? rest;
  const star = MAIN_STARS.find((s) => rest.startsWith(`${s}_`));
  if (!star) return rest;
  const combo = rest.slice(star.length + 1);
  return `${STAR_LABEL[star] ?? star} + ${COMBO_LABEL[combo] ?? combo}`;
}

export const patternLabel = (ruleId: string) => PATTERN_LABEL[ruleId] ?? ruleId;
export const patternNoteLabel = (noteKey: string) => PATTERN_NOTE_LABEL[noteKey.split(".").pop()!] ?? noteKey;

export const LIFE_STAGE_LABEL: Record<string, string> = {
  truong_sinh: "Trường Sinh", moc_duc: "Mộc Dục", quan_doi: "Quan Đới", lam_quan: "Lâm Quan",
  de_vuong: "Đế Vượng", suy: "Suy", benh: "Bệnh", tu: "Tử", mo: "Mộ", tuyet: "Tuyệt",
  thai: "Thai", duong: "Dưỡng",
};

export const BRIGHTNESS_LABEL: Record<Brightness, { short: string; name: string }> = {
  M: { short: "M", name: "miếu" },
  V: { short: "V", name: "vượng" },
  D: { short: "Đ", name: "đắc" },
  B: { short: "B", name: "bình" },
  H: { short: "H", name: "hãm" },
};

export const ELEMENT_LABEL: Record<Element, string> = {
  kim: "Kim", moc: "Mộc", thuy: "Thủy", hoa: "Hỏa", tho: "Thổ",
};

export const MISC_LABEL: Record<string, string> = {
  duong_nam: "Dương Nam", am_nam: "Âm Nam", duong_nu: "Dương Nữ", am_nu: "Âm Nữ",
  concordant: "Âm Dương thuận lý", discordant: "Âm Dương nghịch lý",
  // nạp âm (id theo engine, docs/decisions/003)
  hai_trung_kim: "Hải Trung Kim", kim_bach_kim: "Kim Bạch Kim", bach_lap_kim: "Bạch Lạp Kim",
  sa_trung_kim: "Sa Trung Kim", kiem_phong_kim: "Kiếm Phong Kim", thoa_xuyen_kim: "Thoa Xuyến Kim",
  tang_do_moc: "Tang Đố Mộc", tung_bach_moc: "Tùng Bách Mộc", dai_lam_moc: "Đại Lâm Mộc",
  duong_lieu_moc: "Dương Liễu Mộc", thach_luu_moc: "Thạch Lựu Mộc", binh_dia_moc: "Bình Địa Mộc",
  gian_ha_thuy: "Giản Hạ Thủy", dai_khe_thuy: "Đại Khê Thủy", truong_luu_thuy: "Trường Lưu Thủy",
  thien_ha_thuy: "Thiên Hà Thủy", tuyen_trung_thuy: "Tuyền Trung Thủy", dai_hai_thuy: "Đại Hải Thủy",
  tich_lich_hoa: "Tích Lịch Hỏa", lu_trung_hoa: "Lư Trung Hỏa", phu_dang_hoa: "Phú Đăng Hỏa",
  thien_thuong_hoa: "Thiên Thượng Hỏa", son_ha_hoa: "Sơn Hạ Hỏa", son_dau_hoa: "Sơn Đầu Hỏa",
  bich_thuong_tho: "Bích Thượng Thổ", thanh_dau_tho: "Thành Đầu Thổ", sa_trung_tho: "Sa Trung Thổ",
  lo_bang_tho: "Lộ Bàng Thổ", dai_trach_tho: "Đại Trạch Thổ", oc_thuong_tho: "Ốc Thượng Thổ",
  thuy_nhi_cuc: "Thủy Nhị Cục", moc_tam_cuc: "Mộc Tam Cục", kim_tu_cuc: "Kim Tứ Cục",
  tho_ngu_cuc: "Thổ Ngũ Cục", hoa_luc_cuc: "Hỏa Lục Cục",
};

export const STAR_LABEL: Record<string, string> = {
  // chính tinh
  tu_vi: "Tử Vi", thien_co: "Thiên Cơ", thai_duong: "Thái Dương", vu_khuc: "Vũ Khúc",
  thien_dong: "Thiên Đồng", liem_trinh: "Liêm Trinh", thien_phu: "Thiên Phủ", thai_am: "Thái Âm",
  tham_lang: "Tham Lang", cu_mon: "Cự Môn", thien_tuong: "Thiên Tướng", thien_luong: "Thiên Lương",
  that_sat: "Thất Sát", pha_quan: "Phá Quân",
  // phụ tinh
  van_xuong: "Văn Xương", van_khuc: "Văn Khúc", ta_phu: "Tả Phù", huu_bat: "Hữu Bật",
  thien_khoi: "Thiên Khôi", thien_viet: "Thiên Việt", loc_ton: "Lộc Tồn",
  kinh_duong: "Kình Dương", da_la: "Đà La", hoa_tinh: "Hỏa Tinh", linh_tinh: "Linh Tinh",
  dia_khong: "Địa Không", dia_kiep: "Địa Kiếp", thien_ma: "Thiên Mã",
  hoa_loc: "Hóa Lộc", hoa_quyen: "Hóa Quyền", hoa_khoa: "Hóa Khoa", hoa_ky: "Hóa Kỵ",
  // vòng Bác Sĩ
  bac_sy: "Bác Sĩ", luc_si: "Lực Sĩ", thanh_long: "Thanh Long", tieu_hao: "Tiểu Hao",
  tuong_quan: "Tướng Quân", tau_thu: "Tấu Thư", phi_liem: "Phi Liêm", hy_than: "Hỷ Thần",
  benh_phu: "Bệnh Phù", dai_hao: "Đại Hao", phuc_binh: "Phục Binh", quan_phu_bs: "Quan Phủ",
  // vòng Thái Tuế
  thai_tue: "Thái Tuế", thieu_duong: "Thiếu Dương", tang_mon: "Tang Môn", thieu_am: "Thiếu Âm",
  quan_phu: "Quan Phù", tu_phu: "Tử Phù", tue_pha: "Tuế Phá", long_duc: "Long Đức",
  bach_ho: "Bạch Hổ", phuc_duc: "Phúc Đức", dieu_khach: "Điếu Khách", truc_phu: "Trực Phù",
  // khác
  tam_thai: "Tam Thai", bat_toa: "Bát Tọa", an_quang: "Ân Quang", thien_quy: "Thiên Quý",
  long_tri: "Long Trì", phuong_cac: "Phượng Các", giai_than: "Giải Thần", thien_giai: "Thiên Giải",
  dia_giai: "Địa Giải", thien_duc: "Thiên Đức", nguyet_duc: "Nguyệt Đức", hong_loan: "Hồng Loan",
  thien_hy: "Thiên Hỷ", dao_hoa: "Đào Hoa", thien_hinh: "Thiên Hình", thien_dieu: "Thiên Diêu",
  thien_y: "Thiên Y", thien_khoc: "Thiên Khốc", thien_hu: "Thiên Hư", co_than: "Cô Thần",
  qua_tu: "Quả Tú", thien_la: "Thiên La", dia_vong: "Địa Võng", thien_thuong: "Thiên Thương",
  thien_su: "Thiên Sứ", hoa_cai: "Hoa Cái", kiep_sat: "Kiếp Sát", thien_khong: "Thiên Không",
  luu_ha: "Lưu Hà", pha_toai: "Phá Toái", quoc_an: "Quốc Ấn", duong_phu: "Đường Phù",
  thien_tru: "Thiên Trù", thai_phu: "Thai Phụ", phong_cao: "Phong Cáo", dau_quan: "Đẩu Quân",
  thien_quan: "Thiên Quan", thien_phuc: "Thiên Phúc", thien_tho: "Thiên Thọ", thien_tai: "Thiên Tài",
  luu_nien_van_tinh: "LN Văn Tinh",
};

// Sao lưu niên của năm xem có prefix "L."
export function starLabel(star: Pick<Star, "id" | "flowing">) {
  const label = STAR_LABEL[star.id] ?? star.id;
  return star.flowing ? `L.${label}` : label;
}

// "mau_than" → "Mậu Thân"
export function stemBranchLabel(id: string) {
  const [stem, branch] = id.split("_") as [Stem, Branch];
  return `${STEM_LABEL[stem]} ${BRANCH_LABEL[branch]}`;
}

// Viết tắt can trên ô cung: "B.Thân", "Ấ.Mùi"
export function stemShort(stem: Stem) {
  return STEM_LABEL[stem][0];
}

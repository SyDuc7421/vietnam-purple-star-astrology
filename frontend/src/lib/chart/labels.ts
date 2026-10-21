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

// Chủ đề của từng cung — nháp, chưa review (KB `palace`, SPEC §7.1)
export const PALACE_TOPIC: Record<string, string> = {
  menh: "Bản chất, tính cách, năng lực và hướng đi chung của đời người.",
  phu_mau: "Cha mẹ, bề trên, quan hệ với người dẫn dắt mình.",
  phuc_duc: "Phúc phần dòng họ, đời sống tinh thần, sự an vui trong lòng.",
  dien_trach: "Nhà cửa, đất đai, tài sản cố định và môi trường sống.",
  quan_loc: "Công danh, sự nghiệp và cách làm việc.",
  no_boc: "Bạn bè, đồng nghiệp, cấp dưới và các mối quan hệ xã giao.",
  thien_di: "Ra ngoài, đi xa, cơ hội bên ngoài và cách người khác nhìn mình.",
  tat_ach: "Sức khỏe, thể chất và những điểm cần giữ gìn.",
  tai_bach: "Tiền bạc: cách kiếm, giữ và tiêu.",
  tu_tuc: "Con cái và khả năng sáng tạo.",
  phu_the: "Hôn nhân, người bạn đời và đời sống tình cảm.",
  huynh_de: "Anh chị em và những người ngang hàng thân thiết.",
};

// Cách cục (SPEC §6.2) — tên tạm, mô tả đầy đủ nằm ở KB (M4)
export const CACH_LABEL: Record<string, string> = {
  tu_phu_dong_cung: "Tử Phủ Đồng Cung", tu_phu_vu_tuong: "Tử Phủ Vũ Tướng", sat_pha_tham: "Sát Phá Tham",
  co_nguyet_dong_luong: "Cơ Nguyệt Đồng Lương", cu_nhat: "Cự Nhật", nhat_nguyet_tinh_minh: "Nhật Nguyệt Tịnh Minh",
  nhat_xuat_phu_tang: "Nhật Xuất Phù Tang", nguyet_lang_thien_mon: "Nguyệt Lãng Thiên Môn",
  minh_chau_xuat_hai: "Minh Châu Xuất Hải", thach_trung_an_ngoc: "Thạch Trung Ẩn Ngọc",
  phu_tuong_trieu_vien: "Phủ Tướng Triều Viên", tham_vu_dong_hanh: "Tham Vũ Đồng Hành", cu_co_mao_dau: "Cự Cơ Mão Dậu",
  ta_huu_giap_menh: "Tả Hữu Giáp Mệnh", xuong_khuc_giap_menh: "Xương Khúc Giáp Mệnh",
  khoi_viet_giap_menh: "Khôi Việt Giáp Mệnh", kinh_da_giap_menh: "Kình Đà Giáp Mệnh",
  khong_kiep_giap_menh: "Không Kiếp Giáp Mệnh", hoa_linh_giap_menh: "Hỏa Linh Giáp Mệnh",
  loc_ma_giao_tri: "Lộc Mã Giao Trì", song_loc: "Song Lộc", tam_hoa_lien_chau: "Tam Hóa Liên Châu",
  hoa_ky_thu_menh: "Hóa Kỵ thủ Mệnh", menh_vo_chinh_dieu: "Mệnh Vô Chính Diệu", than_menh_dong_cung: "Thân Mệnh Đồng Cung",
  linh_xuong_da_vu: "Linh Xương Đà Vũ", van_que_van_hoa: "Văn Quế Văn Hoa", loc_ton_thu_menh: "Lộc Tồn thủ Mệnh",
  kinh_duong_thu_menh: "Kình Dương thủ Mệnh", tuan_triet_an_menh: "Tuần/Triệt án Mệnh",
};

// note_key của modifier → mô tả ngắn (phần đuôi sau id cách cục)
export const CACH_NOTE_LABEL: Record<string, string> = {
  gap_sat: "gặp sát tinh", gap_loc: "gặp Lộc", gap_cat: "gặp cát tinh", gap_tuan_triet: "gặp Tuần/Triệt",
  dac_dia: "đắc địa", ham_dia: "hãm địa",
};

export const cachLabel = (ruleId: string) => CACH_LABEL[ruleId] ?? ruleId;
export const cachNoteLabel = (noteKey: string) => CACH_NOTE_LABEL[noteKey.split(".").pop()!] ?? noteKey;

export const TRANG_SINH_LABEL: Record<string, string> = {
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
  thuan_ly: "Âm Dương thuận lý", nghich_ly: "Âm Dương nghịch lý",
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
  bac_sy: "Bác Sỹ", luc_si: "Lực Sĩ", thanh_long: "Thanh Long", tieu_hao: "Tiểu Hao",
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
export function starLabel(star: Pick<Star, "id" | "luu">) {
  const label = STAR_LABEL[star.id] ?? star.id;
  return star.luu ? `L.${label}` : label;
}

// "mau_than" → "Mậu Thân"
export function canChiLabel(id: string) {
  const [stem, branch] = id.split("_") as [Stem, Branch];
  return `${STEM_LABEL[stem]} ${BRANCH_LABEL[branch]}`;
}

// Viết tắt can trên ô cung: "B.Thân", "Ấ.Mùi"
export function stemShort(stem: Stem) {
  return STEM_LABEL[stem][0];
}

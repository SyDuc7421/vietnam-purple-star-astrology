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
  thien_ha_thuy: "Thiên Hà Thủy",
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
  van_tinh: "Văn Tinh",
};

// Sao lưu niên mặc định prefix "L."; riêng Văn Tinh lưu niên viết "LN"
const LUU_PREFIX: Record<string, string> = { van_tinh: "LN " };

export function starLabel(star: Pick<Star, "id" | "luu">) {
  const label = STAR_LABEL[star.id] ?? star.id;
  return star.luu ? `${LUU_PREFIX[star.id] ?? "L."}${label}` : label;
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

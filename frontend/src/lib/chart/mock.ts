import type { Brightness, Chart, Element, Star } from "./types";

// Fixture cho unit test FE (cùng lá số với engine/tests/golden/2026-10-01_suu_duong_nam.json).
// Chép tay từ một lá số tham chiếu;
// ngũ hành sao là tạm, chưa đối chiếu (SPEC §5.3 P7).

const c = (id: string, brightness: Brightness, element: Element): Star => ({ id, kind: "main", brightness, element, polarity: null });
const tot = (id: string, element: Element, brightness?: Brightness, flowing?: boolean): Star => ({ id, kind: "minor", element, polarity: "good", ...(brightness && { brightness }), ...(flowing && { flowing }) });
const xau = (id: string, element: Element, brightness?: Brightness, flowing?: boolean): Star => ({ id, kind: "minor", element, polarity: "bad", ...(brightness && { brightness }), ...(flowing && { flowing }) });

export const MOCK_CHART: Chart = {
  meta: {
    engine_version: "mock",
    input: { dob: "2026-10-01", hour: 1, gender: "male", region: "north", late_rat_hour: false, view_year: 2026 },
  },
  center: {
    solar: "2026-10-01",
    lunar: { y: 2026, m: 8, d: 21, leap: false },
    stem_branch: { year: "binh_ngo", month: "dinh_dau", day: "mau_than", hour: "quy_suu" },
    yin_yang: "duong_nam",
    nayin: "thien_ha_thuy",
    cuc: { id: "hoa_luc_cuc", number: 6 },
    life_ruler: "pha_quan",
    body_ruler: "hoa_tinh",
    life_branch: "than",
    body_branch: "tuat",
    yin_yang_harmony: "concordant",
    tuan: ["dan", "mao"],
    triet: ["thin", "ti"],
    view_year: 2026,
  },
  palaces: [
    {
      branch: "ty", stem: "canh", name: "quan_loc", is_body: false, decade_start: 46, minor_limit_branch: "dan", life_stage: "thai",
      stars: [
        c("pha_quan", "M", "thuy"),
        tot("hy_than", "hoa"), tot("thien_phuc", "tho"), tot("thien_tru", "tho"),
        xau("dia_kiep", "hoa", "H"), xau("tue_pha", "hoa"), xau("thien_hu", "thuy", "D"), xau("thien_khoc", "thuy", "D"),
        xau("dau_quan", "hoa"), xau("thien_khoc", "thuy", undefined, true), xau("thien_hu", "thuy", undefined, true),
      ],
    },
    {
      branch: "suu", stem: "tan", name: "no_boc", is_body: false, decade_start: 56, minor_limit_branch: "mao", life_stage: "duong",
      stars: [
        c("thien_co", "D", "moc"),
        tot("hoa_quyen", "moc", "D"), tot("quoc_an", "tho"), tot("long_duc", "thuy"),
        xau("benh_phu", "thuy"), xau("thien_thuong", "tho"),
      ],
    },
    {
      branch: "dan", stem: "canh", name: "thien_di", is_body: false, decade_start: 66, minor_limit_branch: "thin", life_stage: "truong_sinh",
      stars: [
        c("tu_vi", "M", "tho"), c("thien_phu", "M", "tho"),
        tot("thien_tai", "tho"), tot("dia_giai", "tho"),
        xau("linh_tinh", "hoa", "D"), xau("hoa_tinh", "hoa", "D"), xau("dai_hao", "hoa", "D"), xau("bach_ho", "kim", "D"),
        xau("bach_ho", "kim", undefined, true),
      ],
    },
    {
      branch: "mao", stem: "tan", name: "tat_ach", is_body: false, decade_start: 76, minor_limit_branch: "ti", life_stage: "moc_duc",
      stars: [
        c("thai_am", "H", "thuy"),
        tot("huu_bat", "thuy"), tot("dao_hoa", "moc"), tot("thien_hy", "thuy"), tot("phuc_duc", "tho"),
        tot("thien_giai", "hoa"), tot("thien_duc", "hoa"), tot("phong_cao", "tho"),
        xau("phuc_binh", "hoa"), xau("thien_su", "thuy"),
      ],
    },
    {
      branch: "thin", stem: "nham", name: "tai_bach", is_body: false, decade_start: 86, minor_limit_branch: "ngo", life_stage: "quan_doi",
      stars: [
        c("tham_lang", "V", "thuy"),
        tot("an_quang", "moc"), tot("phuong_cac", "tho"), tot("giai_than", "moc"), tot("thien_tho", "tho"),
        xau("da_la", "kim", "D"), xau("thien_hinh", "hoa"), xau("qua_tu", "tho"), xau("quan_phu_bs", "hoa"),
        xau("dieu_khach", "hoa"), xau("thien_la", "tho"), xau("da_la", "kim", undefined, true),
      ],
    },
    {
      branch: "ti", stem: "quy", name: "tu_tuc", is_body: false, decade_start: 96, minor_limit_branch: "mui", life_stage: "lam_quan",
      stars: [
        c("cu_mon", "H", "thuy"),
        tot("van_khuc", "thuy", "D"), tot("loc_ton", "tho", "D"), tot("bac_sy", "thuy"), tot("thien_quan", "hoa"),
        tot("loc_ton", "tho", undefined, true),
        xau("truc_phu", "kim"), xau("pha_toai", "hoa"),
      ],
    },
    {
      branch: "ngo", stem: "giap", name: "phu_the", is_body: false, decade_start: 106, minor_limit_branch: "than", life_stage: "de_vuong",
      stars: [
        c("liem_trinh", "V", "hoa"), c("thien_tuong", "V", "thuy"),
        tot("luc_si", "hoa"),
        xau("kinh_duong", "kim", "H"), xau("hoa_ky", "thuy", "H"), xau("thai_tue", "hoa"),
        xau("kinh_duong", "kim", undefined, true), xau("thai_tue", "hoa", undefined, true),
      ],
    },
    {
      branch: "mui", stem: "at", name: "huynh_de", is_body: false, decade_start: 116, minor_limit_branch: "dau", life_stage: "suy",
      stars: [
        c("thien_luong", "D", "moc"),
        tot("tam_thai", "thuy"), tot("bat_toa", "moc"), tot("thanh_long", "thuy"), tot("thieu_duong", "hoa"), tot("thai_phu", "kim"),
        xau("thien_khong", "hoa"), xau("luu_ha", "thuy"),
      ],
    },
    {
      branch: "than", stem: "binh", name: "menh", is_body: false, decade_start: 6, minor_limit_branch: "tuat", life_stage: "benh",
      stars: [
        c("that_sat", "M", "kim"),
        tot("thien_ma", "hoa", "H"), tot("thien_y", "thuy"), tot("luu_nien_van_tinh", "hoa"), tot("thien_ma", "hoa", undefined, true),
        xau("thien_dieu", "thuy", "H"), xau("co_than", "tho"), xau("tieu_hao", "hoa", "D"), xau("tang_mon", "moc", "D"),
        xau("tang_mon", "moc", undefined, true),
      ],
    },
    {
      branch: "dau", stem: "dinh", name: "phu_mau", is_body: false, decade_start: 16, minor_limit_branch: "hoi", life_stage: "tu",
      stars: [
        c("thien_dong", "H", "thuy"),
        tot("van_xuong", "kim", "H"), tot("thien_viet", "hoa"), tot("hoa_khoa", "thuy", "H"), tot("hoa_loc", "moc", "H"),
        tot("hong_loan", "thuy"), tot("thieu_am", "thuy"),
        xau("tuong_quan", "moc"),
      ],
    },
    {
      branch: "tuat", stem: "mau", name: "phuc_duc", is_body: true, decade_start: 26, minor_limit_branch: "ty", life_stage: "mo",
      stars: [
        c("vu_khuc", "M", "kim"),
        tot("thien_quy", "tho"), tot("tau_thu", "kim"), tot("duong_phu", "moc"), tot("long_tri", "thuy"), tot("hoa_cai", "kim"),
        xau("dia_khong", "hoa", "H"), xau("quan_phu", "hoa"), xau("dia_vong", "tho"),
      ],
    },
    {
      branch: "hoi", stem: "ky", name: "dien_trach", is_body: false, decade_start: 36, minor_limit_branch: "suu", life_stage: "tuyet",
      stars: [
        c("thai_duong", "H", "hoa"),
        tot("ta_phu", "tho"), tot("thien_khoi", "hoa"), tot("nguyet_duc", "hoa"),
        xau("phi_liem", "hoa"), xau("tu_phu", "kim"), xau("kiep_sat", "hoa"),
      ],
    },
  ],
};

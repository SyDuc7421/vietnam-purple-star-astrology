"""Guard: định danh cấu trúc dùng tiếng Anh (docs/decisions/012).

Mỗi lớp là danh sách tên cũ không được còn trong code. Lớp nào chưa đổi thì xfail(strict=True).
"""

import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
ENGINE = ROOT / "engine"
FRONTEND = ROOT / "frontend"

LAYERS = {
    "internal": ["tam_phuong_branches", "han_overlay", "match_to_hop", "match_to_hop_all", "load_to_hop", "load_phu",
                 "match_phu", "can_nam", "chi_nam", "can_dan", "can_thang", "can_ngay", "chi_ngay", "can_gio", "chi_thang",
                 "am_duong_nam", "am_duong_menh", "sao_loai", "with_khac", "lasotuvi_sao", "_ban_menh", "_luu_positions",
                 "cung_cua", "sao_id", "ten_sao", "thang_am", "ngay_sau", "bai_luan", "khong_co"],
    "chart": ["thien_ban", "ThienBan", "can_chi", "am_duong", "ban_menh", "menh_chu", "than_chu", "cung_menh",
              "cung_than", "thuan_nghich", "thuan_ly", "nghich_ly", "is_than", "trang_sinh", "hoa_of", "ty_muon"],
    "facts": ["dai_han", "dai_han_hien_tai", "tieu_han", "luu_nien", "luu_nguyet", "luu_tu_hoa", "phu_tinh", "giap_cung",
              "tuan_triet", "sat_tinh_hoi", "sat_hoi", "tam_phuong", "tam_hop", "xung_chieu", "dong_cung", "than_cu",
              "hoa_goc", "hien_tai", "giai_doan", "trung_dai_han", "luu_thai_tue", "vcd_from", "tong_quan", "chu_de",
              "su_nghiep_tai_chinh", "tinh_duyen_gia_dao", "suc_khoe", "cong_viec", "moi_quan_he", "cau_hoi",
              "nguoi_xem", "nhiem_vu", "cung_trong_tam", "gioi_tinh", "tuoi_am", "nam_xem", "gioi_han", "luc_cat",
              "luc_sat", "hinh_hao", "cat_phu", "can_cu", "nhat_quan", "cu_the", "giong_an_toan", "du_tang"],
    "kb": ["cach_cuc", "to_hop", "than_the", "huong_dan", "han_sao", "ToHopMatch", "nghe"],
    "rules": ["tam_phuong_has_any", "tam_phuong_has_all", "doi_cung_has_any", "tuan_triet_on", "is_vcd", "moi_cung_mot", "o_cung"],
    "frontend": ["la-so", "da-luu", "thien-ban"],
    # camelCase và hằng số tiếng Việt (decision 012, bổ sung 2026-11-17)
    "camel": ["amDuong", "banMenh", "cachLabel", "cachNoteLabel", "canChiLabel", "coThu", "CoThu", "withCoThu", "currentDaiHan",
              "daiHan", "daiHanBranch", "daiHanStatus", "hanInfo", "luuHoa", "luuNguyet", "luuTuHoa", "menhChu", "thanChu",
              "thanPalace", "xungPalace", "tamHop", "tamPhuong", "tieuHan", "tieuEntry", "thuanNghich", "tuHoa", "tuanTriet",
              "satHoi", "palacesFromMenh", "CachCucList", "withSat", "chuDe", "TRANG_SINH_LABEL", "CACH_LABEL", "CACH_NOTE_LABEL",
              "TO_HOP_LABEL", "HOA_LABEL", "TU_HOA", "TU_HOA_BY_STEM", "SAT_TINH", "LUU_HOA", "LUU_HOA_LABEL", "CHINH_TINH",
              "HAN_CHARS", "HOA", "TRANG_SINH_ID", "THAN_CHU", "MENH_CHU", "NAP_AM_FIX", "HAM_NGOAI_DAC", "GIAP_PAIRS", "KNOWN_TS",
              "NO_DAI_HAN"],
}

# Tên biến, tham số, hàm Python tiếng Việt (kiểm bằng ast, không dính chuỗi hay docstring)
VI_PY_NAMES = {"tb", "th1", "th2", "xung", "can", "chi", "gio", "cung", "hoa", "ts", "luu", "dh", "th"}

ALL = {t for tokens in LAYERS.values() for t in tokens}

# Chỗ còn đọc tên cũ có chủ đích: link, lá số lưu và dữ liệu nguồn trước decision 012
LEGACY_OK = {
    "engine/tools/import_reference.py": {"thuan_ly", "nghich_ly"},
    "engine/tools/review_reports.py": {"ty_muon"},
    "frontend/src/lib/chart/saved.ts": {"ty_muon"},
    "frontend/src/lib/chart/saved.test.ts": {"ty_muon"},
    # test liệt kê tên cũ để khẳng định chúng không còn
    "engine/tests/test_kb.py": {"han_sao", "nghe", "than_the", "to_hop", "dai_han", "tieu_han"},
    "engine/tests/test_contract.py": ALL,
    # khóa dict của thư viện lasotuvi (vendored)
    "engine/src/tuvi_engine/chart.py": {"amDuong"},
    "frontend/src/lib/interpret/prompt.test.ts": ALL,
    "frontend/src/lib/chart/input.ts": {"ty_muon", "cong_viec", "moi_quan_he"},
    "frontend/src/lib/chart/input.test.ts": {"ty_muon", "cong_viec", "moi_quan_he"},
    # note key của rule là id miền (decision 012), trùng chữ với tên cấu trúc cũ
    "engine/src/tuvi_engine/rules/loc_ma_giao_tri.yaml": {"dong_cung"},
    "frontend/src/lib/chart/labels.ts": {"dong_cung", "luc_sat", "tuan_triet", "hinh_hao"},
    # redirect route cũ
    "frontend/next.config.ts": {"la-so", "da-luu"},
    "frontend/src/lib/routes.test.ts": {"la-so", "da-luu"},
}

VI_TEST_PARTS = {"khong", "co", "va", "cua", "theo", "nap", "lay", "gom", "moi", "khoi", "noi", "ghi", "dung", "chua",
                 "ten", "sinh", "quyet", "dinh", "lon", "cac", "giua", "ro", "dac", "tinh", "nghich", "ly", "khi", "khac",
                 "xem", "ban", "boi", "canh", "nhieu", "thong", "truoc", "toan", "diem", "thang", "chu", "phu", "sao",
                 "han", "luu", "cung", "tam", "phuong", "tuan", "triet", "cu", "tong", "quan", "chinh", "hop", "dong",
                 "xung", "chieu", "trung", "goc", "doi", "tieu", "dai", "nien", "nguyet", "huong", "dan", "ngay", "hai",
                 "vong", "tach", "bang", "nhap"}


def _files() -> list[Path]:
    src = ENGINE / "src"
    files = [p for p in src.rglob("*.py") if "lasotuvi" not in p.parts]
    files += sorted((ENGINE / "tools").glob("*.py"))
    files += sorted((ENGINE / "tests").glob("*.py"))
    files += sorted((ENGINE / "tests" / "golden").glob("*.json"))
    files += sorted((src / "tuvi_engine" / "rules").glob("*.yaml"))
    for ext in ("ts", "tsx"):
        files += sorted((FRONTEND / "src").rglob(f"*.{ext}"))
    files.append(FRONTEND / "next.config.ts")
    return [p for p in files if p.name != "test_naming.py" and p.exists()]


def _strip_comment(line: str, suffix: str) -> str:
    if suffix == ".py":
        return line.split("#", 1)[0]
    if suffix in (".ts", ".tsx"):
        return re.sub(r"(^|\s)//.*$", "", line)
    return line


def scan(tokens: list[str]) -> list[str]:
    pattern = re.compile(r"(?<![A-Za-z0-9_])(" + "|".join(map(re.escape, tokens)) + r")(?![A-Za-z0-9_])")
    hits = []
    for path in _files():
        rel = path.relative_to(ROOT)
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            for m in pattern.finditer(_strip_comment(line, path.suffix)):
                if m.group(1) in LEGACY_OK.get(str(rel), set()):
                    continue
                hits.append(f"{rel}:{n}: {m.group(1)}")
    names = [p.name for p in (ROOT / "kb").iterdir() if p.is_dir()]
    names += [p.name for p in (FRONTEND / "src" / "app").iterdir() if p.is_dir()]
    hits += [f"dir: {name}" for name in names if name in tokens]
    return hits


def _check(layer: str) -> None:
    hits = scan(LAYERS[layer])
    assert not hits, "\n".join(hits[:50])


def test_layer_internal():
    _check("internal")


def test_layer_chart():
    _check("chart")


def test_layer_facts():
    _check("facts")


def test_layer_kb():
    _check("kb")


def test_layer_rules():
    _check("rules")


def test_layer_frontend():
    _check("frontend")


def _domain_slugs() -> list[str]:
    from tuvi_engine.chart import BRANCHES, PALACE_NAMES, STEMS
    from tuvi_engine.stars import STAR_ID

    # Id miền giữ slug Việt (decision 012), được phép nằm trong tên test
    slugs = set(STAR_ID.values()) | set(BRANCHES) | set(STEMS) | set(PALACE_NAMES) | {"dau_quan", "luu_ha"}
    return sorted(slugs, key=len, reverse=True)


def test_layer_camel():
    _check("camel")


def test_python_variable_names_english():
    import ast

    bad = []
    files = [p for p in (ENGINE / "src").rglob("*.py") if "lasotuvi" not in p.parts]
    files += sorted((ENGINE / "tools").glob("*.py")) + sorted((ENGINE / "tests").glob("*.py"))
    for path in files:
        if path.name == "test_naming.py":
            continue
        for node in ast.walk(ast.parse(path.read_text(encoding="utf-8"))):
            name = node.id if isinstance(node, ast.Name) else node.arg if isinstance(node, ast.arg) else None
            if name in VI_PY_NAMES:
                bad.append(f"{path.relative_to(ROOT)}:{node.lineno}: {name}")
    assert not bad, "\n".join(bad[:50])


def test_python_test_names_english():
    slugs = _domain_slugs()
    bad = []
    for path in sorted((ENGINE / "tests").glob("*.py")):
        for n, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            m = re.match(r"\s*def (test_\w+)", line)
            if not m:
                continue
            name = f"_{m.group(1)}_"
            for slug in slugs:
                name = name.replace(f"_{slug}_", "_")
            if VI_TEST_PARTS & set(name.split("_")[2:]):
                bad.append(f"{path.name}:{n}: {m.group(1)}")
    assert not bad, "\n".join(bad)

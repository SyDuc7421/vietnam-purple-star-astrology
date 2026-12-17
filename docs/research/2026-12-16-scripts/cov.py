import sys
sys.path.insert(0, "/home/user/vietnam-purple-star-astrology/engine/tests")
from test_rules import synth, RULES
from tuvi_engine.rules import match_rule
IDS = "ta_huu_giap_menh xuong_khuc_giap_menh khoi_viet_giap_menh minh_chau_xuat_hai kinh_da_giap_menh khong_kiep_giap_menh hoa_linh_giap_menh hinh_tu_hiep_an song_loc loc_ton_thu_menh loc_ma_giao_tri tai_loc_hiep_ma loc_phung_luong_sat tam_hoa_lien_chau hoa_ky_thu_menh kinh_duong_thu_menh ma_lac_khong_vong linh_xuong_da_vu van_que_van_hoa thach_trung_an_ngoc quan_than_khanh_hoi menh_vo_chinh_dieu than_menh_dong_cung tuan_triet_an_menh".split()
for r in RULES:
    if r["id"] not in IDS: continue
    fired = set(); pos = neg = 0; noeff=0
    for t in r["tests"]:
        c = synth(t["menh"], t.get("stars", {}), t.get("than"), t.get("tuan", ()), t.get("triet", ()), t.get("year_stem","giap"), t.get("hour","ty"), t.get("life_stage"))
        ms = [m for m in match_rule(r, c) if m["branch"] == t.get("at", t["menh"])]
        if t["expect"]:
            pos += 1
            if "effects" not in t: noeff+=1
            for m in ms: fired |= {e["note_key"] for e in m["effects"]}
        else: neg += 1
    allk = {m["note_key"] for m in r.get("modifiers", [])}
    print(f"{r['id']}: pos={pos} neg={neg} no_effects_field={noeff} untested={sorted(k.split('.')[-1] for k in allk-fired)}")

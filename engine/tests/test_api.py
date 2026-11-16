from fastapi.testclient import TestClient

from tuvi_engine.api import app

client = TestClient(app)


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["engine_version"]


def test_chart_ok():
    r = client.post("/v1/chart", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "view_year": 2026})
    assert r.status_code == 200
    body = r.json()
    assert body["center"]["life_branch"] == "than"
    assert len(body["palaces"]) == 12


def test_chart_invalid_date():
    r = client.post("/v1/chart", json={"dob": "1994-02-30", "hour": 8, "gender": "male"})
    assert r.status_code == 422
    assert r.json()["error"]["code"] == "INVALID_INPUT"


def test_chart_ngoai_khoang_nam():
    r = client.post("/v1/chart", json={"dob": "1850-01-01", "hour": 0, "gender": "male"})
    assert r.status_code == 422
    assert r.json()["error"]["code"] == "INVALID_DATE"


def test_chart_late_rat_hour_wrong_hour():
    r = client.post("/v1/chart", json={"dob": "1994-04-23", "hour": 3, "gender": "male", "late_rat_hour": True})
    assert r.status_code == 422
    assert r.json()["error"]["code"] == "INVALID_HOUR"


def test_facts_kem_cach_cuc():
    r = client.post("/v1/facts", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "view_year": 2026})
    assert r.status_code == 200
    body = r.json()
    assert any(f["id"] == "f.menh.that_sat" for f in body["facts"])
    assert len(body["rules_version"]) == 12
    assert "sat_pha_tham" in {m["rule_id"] for m in body["matches"]}


def test_facts_with_combos():
    # Golden 1981-03-10 giờ Ngọ: Thái Dương hãm + Hình Kỵ ở Phụ Mẫu
    r = client.post("/v1/facts", json={"dob": "1981-03-10", "hour": 6, "gender": "male", "view_year": 2026})
    got = {t["key"]: t for t in r.json()["to_hop"]}
    assert got["to_hop.thai_duong_hinh_ky.phu_mau"]["palace"] == "phu_mau"
    assert set(got["to_hop.thai_duong_hinh_ky.phu_mau"]) == {"key", "palace", "branch"}


def test_rules_match():
    r = client.post("/v1/rules/match", json={"dob": "1994-04-23", "hour": 8, "gender": "male", "view_year": 2026})
    assert r.status_code == 200
    assert "sat_pha_tham" in {m["rule_id"] for m in r.json()["matches"]}

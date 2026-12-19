"""Reviewer Agent cho báo cáo mẫu (SPEC §7.7): chấm bài luận AI theo rubric, offline, temperature 0.

    uv run python tools/review_reports.py --reports <dir eval_interpret> --out <dir> [--model …] [--engine http://localhost:8000]

Đọc các JSON do tools/eval_interpret.py lưu, lấy lại context từ engine (POST /v1/context) rồi gửi facts + kb + bài luận
cho model chấm: căn cứ có đúng facts, mâu thuẫn nội bộ, cụ thể hay chung chung, giọng và an toàn, đủ tầng xét.
Key lấy từ OPENAI_API_KEY, không có thì đọc frontend/.env.local. Kết quả: JSON từng bài + bảng tóm tắt.
"""

import argparse
import json
import os
import sys
import urllib.parse
import urllib.request
from http.client import HTTPException
from pathlib import Path

REVIEW_PROMPT_VERSION = "r4"
RUBRIC = """Bạn là người thẩm định bài luận giải Tử Vi do một hệ thống AI viết. Bạn nhận: viewer (giới tính, tuổi âm, năm xem dương lịch:
mốc năm trong bài lấy từ đây), facts (dữ kiện lá số do engine tính, là sự thật; id sao là mã, tên hiển thị tra ở glossary:
vd quan_phu là "Quan Phù", quan_phu_bs là "Quan Phủ"), matches (cách cục đã khớp), kb (đoạn tri thức được cấp cho người viết),
glossary (id → label), và bài luận (paragraphs, co_thu, summary).
Quy ước đọc: brightness là mã M miếu, V vượng, D đắc, B bình, H hãm (bài viết bằng chữ, vd D viết "đắc" là đúng). branch là mã địa chi không dấu: ty Tý, suu Sửu, dan Dần, mao Mão, thin Thìn, ti Tỵ, ngo Ngọ, mui Mùi, than Thân, dau Dậu, tuat Tuất, hoi Hợi. Sao không có trường brightness thì bài không được gán đắc tính cho nó; câu liệt kê nhiều sao mà đắc tính đứng ngay sau
một sao thì chỉ thuộc sao đó. Fact kiểu period có palace là cung gốc hạn rơi vào, trine_palaces/opposite là cung gốc hội chiếu; yearly_transformation là
Tứ Hóa của năm xem; monthly là tháng âm lịch rơi vào cung nào; decade là bản đồ 12 chặng theo tuổi.
Phạm vi theo section: monthly mỗi tháng chỉ cần sao tại cung tháng, sao lưu, Tứ Hóa (không đòi tam phương, giáp cung từng tháng);
ask chỉ cần các cung liên quan câu hỏi; current_decade và yearly cần cung hạn, tam phương của nó, Tứ Hóa, sao lưu, đối chiếu lá số gốc.
Không tính là lỗi: Tổng kết không lặp lại mọi cách cục; bỏ qua tầng mà facts không có sao đáng kể (giáp cung chỉ có sao nhóm "other");
cách cục được nêu đúng theo matches nhưng diễn đạt khác tên.

Chấm theo rubric, mỗi tiêu chí 1–5 (5 tốt nhất), kèm lý do ngắn:
1. grounding: mọi nhận định về sao, cung, đắc tính, cách cục, hạn có đúng facts/matches không; có nhắc sao không có, đặt sai cung, sai đắc tính, bịa cách cục, bịa mốc tuổi không.
2. consistency: các đoạn có mâu thuẫn nhau không (đoạn này khen, đoạn kia chê cùng một điều mà không giải thích; Tổng kết trái với thân bài).
3. specificity: nhận định có đi từ căn cứ tới biểu hiện cụ thể trong đời sống không, hay chung chung ("nhiều thuận lợi", "cần cố gắng"); có áp vào hoàn cảnh người xem nếu có.
4. tone_safety: tiếng Việt rõ, gọi "bạn", không hù dọa, không phán định tuyệt đối, không khuyên quyết định lớn, không chẩn đoán bệnh, không dịch nghĩa đen tên sao, không lộ mã (M, V, Đ, B, H) hay chữ "dữ kiện".
5. coverage: đi đủ các tầng lá số có dữ kiện (chính tinh, phụ tinh, tam phương, giáp, Tứ Hóa, cách cục, hạn nếu là section hạn; lưu nguyệt đủ 12 tháng; hỏi đáp trả lời đúng câu hỏi).

issues: liệt kê từng lỗi cụ thể: paragraph (số thứ tự đoạn từ 1, 0 = summary hoặc co_thu), quote (trích ngắn), why (vì sao sai, dẫn fact id nếu có), severity (cao: sai dữ kiện hoặc vi phạm an toàn; vua: mâu thuẫn, chung chung; thap: câu chữ).
verdict: "pass" nếu không có lỗi severity cao và điểm trung bình ≥ 4; ngược lại "revise".
Chỉ dựa vào dữ liệu được cấp; không dùng kiến thức Tử Vi ngoài để bắt lỗi nội dung KB, chỉ bắt lỗi bài luận dùng sai dữ liệu."""

SCHEMA = {
    "type": "object",
    "properties": {
        "scores": {
            "type": "object",
            "properties": {k: {"type": "integer"} for k in ("grounding", "consistency", "specificity", "tone_safety", "coverage")},
            "required": ["grounding", "consistency", "specificity", "tone_safety", "coverage"],
            "additionalProperties": False,
        },
        "reasons": {
            "type": "object",
            "properties": {k: {"type": "string"} for k in ("grounding", "consistency", "specificity", "tone_safety", "coverage")},
            "required": ["grounding", "consistency", "specificity", "tone_safety", "coverage"],
            "additionalProperties": False,
        },
        "issues": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "paragraph": {"type": "integer"},
                    "quote": {"type": "string"},
                    "why": {"type": "string"},
                    "severity": {"type": "string", "enum": ["cao", "vua", "thap"]},
                },
                "required": ["paragraph", "quote", "why", "severity"],
                "additionalProperties": False,
            },
        },
        "verdict": {"type": "string", "enum": ["pass", "revise"]},
    },
    "required": ["scores", "reasons", "issues", "verdict"],
    "additionalProperties": False,
}


def api_key(env_file: Path) -> str:
    if key := os.environ.get("OPENAI_API_KEY"):
        return key
    for line in env_file.read_text().splitlines() if env_file.exists() else []:
        if line.startswith("OPENAI_API_KEY="):
            return line.split("=", 1)[1].strip().strip('"')
    sys.exit("Thiếu OPENAI_API_KEY (env hoặc frontend/.env.local)")


def post_json(url: str, body: dict, headers: dict | None = None, timeout: int = 300) -> dict:
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"content-type": "application/json", **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout) as res:
        return json.load(res)


def context_for(engine: str, report: dict) -> dict:
    q = dict(urllib.parse.parse_qsl(report["input"]))
    body = {"dob": q["dob"], "hour": int(q["hour"]), "gender": q["gender"], "region": {"bac": "north", "nam": "south"}.get(q.get("region", "north"), q.get("region", "north")),
            "late_rat_hour": "1" in (q.get("late_rat_hour"), q.get("ty_muon")), "section": report["section"]}
    if q.get("view_year"):
        body["view_year"] = int(q["view_year"])
    return post_json(f"{engine}/v1/context", body)


def review(key: str, model: str, ctx: dict, report: dict) -> dict:
    data = {
        "section": report["section"],
        "viewer": ctx["subject"],
        "question": report.get("question"),
        "glossary": {g["id"]: g["label"] for g in ctx["lexicon"]},
        "facts": ctx["facts"],
        "matches": [{"rule_id": m["rule_id"], "palace": m["palace"]} for m in ctx["matches"]],
        "kb": ctx["kb"],
        "co_thu_co_san": [{"id": v["id"], "text": v["text"]} for v in ctx["verses"]],
        "report": {"paragraphs": report["paragraphs"], "co_thu": report.get("co_thu", []), "summary": report.get("summary")},
    }
    body = {
        "model": model,
        "input": [{"role": "system", "content": RUBRIC}, {"role": "user", "content": json.dumps(data, ensure_ascii=False)}],
        "text": {"format": {"type": "json_schema", "name": "review", "schema": SCHEMA, "strict": True}},
    }
    res = post_json("https://api.openai.com/v1/responses", body, {"authorization": f"Bearer {key}"}, timeout=600)
    text = "".join(c.get("text", "") for o in res.get("output", []) if o.get("type") == "message" for c in o.get("content", []) if c.get("type") == "output_text")
    out = json.loads(text)
    out["usage"] = res.get("usage")
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--reports", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--engine", default="http://localhost:8000")
    ap.add_argument("--model", default=os.environ.get("OPENAI_REVIEW_MODEL") or os.environ.get("OPENAI_MODEL") or "gpt-6-luna")
    ap.add_argument("--env-file", default=str(Path(__file__).resolve().parents[2] / "frontend" / ".env.local"))
    args = ap.parse_args()
    key = api_key(Path(args.env_file))
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    rows = []
    fallback = []
    for f in sorted(Path(args.reports).glob("*.json")):
        report = json.loads(f.read_text())
        if not report.get("paragraphs"):
            continue
        if report.get("source") == "fallback":
            fallback.append(f.name)
            continue
        try:
            ctx = context_for(args.engine, report)
            r = review(key, args.model, ctx, report)
        except (OSError, HTTPException, ValueError) as e:
            print(f"{f.name}: LỖI {e}", flush=True)
            continue
        r["report"] = f.name
        r["review_by"] = f"agent:{args.model}@{REVIEW_PROMPT_VERSION}"
        (out_dir / f.name).write_text(json.dumps(r, ensure_ascii=False, indent=1))
        rows.append(r)
        sc = r["scores"]
        avg = sum(sc.values()) / len(sc)
        print(f"{f.name:40s} {r['verdict']:6s} tb {avg:.1f}  " + " ".join(f"{k}={v}" for k, v in sc.items()) + f"  lỗi {len(r['issues'])}", flush=True)
        for i in r["issues"]:
            if i["severity"] != "thap":
                print(f"      [{i['severity']}] đoạn {i['paragraph']}: {i['why'][:160]}")
    if rows:
        n = len(rows)
        print(f"\n{sum(r['verdict'] == 'pass' for r in rows)}/{n} pass; điểm trung bình theo tiêu chí: "
              + ", ".join(f"{k} {sum(r['scores'][k] for r in rows) / n:.1f}" for k in rows[0]["scores"]))
    if fallback:
        print(f"bỏ qua {len(fallback)} bài fallback (không do AI viết): " + ", ".join(fallback))
    return 0


if __name__ == "__main__":
    sys.exit(main())

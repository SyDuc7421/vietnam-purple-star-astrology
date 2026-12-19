"""Chạy thử luận giải AI qua frontend (POST /api/interpret, SSE) trên vài lá số × section, đo thời gian, số lần
validator trượt, độ dài, nguồn (ai/cache/fallback); lưu bài vào thư mục để đọc chất lượng.

    uv run python tools/eval_interpret.py --out <dir> [--base http://localhost:3000] [--sections overview,yearly] [--charts 3]
    uv run python tools/eval_interpret.py --out <dir> --sections ask --question "Năm nay có nên đổi việc?"

Cần frontend đang chạy với OPENAI_API_KEY. Mỗi lá số × section là một lần gọi model (trừ cache).
"""

import argparse
import json
import sys
import time
import urllib.request
from http.client import HTTPException
from pathlib import Path

CHARTS = [
    "name=A&dob=1994-04-23&hour=8&gender=male",
    "name=B&dob=1988-11-02&hour=3&gender=female",
    "name=C&dob=2002-04-24&hour=3&gender=male",
    "name=D&dob=1976-01-30&hour=11&gender=female",
    "name=E&dob=1965-07-07&hour=0&gender=male",
]


def run(base: str, inp: str, section: str, question: str | None) -> dict:
    body = {"input": inp, "section": section, **({"question": question} if question and section == "ask" else {})}
    req = urllib.request.Request(f"{base}/api/interpret", data=json.dumps(body).encode(), headers={"content-type": "application/json"})
    t0 = time.time()
    out = {"section": section, "input": inp, "validating": [], "paragraphs": [], "error": None, **({"question": question} if question and section == "ask" else {})}
    with urllib.request.urlopen(req, timeout=600) as res:
        event = None
        for raw in res:
            line = raw.decode().rstrip("\n")
            if line.startswith("event: "):
                event = line[7:]
            elif line.startswith("data: ") and event:
                data = json.loads(line[6:])
                if event == "validating":
                    out["validating"].append(data["errors"])
                elif event == "paragraph":
                    out["paragraphs"].append(data["paragraph"])
                elif event == "section_done":
                    out.update(summary=data["summary_one_line"], co_thu=data["co_thu"], source=data["source"])
                elif event == "error":
                    out["error"] = data
    out["seconds"] = round(time.time() - t0, 1)
    out["chars"] = sum(len(p["text"]) for p in out["paragraphs"])
    return out


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--base", default="http://localhost:3000")
    ap.add_argument("--sections", default="overview,current_decade,yearly")
    ap.add_argument("--charts", type=int, default=3)
    ap.add_argument("--question", default=None)
    args = ap.parse_args()
    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    rows = []
    for inp in CHARTS[: args.charts]:
        for section in args.sections.split(","):
            try:
                r = run(args.base, inp, section, args.question)
            except (OSError, HTTPException, ValueError) as e:
                r = {"section": section, "input": inp, "error": {"message": str(e)}, "validating": [], "paragraphs": [], "seconds": 0, "chars": 0}
            name = f"{inp.split('&')[0][5:]}_{section.replace('.', '_')}.json"
            (out_dir / name).write_text(json.dumps(r, ensure_ascii=False, indent=1))
            rows.append(r)
            flag = r.get("error", {}) or {}
            print(
                f"{inp.split('&')[0][5:]} {section:28s} {r.get('source', '-'):8s} {r['seconds']:6.1f}s "
                f"{len(r['paragraphs']):3d} đoạn {r['chars']:6d} ký tự  thử lại {len(r['validating'])}"
                + (f"  LỖI {flag.get('message')}" if flag else ""),
                flush=True,
            )
            for errs in r["validating"]:
                for e in errs:
                    print(f"      validator: {e}")
    ok = [r for r in rows if r.get("source") == "ai"]
    print(f"\n{len(ok)}/{len(rows)} bài do AI viết qua validator; thử lại trung bình {sum(len(r['validating']) for r in rows) / max(len(rows), 1):.2f}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

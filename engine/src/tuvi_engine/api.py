"""Engine service nội bộ (SPEC §8): POST /v1/chart, /v1/facts, /v1/rules/match, /v1/context;
KB: GET /v1/kb/{key}, POST /v1/kb/lookup.

Lỗi chuẩn {"error": {"code", "message"}}.
"""

from datetime import date
from typing import Literal

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field

from tuvi_engine import ENGINE_VERSION
from tuvi_engine.chart import build_chart
from tuvi_engine.context import build_context
from tuvi_engine.facts import build_facts
from tuvi_engine.kb import load_kb, public
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import match_rules
from tuvi_engine.combos import match_combos_all

app = FastAPI(title="Tử Vi engine", version=ENGINE_VERSION)


class KbLookupRequest(BaseModel):
    keys: list[str] = Field(max_length=500)


class ChartRequest(BaseModel):
    dob: date
    hour: int = Field(ge=0, le=11)
    gender: Literal["male", "female"]
    region: Literal["north", "south"] = "north"
    late_rat_hour: bool = False
    view_year: int | None = Field(default=None, ge=1900, le=2100)


def _error(status: int, code: str, message: str) -> JSONResponse:
    return JSONResponse(status_code=status, content={"error": {"code": code, "message": message}})


@app.exception_handler(RequestValidationError)
async def _validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
    first = exc.errors()[0]
    field = ".".join(str(p) for p in first["loc"][1:])
    return _error(422, "INVALID_INPUT", f"{field}: {first['msg']}")


@app.get("/health")
def health() -> dict:
    return {"ok": True, "engine_version": ENGINE_VERSION}


class ContextRequest(ChartRequest):
    section: str = Field(max_length=32)


def _with_chart(req: ChartRequest, fn):
    try:
        chart = build_chart(ChartInput(**req.model_dump(exclude={"section"})))
        return fn(chart)
    except ValueError as e:
        code, _, message = str(e).partition(": ")
        return _error(422, code, message)


@app.post("/v1/chart")
def chart(req: ChartRequest):
    return _with_chart(req, lambda c: c)


@app.post("/v1/facts")
def facts(req: ChartRequest):
    """FactSheet + cách cục khớp + tổ hợp sao khớp (cho panel cung và luận giải)."""
    return _with_chart(req, lambda c: {**build_facts(c), **match_rules(c), "combos": match_combos_all(c)})


@app.post("/v1/rules/match")
def rules_match(req: ChartRequest):
    return _with_chart(req, match_rules)


@app.post("/v1/context")
def context(req: ContextRequest):
    """Context cho một section luận giải AI (SPEC §7.2)."""
    return _with_chart(req, lambda c: build_context(c, req.section))


@app.get("/v1/kb/{key}")
def kb_get(key: str):
    entries, version = load_kb()
    if key not in entries:
        return _error(404, "KB_NOT_FOUND", f"Không có entry {key}")
    return {"kb_version": version, "entry": public(entries[key])}


@app.post("/v1/kb/lookup")
def kb_lookup(req: KbLookupRequest):
    """Tra nhiều key một lần (panel cung cần ~30 key cho một lá số)."""
    entries, version = load_kb()
    return {
        "kb_version": version,
        "entries": {k: public(entries[k]) for k in req.keys if k in entries},
        "missing": [k for k in req.keys if k not in entries],
    }

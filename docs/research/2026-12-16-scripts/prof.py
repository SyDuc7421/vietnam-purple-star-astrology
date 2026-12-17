import time, json, statistics
from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.context import build_context
from tuvi_engine.facts import build_facts
from tuvi_engine.rules import match_rules
from tuvi_engine.kb import load_kb
from datetime import date
charts=[("1994-04-23",8,"male"),("1988-11-02",3,"female"),("2002-04-24",3,"male")]
load_kb(); 
secs=["overview","palace.menh","palace.quan_loc","current_decade","yearly","monthly","topic.career_finance","topic.love_family","ask"]
for dob,h,g in charts[:1]:
    t=time.perf_counter(); c=build_chart(ChartInput(dob=date.fromisoformat(dob),hour=h,gender=g)); tc=time.perf_counter()-t
    t=time.perf_counter(); build_facts(c); tf=time.perf_counter()-t
    t=time.perf_counter(); match_rules(c); tr=time.perf_counter()-t
    print(f"chart {tc*1000:.1f}ms facts {tf*1000:.1f}ms rules {tr*1000:.1f}ms")
for dob,h,g in charts:
    c=build_chart(ChartInput(dob=date.fromisoformat(dob),hour=h,gender=g))
    for s in secs:
        t=time.perf_counter(); ctx=build_context(c,s); dt=time.perf_counter()-t
        kbchars=sum(len(e["body"]) for e in ctx["kb"]); total=len(json.dumps(ctx,ensure_ascii=False))
        lex=len(json.dumps(ctx["lexicon"],ensure_ascii=False))
        print(f"{dob} {s:22s} {dt*1000:6.1f}ms facts={len(ctx['facts']):3d} kb={len(ctx['kb']):3d} kbchars={kbchars:6d} ctxchars={total:6d} lexicon={lex} verses={len(ctx['verses'])} missing={len(ctx['kb_missing'])}")

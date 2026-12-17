import json, re
from datetime import date
from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.context import build_context, PALACES
src=open('/home/user/vietnam-purple-star-astrology/frontend/src/lib/interpret/prompt.ts').read()
sysp=src.split('export const SYSTEM_PROMPT = `')[1].split('`;')[0]
SECS=["overview",*[f"palace.{p}" for p in PALACES],"current_decade","yearly","monthly","topic.career_finance","topic.love_family","topic.health"]
print("system chars",len(sysp))
tot=[]
for dob,h,g in [("1994-04-23",8,"male"),("1988-11-02",3,"female"),("2002-04-24",3,"male")]:
    c=build_chart(ChartInput(dob=date.fromisoformat(dob),hour=h,gender=g))
    s=0; rows=[]
    for sec in SECS:
        ctx=build_context(c,sec)
        user={k:ctx[k] for k in ("section","focus","subject","limits","facts","matches","kb","verses","glossary")}
        n=len(json.dumps(user,ensure_ascii=False)); s+=n; rows.append((sec,n))
    tot.append(s)
    print(dob, "user chars total", s, "max", max(rows,key=lambda r:r[1]), "min", min(rows,key=lambda r:r[1]))
print("avg user chars per chart", sum(tot)//3)

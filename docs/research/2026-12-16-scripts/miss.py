import collections, itertools
from datetime import date
from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.context import build_context
from tuvi_engine.rules import load_rules, match_rule
miss=collections.Counter()
for y in range(1960,2005,3):
  for h in (0,5,9):
    c=build_chart(ChartInput(dob=date(y,6,15),hour=h,gender="male"))
    for s in ("current_decade","yearly"):
        for k in build_context(c,s)["kb_missing"]: miss[k.split(".")[0]+"."+("*" )]+=0; miss[k]+=1
print([k for k in miss.most_common(15)])
r=[r for r in load_rules()[0] if r["id"]=="luong_trung_hoa_cai"][0]
print(r["when"]); n=0;hit=0
for y in range(1940,2000):
  for m in (1,4,7,10):
    for h in range(12):
      for g in ("male","female"):
        n+=1; hit+=bool(match_rule(r,build_chart(ChartInput(dob=date(y,m,10),hour=h,gender=g))))
print(hit,"/",n)

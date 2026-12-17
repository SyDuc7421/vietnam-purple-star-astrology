import collections
from datetime import date, timedelta
from tuvi_engine.chart import build_chart
from tuvi_engine.normalize import ChartInput
from tuvi_engine.rules import load_rules, match_rule
r=[r for r in load_rules()[0] if r["id"]=="phu_tuong_trieu_vien"][0]
lay=collections.Counter()
d=date(1960,1,1)
while d<date(1975,1,1):
  for h in range(12):
    c=build_chart(ChartInput(dob=d,hour=h,gender="male"))
    if match_rule(r,c):
      pos={p["name"]:tuple(sorted(s["id"] for s in p["stars"] if s["kind"]=="main")) for p in c["palaces"]}
      lay[(pos["menh"],pos["tai_bach"],pos["quan_loc"])]+=1
  d+=timedelta(days=5)
print(lay)

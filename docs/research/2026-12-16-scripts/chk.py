from datetime import date, timedelta
from tuvi_engine.chart import build_chart, BRANCHES
from tuvi_engine.normalize import ChartInput
from tuvi_engine.facts import trine_branches
bad_ta=0; hours=set(); trine_cases=set()
d=date(1950,1,1)
while d<date(1960,1,1):
  for h in range(12):
    c=build_chart(ChartInput(dob=d,hour=h,gender="male"))
    where={s["id"]:p for p in c["palaces"] for s in p["stars"] if not s.get("flowing")}
    ta=where["ta_phu"]; huu=where["huu_bat"]
    if (ta["name"]=="phu_the") != (h==8): bad_ta+=1
    if huu["name"]=="phu_the": hours.add(h)
    trine_cases.add((ta["branch"], huu["branch"] in trine_branches(ta["branch"]) or huu["branch"]==ta["branch"]))
  d+=timedelta(days=13)
print("ta_phu_the iff gio Than, vi pham:",bad_ta, "| huu o phu the cac gio:",sorted(hours))
print("Tả -> Hữu trong tam phương/đồng cung:",sorted(trine_cases))

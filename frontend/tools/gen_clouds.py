"""Sinh mây cuộn (tường vân) SVG cho hero: viền ngoài của hợp các cụm tròn (mép gợn sóng), xoắn từ mép cuộn vào, đuôi vuốt thon.

Chạy từ frontend/: python3 tools/gen_clouds.py public/assets/clouds
"""
import math
import sys

FILL = "#DCE9E5"
STROKE = "#A8843C"
SW = 1.5
N = 720  # số điểm lấy mẫu trên mỗi cụm


def f(x):
    return f"{x:.1f}".rstrip("0").rstrip(".")


def poly(pts):
    return "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)


def line(d, w=SW):
    return f'<path d="{d}" fill="none" stroke="{STROKE}" stroke-width="{f(w)}" stroke-linecap="round" stroke-linejoin="round"/>'


def inside(x, y, c, eps=0.4):
    cx, cy, r = c[:3]
    return math.hypot(x - cx, y - cy) < r - eps


def runs(flags):
    """Các đoạn liên tiếp True trên vòng tròn (xử lý nối đầu–cuối)."""
    if all(flags):
        return [list(range(N)) + [0]]
    start = flags.index(False)
    order = [(start + k) % N for k in range(N)]
    out, cur = [], []
    for i in order:
        if flags[i]:
            cur.append(i)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return [r for r in out if len(r) > 12]


def body(circles):
    """circles: (cx, cy, r, xoắn_tại_góc|None, chiều_xoắn, vẽ_nét_trong)."""
    fills = "".join(f'<circle cx="{f(c[0])}" cy="{f(c[1])}" r="{f(c[2])}" fill="{FILL}"/>' for c in circles)
    strokes = []
    for i, (cx, cy, r, curl_at, cw, inner) in enumerate(circles):
        others = [c for j, c in enumerate(circles) if j != i]
        pts = [(cx + r * math.cos(2 * math.pi * k / N), cy + r * math.sin(2 * math.pi * k / N)) for k in range(N)]
        outside = [not any(inside(x, y, o) for o in others) for x, y in pts]
        for run in runs(outside):
            strokes.append(line(poly([pts[k] for k in run])))
        # nét cung trong: phần viền nằm trong cụm khác, chỉ nửa trên (lớp mây chồng)
        if inner:
            covered = [not o and math.sin(2 * math.pi * k / N) < 0.15 for k, o in enumerate(outside)]
            for run in runs(covered):
                strokes.append(line(poly([pts[k] for k in run]), SW * 0.8))
        if curl_at is not None:
            strokes.append(line(curl(cx, cy, r, curl_at, cw)))
    return fills + "".join(strokes)


def curl(cx, cy, r, a0, cw, turns=1.25):
    """Xoắn bắt đầu sát mép tại góc a0 (độ), cuộn vào tâm lệch về phía mép."""
    a0 = math.radians(a0)
    # tâm xoắn lệch nửa bán kính về phía mép để cuộn nằm gọn trong cụm
    ox, oy = cx + 0.32 * r * math.cos(a0), cy + 0.32 * r * math.sin(a0)
    R = r * 0.62
    pts = []
    n = 70
    for i in range(n + 1):
        t = i / n
        th = a0 + (1 if cw else -1) * t * turns * 2 * math.pi
        rr = R * (1 - 0.82 * t)
        pts.append((ox + rr * math.cos(th), oy + rr * math.sin(th)))
    return poly(pts)


def bezier(p, t):
    u = 1 - t
    return tuple(u**3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t**3 * d for a, b, c, d in zip(*p))


def tail(p, w0, hook=None):
    """Đuôi vuốt: dải thon dần theo bezier p (4 điểm), đầu nhọn có thể quặp xoắn nhỏ."""
    n = 50
    left, right = [], []
    for i in range(n + 1):
        t = i / n
        x, y = bezier(p, t)
        x2, y2 = bezier(p, min(t + 0.01, 1))
        x1, y1 = bezier(p, max(t - 0.01, 0))
        L = math.hypot(x2 - x1, y2 - y1) or 1
        nx, ny = -(y2 - y1) / L, (x2 - x1) / L
        w = w0 * (1 - t) ** 1.4 / 2
        left.append((x + nx * w, y + ny * w))
        right.append((x - nx * w, y - ny * w))
    shape = f'<path d="{poly(left + right[::-1])}Z" fill="{FILL}"/>' + line(poly(left)) + line(poly(right))
    if hook:  # xoắn nhỏ ở mút đuôi
        x, y = bezier(p, 1)
        hx, hy, hr, cw = hook
        pts = []
        for i in range(41):
            t = i / 40
            th = math.atan2(y - hy, x - hx) + (1 if cw else -1) * t * 1.6 * math.pi
            rr = hr * (1 - 0.7 * t)
            pts.append((hx + rr * math.cos(th), hy + rr * math.sin(th)))
        shape += line(poly(pts), SW * 0.9)
    return shape


def svg(w, h, parts):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="none">{"".join(parts)}</svg>\n'


CLOUDS = {
    "cloud-1": svg(300, 120, [
        tail(((118, 96), (80, 104), (44, 92), (16, 98)), 14, hook=(14, 92, 6, True)),
        tail(((222, 94), (250, 100), (270, 88), (288, 92)), 10, hook=(289, 86, 5, False)),
        body([
            (120, 84, 18, 200, True, False),
            (146, 62, 22, 230, True, False),
            (178, 48, 26, 300, False, True),
            (212, 62, 21, 330, False, True),
            (232, 84, 15, 340, False, False),
            (162, 88, 22, 140, True, False),
            (200, 90, 22, 30, False, False),
        ]),
    ]),
    "cloud-2": svg(240, 100, [
        tail(((150, 80), (180, 90), (206, 74), (232, 80)), 12, hook=(232, 73, 6, False)),
        tail(((58, 82), (40, 90), (22, 80), (8, 84)), 8, hook=(7, 78, 4, True)),
        body([
            (66, 70, 16, 190, True, False),
            (90, 50, 22, 240, True, True),
            (124, 46, 20, 310, False, True),
            (146, 66, 16, 350, False, False),
            (106, 76, 20, 130, True, False),
        ]),
    ]),
    "cloud-3": svg(170, 72, [
        tail(((64, 58), (44, 66), (24, 54), (6, 60)), 9, hook=(6, 53, 5, True)),
        tail(((112, 58), (132, 66), (150, 54), (166, 58)), 8),
        body([
            (72, 46, 15, 210, True, True),
            (98, 34, 18, 280, False, True),
            (118, 50, 13, 340, False, False),
            (94, 56, 13, 120, True, False),
        ]),
    ]),
}

out_dir = sys.argv[1]
for name, data in CLOUDS.items():
    open(f"{out_dir}/{name}.svg", "w").write(data)
    print(name, len(data))

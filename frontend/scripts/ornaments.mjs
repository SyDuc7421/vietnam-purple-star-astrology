// Sinh nền trang trí của dự án (ATTRIBUTION.md): hero-bg.svg (núi đá vôi trong mây) và
// feature-bg.svg (sóng seigaiha, mây cuộn). Chạy: node scripts/ornaments.mjs
import { writeFileSync } from "node:fs";

const OUT = new URL("../public/assets/", import.meta.url);
const f = (n) => Math.round(n * 10) / 10;

// Giả ngẫu nhiên cố định để mỗi lần chạy ra cùng một file
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

/* ---------- hero: núi đá vôi (kiểu Tràng An, Hạ Long) viền kim nhũ, chân núi chìm trong mây ---------- */

// Đường cong mượt qua các điểm (Catmull-Rom sang Bézier)
function smooth(pts, close = false) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return close ? d + "Z" : d;
}

// Núi đá vôi: chân rộng, vai gồ, đỉnh tròn có một hai mỏm phụ; t ∈ [0,1] chạy từ chân trái qua đỉnh sang chân phải
function karst(cx, base, w, h, lean) {
  const pts = [];
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = t * 2 - 1;                      // u ∈ [-1, 1]
    const prof = Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), 2.6)), 0.55);  // sườn dốc, đỉnh bè
    const bump = i > 0 && i < n ? (rand() - 0.5) * 0.12 : 0;
    pts.push([cx + u * (w / 2) + lean * w * prof, base - h * Math.max(0, prof + bump * prof)]);
  }
  return pts;
}

// Vân kim nhũ: một đường song song viền trong, vài đường dọc sườn như khe đá
function veins(pts, base) {
  const cx = (pts[0][0] + pts.at(-1)[0]) / 2, out = [];
  const inner = pts.slice(1, -1).map(([x, y]) => [cx + (x - cx) * 0.78, base - (base - y) * 0.86]);
  out.push(smooth(inner));
  for (const i of [2, 4, 6]) {
    const [x, y] = pts[i], depth = (base - y) * (0.45 + rand() * 0.25);
    const top = [cx + (x - cx) * 0.6, y + (base - y) * 0.18];
    out.push(smooth([top, [top[0] + (rand() - 0.5) * 14, top[1] + depth * 0.5], [top[0] + (rand() - 0.5) * 24, top[1] + depth]]));
  }
  return out;
}

function hero() {
  const W = 1440, H = 370, base = 372;
  const layers = [
    // màu đỉnh, màu chân, độ đậm viền vàng; dãy núi: cx, rộng, cao, lean
    { color: ["#9dbcc2", "#e4ece9"], gold: 0.5, peaks: [[110, 250, 245, -0.04], [450, 290, 220, 0.05], [800, 260, 275, 0], [1150, 300, 235, -0.03], [1410, 230, 210, 0.04]] },
    { color: ["#55909a", "#d2e1df"], gold: 0.8, peaks: [[20, 210, 190, 0.05], [300, 230, 305, -0.05], [620, 190, 215, 0.06], [980, 240, 325, -0.02], [1290, 250, 285, 0.04]] },
    { color: ["#2c6470", "#c4d8d8"], gold: 1, peaks: [[170, 200, 175, 0.04], [860, 210, 205, -0.05], [1110, 160, 140, 0.05]] },
  ];
  let defs = `<filter id="mist" x="-40%" y="-100%" width="180%" height="300%"><feGaussianBlur stdDeviation="16"/></filter>`;
  let body = "";
  layers.forEach((layer, i) => {
    defs += `<linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${layer.color[0]}"/><stop offset="1" stop-color="${layer.color[1]}"/></linearGradient>`;
    for (const [cx, w, h, lean] of layer.peaks) {
      const pts = karst(cx, base, w, h, lean);
      body += `<path d="${smooth(pts, true)}" fill="url(#m${i})" stroke="#e6c97f" stroke-width="2.2" stroke-opacity="${layer.gold}"/>`;
      for (const v of veins(pts, base)) body += `<path d="${v}" fill="none" stroke="#e6c97f" stroke-width="1.5" stroke-linecap="round" stroke-opacity="${f(layer.gold * 0.75)}"/>`;
    }
    // sương phủ chân lớp núi, cùng tông giấy
    for (let x = -60; x < W + 80; x += 110 + rand() * 80) {
      body += `<ellipse cx="${f(x)}" cy="${f(base - 30 + i * 8 + rand() * 30)}" rx="${f(110 + rand() * 90)}" ry="${f(22 + rand() * 16)}" fill="#fbf7ee" filter="url(#mist)" opacity="${f(0.55 + rand() * 0.3)}"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice"><defs>${defs}</defs>${body}</svg>\n`;
}

/* ---------- feature: sóng seigaiha vàng, nhạt dần lên trên, vài đám mây cuộn ---------- */

function mix(a, b, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

// Mây cuộn (tường vân): ba vòng tròn chồng nhau, đuôi xoắn
function cloud(x, y, s) {
  const c = (dx, dy, r) => `<circle cx="${f(x + dx * s)}" cy="${f(y + dy * s)}" r="${f(r * s)}"/>`;
  const tail = `<path d="M${f(x + 30 * s)} ${f(y + 16 * s)}q${f(30 * s)} ${f(10 * s)} ${f(46 * s)} ${f(-8 * s)}q${f(8 * s)} ${f(-14 * s)} ${f(-6 * s)} ${f(-16 * s)}q${f(-10 * s)} ${f(2 * s)} ${f(-4 * s)} ${f(10 * s)}" fill="none" stroke="#d8cdc0" stroke-width="${f(6 * s)}" stroke-linecap="round"/>`;
  return `<g fill="#d8cdc0">${c(-30, 6, 18)}${c(-8, -10, 22)}${c(18, 0, 20)}${c(0, 12, 18)}${tail}</g>`;
}

function feature() {
  const W = 1440, H = 800, R = 52, ring = 4;
  // một vảy sóng: nền + các vòng đồng tâm màu giấy
  let scale = `<circle r="${R}"/>`;
  for (let k = 1; k < ring + 1; k++) scale += `<circle r="${f((R * k) / (ring + 1))}" fill="none" stroke="#fbf7ee" stroke-width="3"/>`;
  let body = "";
  const top = 230, rows = Math.ceil((H - top) / (R / 2)) + 2;
  for (let j = 0; j < rows; j++) {
    const t = j / (rows - 1);
    const color = mix("#f7f1e3", "#dcb874", Math.min(1, Math.pow(t, 0.8) * 1.15));  // hàng đầu trùng màu giấy
    const y = top + j * (R / 2), off = j % 2 ? R : 0;
    let row = "";
    for (let x = -R + off; x < W + R; x += 2 * R) row += `<use href="#s" x="${x}" y="${y}"/>`;
    body += `<g fill="${color}">${row}</g>`;
  }
  const clouds = [cloud(210, 130, 1.5), cloud(1040, 90, 1.1), cloud(1290, 170, 1.3)].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice"><defs><g id="s">${scale}</g></defs>${body}${clouds}</svg>\n`;
}

/* ---------- con giáp chưa có bản Z-Image (scripts/zodiac/): silhouette quay phải, khung 213×296 (dùng làm mask, màu không quan trọng) ---------- */

const E = (cx, cy, rx, ry, rot = 0) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}/>`;
const Ci = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const P = (d) => `<path d="${d}"/>`;
const St = (d, w) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const leg = (x, y, h, w = 12) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="${w / 2}"/>`;

const ANIMALS = {
  monkey: [
    E(98, 150, 34, 46), Ci(104, 88, 26), Ci(78, 88, 10), Ci(130, 88, 10), E(110, 98, 15, 11),
    St("M124 128 C150 116 162 98 160 80", 10), St("M76 132 C62 150 66 170 78 184", 10),
    leg(84, 186, 26, 14), leg(114, 186, 26, 14),
    St("M66 176 C30 186 20 150 40 130 C54 118 46 100 36 98", 8),
  ],
  chicken: [
    E(104, 136, 44, 36), Ci(146, 92, 18), St("M138 108 C134 116 132 120 128 124", 14),
    Ci(140, 70, 7), Ci(150, 68, 7), Ci(160, 72, 6), P("M162 88 L180 94 L162 100 Z"), E(156, 108, 5, 9),
    St("M68 120 C52 90 54 60 76 46", 9), St("M74 128 C46 110 34 80 44 60", 8), St("M80 132 C50 134 28 112 26 90", 7),
    St("M96 168 L92 200 L84 206 M92 200 L100 206 M116 168 L120 200 L112 206 M120 200 L128 206", 5),
  ],
  dog: [
    `<rect x="40" y="102" width="112" height="44" rx="22"/>`, Ci(160, 90, 21), P("M166 80 L200 92 L196 104 L166 106 Z"),
    P("M146 74 L150 50 L166 72 Z"),
    leg(56, 134, 48, 12), leg(78, 136, 46, 12), leg(124, 136, 46, 12), leg(144, 134, 48, 12),
    St("M44 110 C30 92 34 72 50 66", 9),
  ],
  pig: [
    E(100, 126, 64, 42), `<rect x="156" y="110" width="26" height="26" rx="8"/>`, P("M134 92 L148 66 L156 98 Z"),
    leg(64, 150, 34, 17), leg(90, 156, 30, 17), leg(118, 156, 30, 17), leg(140, 150, 34, 17),
    St("M38 116 C24 110 20 96 30 92 C40 88 40 102 30 104", 5),
  ],
};

// phần khoét (mắt, vằn hổ) để silhouette có nét
const HOLES = {
  monkey: [Ci(100, 92, 3), Ci(118, 92, 3)], chicken: [Ci(150, 88, 3)], dog: [Ci(166, 86, 3.5)], pig: [Ci(150, 108, 4)],
};

function animal(name, parts) {
  const holes = HOLES[name] || [];
  const mask = holes.length
    ? `<mask id="h" maskUnits="userSpaceOnUse" x="0" y="0" width="213" height="296"><rect width="213" height="296" fill="#fff"/><g fill="#000" stroke="#000" transform="translate(4 40)">${holes.join("").replaceAll('stroke="#000"', 'stroke="#000"')}</g></mask>`
    : "";
  return `<svg width="213" height="296" viewBox="0 0 213 296" xmlns="http://www.w3.org/2000/svg">${mask}<g${holes.length ? ' mask="url(#h)"' : ""}><g transform="translate(4 40)" fill="#000">${parts.join("")}</g></g></svg>\n`;
}

writeFileSync(new URL("hero-bg.svg", OUT), hero());
writeFileSync(new URL("feature-bg.svg", OUT), feature());
for (const [name, parts] of Object.entries(ANIMALS)) writeFileSync(new URL(`animals/${name}.svg`, OUT), animal(name, parts));
console.log("ok: hero-bg.svg, feature-bg.svg, animals/*.svg");

/* ===== FIGURES : tout est dessiné en SVG, sans bibliothèque =====
   fig(f) accepte : une figure universelle { xy:1, x, y, items… }, un ancien graphique offre-demande { curves… }, un arbre { tree } */
const _n1 = v => +(+v).toFixed(1);
const _t = s => String(s).replace(/&(?!\w+;|#)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const _tsub = s => _t(s).replace(/_([A-Za-z0-9]+)/g, '<tspan dy="3" font-size="9">$1</tspan>');
const _num = v => String(+(+v).toFixed(4)).replace(".", ",").replace("-", "− ");
const _big = v => Math.abs(v) >= 1000 ? (v < 0 ? "− " : "") + String(Math.abs(+v.toFixed(2))).replace(".", ",").replace(/^(\d+)/, m => m.replace(/\B(?=(\d{3})+$)/g, ".")) : _num(v);
let _fid = 0;

function oldFig(g) { // ancien format des chapitres d’offre et de demande → format universel
  const it = [];
  if (g.fill) it.push(["a", "f1", g.fill]); if (g.fill2) it.push(["a", "f2", g.fill2]);
  for (const [p, l] of g.hl || []) it.push(["h", p, l]);
  for (const c of g.curves) {
    let lo = 0, hi = g.ymax; const q = p => c.a + c.b * p;
    if (c.b) { const p0 = -c.a / c.b, p1 = (g.xmax - c.a) / c.b; lo = Math.max(lo, Math.min(p0, p1)); hi = Math.min(hi, Math.max(p0, p1)); }
    it.push(["l", c.k, c.l, c.b < 0 ? [[q(hi), hi], [q(lo), lo]] : [[q(lo), lo], [q(hi), hi]]]);
  }
  for (const [q, p, l] of g.pts || []) it.push(["p", q, p, l, 1]);
  return { xy:1, t:g.t, x:[0, g.xmax], y:[0, g.ymax], xl:g.xl || "Q", yl:g.yl || "P", grid:g.schema ? null : [g.xs, g.ys], items:it };
}

/* courbes de niveau : carrés marchants ; renvoie des segments en coordonnées du plan */
function levelSegs(F, x0, x1, y0, y1, c, n = 90) {
  const S = [], dx = (x1 - x0) / n, dy = (y1 - y0) / n, V = []; for (let i = 0; i <= n; i++) { V.push([]); for (let j = 0; j <= n; j++) { const v = F(x0 + i * dx, y0 + j * dy) - c; V[i].push(isFinite(v) ? (v === 0 ? 1e-12 : v) : NaN); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = V[i][j], b = V[i + 1][j], d = V[i + 1][j + 1], e = V[i][j + 1]; if ([a, b, d, e].some(isNaN)) continue;
    const X = x0 + i * dx, Y = y0 + j * dy, P = [];
    if (a * b < 0) P.push([X + dx * a / (a - b), Y]); if (b * d < 0) P.push([X + dx, Y + dy * b / (b - d)]);
    if (e * d < 0) P.push([X + dx * e / (e - d), Y + dy]); if (a * e < 0) P.push([X, Y + dy * a / (a - e)]);
    if (P.length === 2) S.push(P); else if (P.length === 4) { const m = F(X + dx / 2, Y + dy / 2) - c; if (m * a > 0) S.push([P[0], P[1]], [P[2], P[3]]); else S.push([P[0], P[3]], [P[1], P[2]]); }
  }
  return S;
}
/* courbe lissée passant par les points (cubiques monotones en x) */
function smooth(p) {
  const n = p.length; if (n < 3) return p; const d = [], m = [], out = []; for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
  if (d.some(v => !isFinite(v)) || p.some((q, i) => i && q[0] <= p[i - 1][0])) { // points non rangés selon x : Catmull-Rom
    const g = i => p[Math.max(0, Math.min(n - 1, i))]; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 16; k++) { const t = k / 16, a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2), h = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t ** 3); out.push([h(0), h(1)]); }
    out.push(p[n - 1]); return out;
  }
  m[0] = d[0]; m[n - 1] = d[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 / (1 / d[i - 1] + 1 / d[i]);
  for (let i = 0; i < n - 1; i++) { const h = p[i + 1][0] - p[i][0]; for (let k = 0; k < 16; k++) { const t = k / 16; out.push([p[i][0] + t * h, (2 * t ** 3 - 3 * t * t + 1) * p[i][1] + (t ** 3 - 2 * t * t + t) * h * m[i] + (-2 * t ** 3 + 3 * t * t) * p[i + 1][1] + (t ** 3 - t * t) * h * m[i + 1]]); } }
  out.push(p[n - 1]); return out;
}

function xyFig(g) {
  const mini = g.mini, sq = (g.items || []).some(i => i[0] === "c") ? (g.x[1] - g.x[0]) / (g.y[1] - g.y[0]) : 0; let W = mini ? 230 : 460, H = mini ? 186 : 312; const id = "k" + (++_fid), fs = mini ? 11 : 12;
  const [x0, x1] = g.x, [y0, y1] = g.y, inY = x0 < 0 && x1 > 0 && !g.noY, inX = y0 < 0 && y1 > 0;
  const ax = inY ? 0 : x0, ay = inX ? 0 : y0; // position des axes
  const lab = [...(g.ty || []).map(t => String(t[1]))].reduce((a, b) => Math.max(a, b.length), 0);
  const L = inY ? 14 : Math.max(mini ? 24 : 34, Math.min(92, lab * 6.9 + 14), g.grid && !g.noTick ? _big(y1).length * 6.4 + 14 : 0), Rm = mini ? 14 : 26, T0 = mini ? 20 : 24, B = inX ? 18 : (g.tx || (g.grid && !g.noTick) ? (mini ? 26 : 38) : 26);
  if (sq) { const w0 = W - L - Rm, h0 = w0 / sq; if (h0 <= 330 && h0 >= 120) H = h0 + T0 + B; else if (h0 > 330 && sq > .45) { H = 330 + T0 + B; W = 330 * sq + L + Rm; } }
  const w = W - L - Rm, h = H - T0 - B, X = v => L + (v - x0) / (x1 - x0) * w, Y = v => T0 + h - (v - y0) / (y1 - y0) * h;
  const boxes = [], dots = []; let soft = false; const out = { bg:"", ar:"", pj:"", cv:"", tk:"", pt:"", tx:"" };
  const wid = (s, f = fs) => { let n = 0; for (const c of String(s)) n += /[ilj.,;:'’|! ()]/.test(c) ? .34 : /[mwMW€∑]/.test(c) ? .9 : /[A-Z]/.test(c) ? .68 : .57; return n * f; };
  const clip = ([a, b]) => { let t0 = 0, t1 = 1; for (const [p, d, lo, hi] of [[a[0], b[0] - a[0], x0, x1], [a[1], b[1] - a[1], y0, y1]]) { if (!d) { if (p < lo - 1e-9 || p > hi + 1e-9) return []; continue; } const u = (lo - p) / d, v = (hi - p) / d; t0 = Math.max(t0, Math.min(u, v)); t1 = Math.min(t1, Math.max(u, v)); } return t0 >= t1 ? [] : [t0, t1].map(t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); };
  const path = p => "M" + p.map(q => _n1(X(q[0])) + " " + _n1(Y(q[1]))).join("L");
  const feed = p => { for (let i = 1; i < p.length; i++) { const a = [X(p[i - 1][0]), Y(p[i - 1][1])], b = [X(p[i][0]), Y(p[i][1])], n = Math.min(60, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (let k = 0; k <= n; k++) { const q = [a[0] + (b[0] - a[0]) * k / (n || 1), a[1] + (b[1] - a[1]) * k / (n || 1)]; if (q[0] > L - 4 && q[0] < L + w + 4 && q[1] > T0 - 4 && q[1] < T0 + h + 4) { if (soft) q[2] = .95; dots.push(q); } } } };
  const cost = (x, y, W2, f) => { const b = [x - 1, y - f * .82, x + W2 + 1, y + f * .26]; let c = 0; if (b[0] < 1 || b[2] > W - 1 || b[1] < 1 || b[3] > H - 1) c += 60; for (const o of boxes) { const u = Math.min(b[2], o[2]) - Math.max(b[0], o[0]), v = Math.min(b[3], o[3]) - Math.max(b[1], o[1]); if (u > 0 && v > 0) c += 22 + Math.min(20, u * v / 12); } for (const d of dots) if (d[0] > b[0] - 1 && d[0] < b[2] + 1 && d[1] > b[1] && d[1] < b[3]) c += d[2] || 1.6; return [c, b]; };
  /* place un texte à la meilleure des positions proposées : [dx, dy, ancrage, pénalité] */
  const put = (s, px, py, cands, cls, f = fs) => { if (s === "" || s == null) return ""; const W2 = wid(s, f); let best; for (const [dx, dy, an, pen = 0] of cands) { const x = px + dx - (an === "end" ? W2 : an === "middle" ? W2 / 2 : 0), y = py + dy, [c, b] = cost(x, y, W2, f); if (!best || c + pen < best.c) best = { c:c + pen, x, y, b }; } boxes.push(best.b); return `<text class="${cls}" x="${_n1(best.x)}" y="${_n1(best.y)}">${_tsub(s)}</text>`; };
  const around = (r = 8) => [[r, -r + 1, "start"], [r, r + 8, "start", .5], [-r, -r + 1, "end", .6], [-r, r + 8, "end", .9], [0, -r - 4, "middle", 1], [0, r + 13, "middle", 1.2], [r + 4, -r * 1.9 - 1, "middle", 1.3], [-r - 4, -r * 1.9 - 1, "middle", 1.6], [r + 4, r * 1.9 + 10, "middle", 1.5], [-r - 4, r * 1.9 + 10, "middle", 1.8], [r + 4, 4, "start", 1.1], [-r - 4, 4, "end", 1.4], [r * 1.8, -r * 2, "start", 2.6], [-r * 1.8, -r * 2, "end", 2.8], [r * 1.8, r * 2.6, "start", 2.8], [-r * 1.8, r * 2.6, "end", 3]];
  /* quadrillage et graduations */
  const ticks = (a, b, s) => { const r = [], e = (b - a) * 1e-6; for (let k = Math.ceil((a - e) / s); k * s <= b + e; k++) r.push(+(k * s).toFixed(8)); return r; };
  if (g.grid) {
    const gx = ticks(x0, x1, g.grid[0]), gy = ticks(y0, y1, g.grid[1]);
    for (const v of gx) if (v !== ax) out.bg += `<path class="gr" d="M${_n1(X(v))} ${T0}V${T0 + h}"/>`;
    for (const v of gy) if (v !== ay) out.bg += `<path class="gr" d="M${L} ${_n1(Y(v))}H${L + w}"/>`;
    if (!g.noTick) {
      const sx = Math.max(1, Math.ceil(gx.length * (wid(_big(x1), 11) + 9) / w)), taken = (g.tx || []).map(t => X(t[0]));
      gx.forEach((v, i) => { if ((inX && v === 0 && inY) || (Math.round(v / g.grid[0]) % sx) || taken.some(t => Math.abs(t - X(v)) < 16) || X(v) > L + w - 6 && !inX && g.xl && g.xl.length > 6) return; out.tk += `<text class="tk" x="${_n1(X(v))}" y="${_n1(Y(ay) + 14)}" text-anchor="middle">${_big(v)}</text>`; boxes.push([X(v) - 9, Y(ay) + 3, X(v) + 9, Y(ay) + 17]); });
      const ty = (g.ty || []).map(t => Y(t[0]));
      gy.forEach(v => { if ((v === 0 && (inY || inX)) || ty.some(t => Math.abs(t - Y(v)) < 11)) return; const W2 = wid(_big(v), 11); out.tk += `<text class="tk" x="${_n1(X(ax) - 6)}" y="${_n1(Y(v) + 4)}" text-anchor="end">${_big(v)}</text>`; boxes.push([X(ax) - 7 - W2, Y(v) - 7, X(ax) - 5, Y(v) + 6]); });
      if (inX && inY) out.tk += `<text class="tk" x="${_n1(X(0) - 5)}" y="${_n1(Y(0) + 13)}" text-anchor="end">0</text>`;
    }
  }
  /* repères nommés sur les axes, écartés quand ils se touchent */
  const spread = (list, pos, gap, lo, hi) => { const a = list.map(t => ({ t, p:pos(t[0]), q:pos(t[0]) })).sort((u, v) => u.p - v.p); for (let r = 0; r < 60; r++) { let mv = false; for (let i = 1; i < a.length; i++) { const need = gap(a[i - 1].t, a[i].t), d = a[i].q - a[i - 1].q; if (d < need - .1) { const m = (need - d) / 2; a[i - 1].q -= m; a[i].q += m; mv = true; } } for (const e of a) e.q = Math.max(lo, Math.min(hi, e.q)); if (!mv) break; } return a; };
  const uniq = l => { const s = new Set(); return l.filter(t => { const k = t[1] + "@" + (+t[0]).toFixed(6); return !s.has(k) && s.add(k); }); };
  for (const e of spread(uniq(g.ty || []), Y, () => fs + 1, T0 + 2, T0 + h)) { const xx = X(ax); out.tk += `<path class="axt" d="M${_n1(xx - 4)} ${_n1(e.q)}L${_n1(xx)} ${_n1(e.p)}"/><text class="tn" x="${_n1(xx - 7)}" y="${_n1(e.q + 4)}" text-anchor="end">${_t(e.t[1])}</text>`; boxes.push([xx - 8 - wid(e.t[1]), e.q - 7, xx - 6, e.q + 6]); }
  { const l = uniq(g.tx || []), tot = l.reduce((a, t) => a + wid(t[1]) + 7, 0), two = tot > w * .98; spread(l, X, (a, b) => two ? (wid(a[1]) + wid(b[1])) / 4 + 4 : (wid(a[1]) + wid(b[1])) / 2 + 6, L - 4, L + w + 8).forEach((e, i) => { const yy = Y(ay), dy = two && i % 2 ? 25 : 14; out.tk += `<path class="axt" d="M${_n1(e.p)} ${_n1(yy)}L${_n1(e.q)} ${_n1(yy + 4)}"/><text class="tn" x="${_n1(e.q)}" y="${_n1(yy + dy)}" text-anchor="middle">${_t(e.t[1])}</text>`; boxes.push([e.q - wid(e.t[1]) / 2, yy + dy - 10, e.q + wid(e.t[1]) / 2, yy + dy + 3]); }); }
  /* axes et leurs noms */
  out.tk += `<path class="ax" d="M${_n1(X(ax))} ${T0 - 8}V${T0 + h}M${L} ${_n1(Y(ay))}H${L + w + 10}"/><path class="axa" d="M${_n1(X(ax) - 3.5)} ${T0 - 5}l3.5 -7l3.5 7zM${L + w + 8} ${_n1(Y(ay) - 3.5)}l7 3.5l-7 3.5z"/>`;
  if (g.yl) { const s = String(g.yl), near = X(ax) + 8; out.tx += `<text class="al" x="${_n1(near)}" y="${T0 - 6}">${_t(s)}</text>`; boxes.push([near - 2, T0 - 18, near + wid(s), T0 - 2]); }
  if (g.xl) { const s = String(g.xl), yy = inX ? Y(ay) - 7 : T0 + h + (g.tx || (g.grid && !g.noTick) ? (mini ? 24 : 30) : 17), xx = W - 4; out.tx += `<text class="al" x="${xx}" y="${_n1(yy)}" text-anchor="end">${_t(s)}</text>`; boxes.push([xx - wid(s) - 2, yy - 11, xx, yy + 4]); }
  soft = true; feed([[x0, ay], [x1, ay]]); feed([[ax, y0], [ax, y1]]); soft = false;
  /* premier passage : aires, projections et tracés */
  const ends = [], marks = [], lv = [], P = (a, b) => [Math.max(L, Math.min(L + w, X(a))), Y(b)];
  for (const it of g.items || []) {
    const [k] = it;
    if (k === "a") out.ar += `<path class="${it[1]}" d="${path(it[2])}Z"/>`;
    else if (k === "B") { out.ar += `<rect class="hb" x="${_n1(X(it[1]))}" y="${_n1(Y(it[3]))}" width="${_n1(X(it[2]) - X(it[1]))}" height="${_n1(Y(ay) - Y(it[3]))}"/>`; feed([[it[1], ay], [it[1], it[3]], [it[2], it[3]], [it[2], ay]]); }
    else if (k === "b") { out.ar += `<path class="hs" d="M${_n1(X(it[1]))} ${_n1(Y(ay))}V${_n1(Y(it[2]))}"/>`; feed([[it[1], ay], [it[1], it[2]]]); }
    else if (k === "l" || k === "s" || k === "f") {
      let p = it[3], runs; if (k === "s") p = smooth(p);
      if (k === "f") { const [, , , F, a, b] = it, n = 140; runs = [[]]; for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = F(x); if (!isFinite(y) || y > y1 + (y1 - y0) || y < y0 - (y1 - y0)) { if (runs[runs.length - 1].length) runs.push([]); } else runs[runs.length - 1].push([x, y]); } runs = runs.filter(r => r.length > 1); } else runs = [p];
      out.cv += `<path class="cv k${it[1]}" d="${runs.map(path).join("")}"/>`; runs.forEach(feed);
      const vis = runs.length === 1 && runs[0].length === 2 ? clip(runs[0]) : runs.flat().filter(q => q[0] >= x0 - 1e-9 && q[0] <= x1 + 1e-9 && q[1] >= y0 - 1e-9 && q[1] <= y1 + 1e-9); if (it[2] && vis.length) ends.push([it[2], it[1], vis]);
    }
    else if (k === "c") { it[3].forEach(c => { const s = levelSegs(it[2], x0, x1, y0, y1, c); if (!s.length) { const e = 1e-9; lv.push([c, it[1], null]); return; } out.cv += `<path class="cv kc k${it[1]}" d="${s.map(path).join("")}"/>`; s.forEach(feed); lv.push([c, it[1], s]); }); }
    else if (k === "v" || k === "h") { const V = k === "v", c = V ? X(it[1]) : Y(it[1]); out.pj += V ? `<path class="pj" d="M${_n1(c)} ${T0}V${T0 + h}"/>` : `<path class="pj" d="M${L} ${_n1(c)}H${L + w}"/>`; marks.push(it); }
    else if (k === "p") { const [, a, b, , pr] = it; if (pr) out.pj += `<path class="pj" d="M${_n1(X(a))} ${_n1(Y(b))}V${_n1(Y(ay))}${pr === 1 ? `M${_n1(X(a))} ${_n1(Y(b))}H${_n1(X(ax))}` : ""}"/>`; out.pt += `<circle class="pt" cx="${_n1(X(a))}" cy="${_n1(Y(b))}" r="${mini ? 3 : 3.8}"/>`; boxes.push([X(a) - 4, Y(b) - 4, X(a) + 4, Y(b) + 4]); marks.push(it); }
    else if (k === "o") it[1].forEach(([a, b]) => { out.pt += `<circle class="po" cx="${_n1(X(a))}" cy="${_n1(Y(b))}" r="4"/>`; boxes.push([X(a) - 4, Y(b) - 4, X(a) + 4, Y(b) + 4]); });
    else if (k === "r") { const [, a, b, c, d] = it, A = [X(a), Y(b)], D = [X(c), Y(d)], t = Math.atan2(D[1] - A[1], D[0] - A[0]), q = s => _n1(D[0] - 9 * Math.cos(t + s)) + " " + _n1(D[1] - 9 * Math.sin(t + s)); out.pt += `<path class="ra" d="M${_n1(A[0])} ${_n1(A[1])}L${_n1(D[0] - 6 * Math.cos(t))} ${_n1(D[1] - 6 * Math.sin(t))}"/><path class="rh" d="M${_n1(D[0])} ${_n1(D[1])}L${q(.42)}L${q(-.42)}Z"/>`; feed([[a, b], [c, d]]); }
    else if (k === "t") marks.push(it);
  }
  /* second passage : textes, du plus contraint au plus libre */
  for (const it of marks) if (it[0] === "t") { const s = it[3], x = X(it[1]), y = Y(it[2]); out.tx += put(s, x, y, [[0, 4, "middle"], [0, -8, "middle", 1], [0, 16, "middle", 1], [14, 4, "middle", 1.5], [-14, 4, "middle", 1.5], [0, -20, "middle", 3], [0, 28, "middle", 3]], "tt"); }
  for (const it of marks) if (it[0] === "p" && it[3]) { const u = it[5]; out.tx += put(it[3], X(it[1]), Y(it[2]), u ? [[u[0], u[1], u[0] < 0 ? "end" : "start", -6], ...around()] : around(), "pl"); }
  for (const it of marks) if ((it[0] === "v" || it[0] === "h") && it[2]) { const V = it[0] === "v", c = V ? X(it[1]) : Y(it[1]); out.tx += V ? put(it[2], c, T0, [[5, 10, "start"], [-5, 10, "end", .4], [5, h * .3, "start", 1], [-5, h * .3, "end", 1.2], [5, h * .6, "start", 1.4], [5, h - 8, "start", 1.6]], "tt") : put(it[2], L + w, c, [[-2, -5, "end"], [-2, 14, "end", .4], [-w * .35, -5, "middle", .8], [-w * .35, 14, "middle", 1], [-w + 6, -5, "start", 1.2], [-w + 6, 14, "start", 1.4]], "tt"); }
  for (const [s, k, vis] of ends) {
    const c = [], at = (i, pen) => { const q = vis[Math.max(0, Math.min(vis.length - 1, i))], [px, py] = P(q[0], q[1]); around(6).forEach(a => c.push([px + a[0], py + a[1], a[2], (a[3] || 0) + pen])); };
    if (vis.length === 2) { const [a, b] = vis; for (const [t, pen] of [[1, 0], [.9, 2.5], [.75, 4], [.55, 5.5], [0, 8], [.15, 8]]) { const [px, py] = P(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); around(6).forEach(q => c.push([px + q[0], py + q[1], q[2], (q[3] || 0) + pen])); } }
    else { at(vis.length - 1, 0); at(Math.round(vis.length * .9), 2.5); at(Math.round(vis.length * .75), 4); at(Math.round(vis.length * .5), 6); at(0, 7); at(Math.round(vis.length * .1), 8); }
    out.tx += put(s, 0, 0, c, "cl t" + k, mini ? 11.5 : 13);
  }
  for (const [c, k, segs] of lv) { if (!segs) continue; const s = _big(c), W2 = wid(s, 11), cand = [], st = Math.max(1, Math.floor(segs.length / 70)); for (let i = 0; i < segs.length; i += st) { const m = segs[i][0], px = X(m[0]), py = Y(m[1]), ed = Math.min(px - L, L + w - px, py - T0, T0 + h - py); cand.push([px - W2 / 2, py + 4, "start", ed < 12 ? 9 : 0]); } out.tx += put(s, 0, 0, cand, "lv t" + k, 11); }
  const names = [...new Set([...ends.map(e => e[0]), ...marks.filter(m => m[0] === "p" && m[3]).map(m => m[3])])];
  const alt = [g.t, g.xl && g.yl ? `axes : ${g.xl} et ${g.yl}` : "", names.length ? "repères : " + names.slice(0, 14).join(", ") : ""].filter(Boolean).join(". ") || "Graphique";
  return `<figure class="graph${mini ? " gm" : ""}">${g.t ? `<figcaption>${fx(g.t)}</figcaption>` : ""}<svg viewBox="0 0 ${_n1(W)} ${_n1(H)}"${W !== 460 && !mini ? ` style="max-width:${Math.round(W)}px"` : ""} role="img" aria-label="${_t(alt).replace(/"/g, "&quot;")}"><defs><clipPath id="${id}"><rect x="${L}" y="${T0 - 2}" width="${_n1(w + 2)}" height="${_n1(h + 4)}"/></clipPath></defs>${out.bg}<g clip-path="url(#${id})">${out.ar}</g>${out.pj}${out.tk}<g clip-path="url(#${id})">${out.cv}</g>${out.pt}${out.tx}</svg></figure>`;
}

/* arbre de décision, de gauche à droite ; la branche retenue par chaque joueur est épaisse */
function treeFig({ tree, t, o }) {
  const wid = s => String(s).length * 6.7, dep = n => 1 + Math.max(...n.opts.map(q => Array.isArray(q[1]) ? 0 : dep(q[1]))), D = dep(tree), leafs = n => n.opts.reduce((a, q) => a + (Array.isArray(q[1]) ? 1 : leafs(q[1])), 0), N = leafs(tree);
  const gains = v => "(" + v.map(x => _big(x)).join(" ; ") + ")", all = []; (function r(n) { n.opts.forEach(q => { if (Array.isArray(q[1])) all.push(gains(q[1])); else r(q[1]); }); })(tree);
  const gw = Math.max(...all.map(wid)), nw = Math.max(wid(tree.w) + 22, 70), step = 158, W = Math.max(400, nw + step * D + gw + 16), rowH = 50, H = N * rowH + 22; let row = 0, s = "", lab = "";
  const yOf = n => { n._y = 0; const ys = n.opts.map(q => { if (Array.isArray(q[1])) return 18 + rowH * (row++ + .5); return yOf(q[1]); }); n._ys = ys; return n._y = (ys[0] + ys[ys.length - 1]) / 2; }; yOf(tree);
  (function draw(n, d, on) {
    const x = nw - 8 + d * step; n.opts.forEach((q, i) => { const y = n._ys[i], leaf = Array.isArray(q[1]), best = i === n.best, x2 = leaf ? nw - 8 + D * step : x + step, main = on && best, mx = x + 34, hw = wid(q[0]) / 2 + 4;
      s += `<path class="jb${best ? " jb1" : ""}${main ? " jb2" : ""}" d="M${x} ${_n1(n._y)}L${x + 26} ${_n1(y)}H${x2}"/>`;
      lab += `<text class="jl${best ? " jl1" : ""}" x="${mx}" y="${_n1(y - 6)}">${_t(q[0])}</text>`;
      if (leaf) lab += `<text class="tg${main ? " tg1" : ""}" x="${x2 + 7}" y="${_n1(y + 4)}">${gains(q[1])}</text>`; else draw(q[1], d + 1, main); });
    const ww = Math.max(wid(n.w) + 14, 30); s += `<g class="tnode"><rect x="${_n1(x - ww + 7)}" y="${_n1(n._y - 13)}" width="${_n1(ww)}" height="26" rx="6"/></g>`; lab += `<text class="tw1" x="${_n1(x - ww / 2 + 7)}" y="${_n1(n._y + 4)}" text-anchor="middle">${_t(n.w)}</text>`;
  })(tree, 0, true);
  let path = [], n = tree; while (n) { const q = n.opts[n.best]; path.push(`${n.w} : ${q[0]}`); n = Array.isArray(q[1]) ? null : q[1]; }
  return `<figure class="graph gtree">${t ? `<figcaption>${t}</figcaption>` : ""}<svg viewBox="0 0 ${Math.ceil(W)} ${H}" role="img" aria-label="${_t("Arbre de décision. Issue : " + path.join(", ") + ", gains " + gains(tree.val)).replace(/"/g, "&quot;")}">${s}${lab}</svg><p class="gnote">Gains : ${_t(o)}. Trait épais : le choix de chaque joueur. En couleur : l’issue du jeu.</p></figure>`;
}
const fig = f => !f ? "" : f.tree ? treeFig(f) : f.xy ? xyFig(f) : xyFig(oldFig(f));
const figsHtml = a => { a = [].concat(a || []).filter(Boolean); return !a.length ? "" : a.length === 1 ? fig(a[0]) : `<div class="gpair">${a.map(fig).join("")}</div>`; };

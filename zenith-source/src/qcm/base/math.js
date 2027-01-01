/* ===== FORMULES : math("x^2/(x+1)") → MathML natif (aucune bibliothèque) =====
   a/b fraction · x^2 x_1 x^(n+1) · sqrt(x) root(3)(x) · mat(1,2;3,4) vmat(1,2;3,4) sys(x+y=1;x-y=2) aug(1,2|3;4,5|6)
   bar(x) hat(x) abs(x) · "texte" · // barre simple · <= >= != => <=> -> +- * */
const FUNS = new Set(["ln", "log", "exp", "min", "max", "lim", "sin", "cos", "tan", "adj", "cof", "dét", "tr", "rang"]);
const MOPS = [["<=>", "⇔"], ["<=", "≤"], [">=", "≥"], ["!=", "≠"], ["=>", "⇒"], ["->", "→"], ["+-", "±"], ["//", "/"], ["...", "…"], ["*", "·"], ["-", "−"]];
const cutTop = (t, ch) => { const r = []; let d = 0, a = 0, q = false; for (let k = 0; k < t.length; k++) { const c = t[k]; if (c === '"') q = !q; else if (q) continue; else if (c === "(") d++; else if (c === ")") d--; else if (!d && c === ch) { r.push(t.slice(a, k)); a = k + 1; } } r.push(t.slice(a)); return r; };
function mrow(s) {
  let i = 0; const X = c => ({ "<":"&lt;", ">":"&gt;", "&":"&amp;" }[c] || c), ws = () => { while (s[i] === " " || s[i] === "\n") i++; };
  const inner = () => { let d = 1, j = i; while (j < s.length && d) { if (s[j] === "(") d++; else if (s[j] === ")") d--; j++; } if (d) throw new Error("parenthèse non fermée : " + s); const r = s.slice(i, j - 1); i = j; return r; };
  const table = (c, cls) => `<mtable class="${cls}">${cutTop(c, ";").map(r => `<mtr>${(cls === "sys" ? [r] : cutTop(r, ",")).map(x => `<mtd>${mrow(x)}</mtd>`).join("")}</mtr>`).join("")}</mtable>`;
  const tall = m => /<mfrac|<mtable|<munder|<mroot/.test(m), fence = (a, m, b, k) => { const o = c => `<mo stretchy="${tall(m)}" fence="true">${c}</mo>`; return `<mrow${k ? ` class="${k}"` : ""}>${o(a)}${m}${b ? o(b) : ""}</mrow>`; };
  const macro = {
    sqrt: () => `<msqrt>${mrow(inner())}</msqrt>`,
    root: () => { const n = mrow(inner()); if (s[i++] !== "(") throw new Error("root : " + s); return `<mroot><mrow>${mrow(inner())}</mrow><mrow>${n}</mrow></mroot>`; },
    mat: () => fence("(", table(inner(), "mat"), ")", "fn"), vmat: () => fence("|", table(inner(), "mat"), "|", "fv"), sys: () => fence("{", table(inner(), "sys"), "", "fs"),
    aug: () => { const rs = cutTop(inner(), ";").map(r => r.split("|")); return fence("(", `<mtable class="mat aug">${rs.map(r => `<mtr>${r.map((b, k) => cutTop(b, ",").map((x, j) => `<mtd${k && !j ? ' class="vb"' : ""}>${mrow(x)}</mtd>`).join("")).join("")}</mtr>`).join("")}</mtable>`, ")", "fn"); },
    bar: () => `<mover><mrow>${mrow(inner())}</mrow><mo stretchy="true">¯</mo></mover>`, hat: () => `<mover><mrow>${mrow(inner())}</mrow><mo stretchy="false">^</mo></mover>`,
    abs: () => fence("|", mrow(inner()), "|")
  };
  function atom() {
    ws(); if (i >= s.length) return null; const c = s[i]; let m;
    if (c === '"') { const j = s.indexOf('"', i + 1); if (j < 0) throw new Error("guillemet : " + s); const t = s.slice(i + 1, j); i = j + 1; return { m:`<mtext>${[...t].map(X).join("").replace(/^ | $/g, "\u00a0")}</mtext>` }; }
    const n = /(?!0)\d{1,3}(?:\.\d{3})+(?![\d,])|\d+(?:[.,]\d+)?/y; n.lastIndex = i;
    if ((m = n.exec(s))) { i = n.lastIndex; return { m:`<mn>${/^(?!0)\d{1,3}(\.\d{3})+$/.test(m[0]) ? m[0] : m[0].replace(".", ",")}</mn>` }; }
    const w = /[A-Za-zéÉ]+/y; w.lastIndex = i;
    if ((m = w.exec(s))) {
      const t = m[0]; if (macro[t] && s[i + t.length] === "(") { i += t.length + 1; return { m:macro[t]() }; }
      if (FUNS.has(t)) { i += t.length; return { m:`<mi>${t}</mi>`, lim:/lim|min|max/.test(t) }; }
      for (const f of FUNS) if (t.startsWith(f)) { i += f.length; return { m:`<mi>${f}</mi>` }; }
      for (let k = 1; k < t.length; k++) { const rest = t.slice(k); if (FUNS.has(rest) || (macro[rest] && s[i + t.length] === "(")) { if (k === 1) break; } }
      i++; return { m:`<mi>${c}</mi>` };
    }
    if (/[α-ωΑ-ΩℝℕℤℚℓΔΣ∂∇∞∅ε]/.test(c)) { i++; return { m:`<mi${/[ℝℕℤℚ∞∅Δ∂]/.test(c) ? ' mathvariant="normal"' : ""}>${c}</mi>`, lim:false }; }
    if (c === "(") { i++; const g = mrow(inner()), k = tall(g); return { m:`<mrow><mo stretchy="${k}" fence="true">(</mo>${g}<mo stretchy="${k}" fence="true">)</mo></mrow>`, g }; }
    if (c === ")") throw new Error("parenthèse en trop : " + s);
    if (/[∑∏]/.test(c)) { i++; return { m:`<mo>${c}</mo>`, lim:true }; }
    if ("[]{}|".includes(c)) { i++; return { m:`<mo stretchy="false">${c}</mo>`, op:1 }; }
    for (const [a, b] of MOPS) if (s.startsWith(a, i)) { i += a.length; return { m:`<mo>${b}</mo>`, op:1 }; }
    i++; return { m:`<mo>${X(c)}</mo>`, op:1 };
  }
  function term() {
    const a = atom(); if (!a) return null; let sub, sup, pr = 0;
    for (;;) {
      if (s[i] === "_" && sub == null) { i++; const b = atom(); sub = b.g || b.m; }
      else if (s[i] === "^" && sup == null) { i++; let b = atom(); if (b.op && /−|\+/.test(b.m)) { const d = atom(); if (d) b = { m:`<mrow>${b.m}${d.m}</mrow>` }; } sup = b.g || b.m; }
      else if (s[i] === "'" && !pr) { while (s[i] === "'") { i++; pr++; } }
      else break;
    }
    if (pr) { a.m = `<mrow>${a.m}<mo lspace="0" rspace="0">${["", "′", "″", "‴"][pr] || "′".repeat(pr)}</mo></mrow>`; delete a.g; delete a.op; }
    if (sub == null && sup == null) return a;
    const R = x => `<mrow>${x}</mrow>`, t = a.lim ? ["munder", "mover", "munderover"] : ["msub", "msup", "msubsup"];
    return { m:sub != null && sup != null ? `<${t[2]}>${a.m}${R(sub)}${R(sup)}</${t[2]}>` : sub != null ? `<${t[0]}>${a.m}${R(sub)}</${t[0]}>` : `<${t[1]}>${a.m}${R(sup)}</${t[1]}>` };
  }
  let out = "", t, sign = true;
  while ((t = term())) {
    for (;;) { let j = i; while (s[j] === " ") j++; if (s[j] !== "/" || s[j + 1] === "/") break; i = j + 1; const d = term(); if (!d) throw new Error("fraction : " + s); t = { m:`<mfrac><mrow>${t.g || t.m}</mrow><mrow>${d.g || d.m}</mrow></mfrac>` }; }
    if (sign && t.op) t.m = t.m.replace(/^<mo>([−+±])<\/mo>$/, '<mo form="prefix">$1</mo>');
    out += t.m; sign = t.op && !/[}!%°]/.test(t.m) && !(t.m.includes(">|<") && out.split(">|<").length % 2);
  }
  return out;
}
const _mc = new Map();
function math(s, block) { const k = (block ? "b" : "i") + s; if (!_mc.has(k)) _mc.set(k, `<math${block ? ' display="block"' : ""}><mrow>${mrow(s)}</mrow></math>`); return _mc.get(k); }
/* « s_X », « log_k(z) », « e^(bx) », « x^1,2 » écrits dans le texte courant : vrais indices et exposants */
const idx = h => h.replace(/(<[^>]*>)|([\p{L}²)])_(\p{L}{1,4}\d?|\d)(?![\p{L}\d_])|([\p{L}\d)])\^(?:\(([^()<>]+)\)|([−-]?\d+(?:,\d+)?|\p{L}(?!\p{L})))/gu, (m, tag, a, b, c, d, e) => tag || (a ? `${a}<sub>${b}</sub>` : `${c}<sup>${d || e}</sup>`));
/* $…$ dans le texte, $$…$$ centré sur sa ligne */
const fx = h => h == null ? "" : idx(String(h).includes("$") ? String(h).replace(/\$\$([^$]+)\$\$/g, (_, m) => math(m, 1)).replace(/\$([^$]+)\$/g, (_, m) => math(m)) : String(h));

/* ===== NOMBRES ET EXPRESSIONS TAPÉS PAR L’ÉTUDIANT ===== */
const normX = s => String(s ?? "").toLowerCase().replace(/[\s\u00a0\u202f€%]/g, "").replace(/[−–]/g, "-").replace(/[×·⋅]/g, "*").replace(/\*\*/g, "^").replace(/[êâîôû]/g, c => "^" + "eaiou"["êâîôû".indexOf(c)]).replace(/[₀-₉]/g, c => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)).replace(/÷/g, "/").replace(/√/g, "sqrt").replace(/\[/g, "(").replace(/\]/g, ")").replace(/,/g, ".").replace(/[⁰¹²³⁴-⁹⁻]+/g, m => "^(" + [...m].map(c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c) < 0 ? "-" : "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join("") + ")");
const FN = { sqrt:Math.sqrt, racine:Math.sqrt, ln:Math.log, exp:Math.exp, abs:Math.abs };
function evalX(src, env = {}, seen) { // NaN si l’expression est illisible
  const s = normX(src); let i = 0; if (!s) return NaN;
  const bad = () => { throw 0; };
  const expr = () => { let v = term(); while (s[i] === "+" || s[i] === "-") v = s[i++] === "+" ? v + term() : v - term(); return v; };
  const term = () => { let v = fac(); for (;;) { if (s[i] === "*") { i++; v *= fac(); } else if (s[i] === "/") { i++; v /= fac(); } else if (i < s.length && /[a-zα-ω0-9.(]/.test(s[i])) v *= pow(); else return v; } };
  const fac = () => s[i] === "-" ? (i++, -fac()) : s[i] === "+" ? (i++, fac()) : pow();
  const pow = () => { const b = prim(); if (s[i] === "^") { i++; return b ** fac(); } return b; };
  const prim = () => {
    let m; if (s[i] === "(") { i++; const v = expr(); if (s[i++] !== ")") bad(); return v; }
    if (s[i] === "|") { i++; const v = expr(); if (s[i++] !== "|") bad(); return Math.abs(v); }
    const R = r => { r.lastIndex = i; const x = r.exec(s); if (x) i = r.lastIndex; return x; };
    if ((m = R(/\d+(?:\.\d+)?|\.\d+/y))) return +m[0];
    if ((m = R(/log_?\(?(\d+(?:\.\d+)?)\)?(?=\()/y))) { if (s[i] !== "(") bad(); return Math.log(prim()) / Math.log(+m[1]); }
    if ((m = R(/log_?e(?=\()/y))) return Math.log(prim());
    if (R(/log/y)) return Math.log10(s[i] === "(" ? prim() : pow());
    for (const f in FN) if (s.startsWith(f, i)) { i += f.length; return FN[f](s[i] === "(" ? prim() : pow()); }
    if ((m = R(/[a-zα-ω]'?_?\d*/y))) { const n = m[0].replace("_", ""); if (n in env) return env[n]; if (n === "e") return Math.E; if (n === "π") return Math.PI; if (n[0] === "e" && /^e\d/.test(n)) { i -= n.length - 1; return Math.E; } if (seen) { seen.add(n); return 1.5; } bad(); }
    return bad();
  };
  try { const v = expr(); return i === s.length ? v : NaN; } catch (e) { return NaN; }
}
const varsOf = s => { const k = new Set(); evalX(s, {}, k); return [...k]; };
const valOf = v => typeof v === "string" ? evalX(v) : v;
const tolOf = v => Number.isInteger(v) ? 1e-6 : Math.min(.011, Math.max(.0006, Math.abs(v) * .02));
function okNum(x, v) { // accepte 7,5  7.5  120.000  1 200  −3  4/7  ln(2)/ln(1,08)
  const n = evalX(x), c = [n], t = String(x ?? "").replace(/[\s\u00a0\u202f€%]/g, "").replace(/[−–]/g, "-");
  if (/^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) c.push(parseFloat(t.replace(/\./g, "").replace(",", ".")));
  return c.some(k => isFinite(k) && Math.abs(k - v) <= tolOf(v));
}
const PTS = [1.3, 2.7, .6, 3.9, 5.2, 8.1, 12.4, .2, 21.3, .85, -1.4, .35, -2.6];
function okExpr(x, v) {
  const V = varsOf(v), rel = /\d[.,]\d|^[.,]\d/.test(String(x) + " " + v) ? .003 : 1e-7; let n = 0;
  for (let k = 0; k < PTS.length; k++) {
    const p = V.map((_, j) => PTS[(k + 3 * j) % PTS.length] + .17 * j), env = Object.fromEntries(V.map((a, j) => [a, p[j]])), b = evalX(v, env); if (!isFinite(b)) continue;
    const a = evalX(x, env); if (!isFinite(a) && p.some(t => t < 0)) continue; // forme équivalente, mais seulement pour x > 0
    if (!isFinite(a) || Math.abs(a - b) > Math.max(1e-9, Math.abs(b) * rel)) return false; n++;
  }
  return n > 1;
}
const isExpr = v => typeof v === "string" && varsOf(v).length > 0;
const okVal = (x, v) => isExpr(v) ? okExpr(x, v) : okNum(x, valOf(v));

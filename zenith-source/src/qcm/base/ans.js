/* ===== RÉPONSES TAPÉES : lecture, affichage en formule, comparaison =====
   Champ = [libellé, valeur attendue, tolérance]. Valeur : nombre | "1/5" | "2x1-x2" | { opt, v } | { set, n } | [[…],[…]] (matrice) */
function astX(src) { // même grammaire que evalX ; null si l’expression est mal écrite
  const s = normX(src); let i = 0; if (!s) return null; const bad = () => { throw 0; }, R = r => { r.lastIndex = i; const x = r.exec(s); if (x) i = r.lastIndex; return x; };
  const expr = () => { let v = term(); while (s[i] === "+" || s[i] === "-") { const o = s[i++]; v = { o, a:v, b:term() }; } return v; };
  const term = () => { let v = fac(); for (;;) { if (s[i] === "*") { i++; v = { o:"*", a:v, b:fac() }; } else if (s[i] === "/") { i++; v = { o:"/", a:v, b:fac() }; } else if (i < s.length && /[a-zα-ω0-9.(]/.test(s[i])) v = { o:"*", a:v, b:pow(), j:1 }; else return v; } };
  const fac = () => s[i] === "-" ? (i++, { o:"~", a:fac() }) : s[i] === "+" ? (i++, fac()) : pow();
  const pow = () => { const b = prim(); if (s[i] === "^") { i++; return { o:"^", a:b, b:fac() }; } return b; };
  const prim = () => {
    let m; if (s[i] === "(") { i++; const v = expr(); if (s[i++] !== ")") bad(); return v; }
    if (s[i] === "|") { i++; const v = expr(); if (s[i++] !== "|") bad(); return { o:"f", f:"abs", a:v }; }
    if ((m = R(/\d+(?:\.\d+)?|\.\d+/y))) return { o:"n", n:m[0] };
    if ((m = R(/log_?\(?(\d+(?:\.\d+)?)\)?(?=\()/y))) return { o:"f", f:"log_(" + m[1].replace(".", ",") + ")", a:prim() };
    if (R(/log_?e(?=\()/y)) return { o:"f", f:"ln", a:prim() };
    if (R(/log/y)) return { o:"f", f:"log", a:s[i] === "(" ? prim() : pow() };
    for (const f in FN) if (s.startsWith(f, i)) { i += f.length; return { o:"f", f:f === "racine" ? "sqrt" : f, a:s[i] === "(" ? prim() : pow() }; }
    if ((m = R(/[a-zα-ω]'?_?\d*/y))) { const n = m[0].replace("_", ""); if (/^e\d/.test(n)) { i -= n.length - 1; return { o:"v", n:"e" }; } return { o:"v", n }; }
    return bad();
  };
  try { const v = expr(); return i === s.length ? v : null; } catch (e) { return null; }
}
function srcX(t, lvl = 0) { // arbre → petite syntaxe de math() ; lvl : 0 somme, 1 produit, 2 base d’une puissance
  const P = (s, need) => need ? `(${s})` : s;
  switch (t.o) {
    case "n": return t.n[0] === "." ? "0" + t.n : t.n;
    case "v": return t.n.replace(/^(.'?)(\d+)$/, "$1_$2");
    case "~": return P("-" + srcX(t.a, 1), lvl > 0);
    case "+": return P(srcX(t.a) + " + " + srcX(t.b, t.b.o === "~" ? 1 : 0), lvl > 0);
    case "-": return P(srcX(t.a) + " - " + srcX(t.b, 1), lvl > 0);
    case "/": return t.a.o === "~" ? srcX({ o:"~", a:{ o:"/", a:t.a.a, b:t.b } }, lvl) : P(`(${srcX(t.a)})/(${srcX(t.b)})`, lvl > 1);
    case "*": { const a = srcX(t.a, 1), b = srcX(t.b, 1), g = /^[\d.]/.test(b) || (/[a-zα-ω]$/i.test(a) && /^[a-z]{2,}/i.test(b)); return P(a + (t.b.o === "/" || t.a.o === "/" || g ? "*" : " ") + b, lvl > 1); }
    case "^": return srcX(t.a, 2) + "^(" + srcX(t.b) + ")";
    case "f": return t.f === "ln" || t.f === "log" || t.f === "exp" || t.f.startsWith("log_") ? `${t.f}(${srcX(t.a)})` : `${t.f}(${srcX(t.a)})`;
  }
}
const showX = s => { const t = astX(s); if (!t) return ""; try { return math(srcX(t)); } catch (e) { return ""; } }; // formule affichée, vide si illisible
const frN = (n, d = 4) => { const s = String(+Math.abs(n).toFixed(d)), [a, b] = s.split("."); return (n < 0 && +s ? "− " : "") + (a.length > 3 ? a.replace(/\B(?=(\d{3})+$)/g, ".") : a) + (b ? "," + b : ""); };

const kind = v => v && v.opt ? "opt" : Array.isArray(v) ? "mat" : v && v.set ? "set" : typeof v === "number" ? "num" : isExpr(v) ? "expr" : "const";
/* nombres possibles pour une saisie : « 1.500 » peut vouloir dire 1500 ou 1,5 */
function numC(x) { const t = String(x ?? "").replace(/[\s\u00a0\u202f€%]/g, "").replace(/[−–]/g, "-"), c = [evalX(x)]; if (/^[+-]?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) c.push(parseFloat(t.replace(/\./g, "").replace(",", "."))); return c.filter(isFinite); }
const okOne = (x, v, tol) => String(x ?? "").trim() !== "" && (isExpr(v) ? okExpr(x, v) : tol != null ? numC(x).some(k => Math.abs(k - valOf(v)) <= tol + 1e-9) : okNum(x, valOf(v)));
const rowsOf = x => x && Array.isArray(x.r) ? x.r.filter(r => r.some(c => String(c ?? "").trim())) : [];
function okField([, v, tol], x) {
  switch (kind(v)) {
    case "opt": return x != null && x !== "" && +x === v.v;
    case "mat": return Array.isArray(x) && v.every((r, i) => r.every((c, j) => okOne(x[i]?.[j], c, tol)));
    case "set": { const u = rowsOf(x); if (x?.none) return !v.set.length; if (!v.set.length || u.length !== v.set.length) return false; const left = [...u]; return v.set.every(s => { const k = left.findIndex(r => s.every((c, j) => okOne(r[j], c, tol))); if (k < 0) return false; left.splice(k, 1); return true; }); }
    default: return okOne(x, v, tol);
  }
}
const hasVal = ([, v], x) => { switch (kind(v)) { case "opt": return x != null && x !== ""; case "mat": return Array.isArray(x) && x.some(r => (r || []).some(c => String(c ?? "").trim())); case "set": return !!x && (!!x.none || rowsOf(x).length > 0); default: return String(x ?? "").trim() !== ""; } };
/* saisies que l’application ne sait pas lire (parenthèse oubliée, mot…) : on prévient au lieu de compter faux */
const cellsOf = ([, v], x) => { switch (kind(v)) { case "opt": return []; case "mat": return (x || []).flat(); case "set": return x?.none ? [] : rowsOf(x).flat(); default: return [x]; } };
const unread = (f, x) => cellsOf(f, x).map(c => String(c ?? "").trim()).filter(c => c && !numC(c).length && !astX(c));
/* réponse attendue, mise en forme */
const showV = v => typeof v === "number" ? frN(v) : isExpr(v) ? showX(v) : (() => { const n = evalX(v), m = showX(v); return /^-?[\d.]+$/.test(v) ? frN(+v) : Math.abs(n - Math.round(n * 1e4) / 1e4) < 1e-12 && String(+n.toFixed(4)).length < 7 ? `${m} = ${frN(n)}` : `${m} ≈ ${frN(n, 3)}`; })();
const cellV = v => typeof v === "number" || /^-?[\d.]+$/.test(v) ? frN(+v) : showX(v); // case d’une matrice : la valeur exacte seule
function showField([, v]) {
  switch (kind(v)) {
    case "opt": return fx(v.opt[v.v]);
    case "mat": return `<table class="mx">${v.map(r => `<tr>${r.map(c => `<td>${cellV(c)}</td>`).join("")}</tr>`).join("")}</table>`;
    case "set": return !v.set.length ? "aucune solution" : v.set.map(s => s.length === 1 ? `${v.n[0]} = ${showV(s[0])}` : `(${v.n.join(" ; ")}) = (${s.map(showV).join(" ; ")})`).join("<br>");
    default: return showV(v);
  }
}

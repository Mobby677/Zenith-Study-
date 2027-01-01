/* ===== OUTILS D’ÉCRITURE DES DONNÉES =====
   src : "P|titre" (Type Prof), "A|session|référence|correction" (annale datée), "S|source|référence|correction" (syllabus, non daté)
   types : qcm | calc (réponses numériques) | open (question ouverte, auto-évaluation) */
const COURSES = [], CHS = []; let _c, _at = -1;
function course(o) { COURSES.push(o); }
function chapter(o) { _c = Object.assign({ themes:{}, Q:[], SYN:[], PATTERNS:[], TRAPS:[], EXAMS:[], FORMULAS:[], COMPARE:[], REFLEXES:[], CARDS:[], prof:{} }, o); CHS.push(_c); _at = -1; }
/* complément d’un chapitre, dans un second fichier : suite("x1") le reprend ; apres("r9") range les questions suivantes juste après x1-r9 ; apres() les range au début */
function suite(id) { _c = CHS.find(c => c.id === id); _at = -1; }
function apres(id) { const i = id ? _c.Q.findIndex(q => q.id === _c.id + "-" + id) : -1; if (id && i < 0) throw new Error("question inconnue : " + _c.id + "-" + id); _at = i + 1; }
const _p = s => /^\s*<(p|ul|ol|table|div|figure|h\d|section)\b/.test(s) ? s : "<p>" + s + "</p>";
function _add(id, src, th, type, q, reflex, o, x) {
  const [k, session, ref, cor] = src.split("|"), y = k === "A" && session.match(/(?:19|20)\d\d/);
  const m = k === "P" ? { src:"P", session:"Type Prof", ref:session || _c.themes[th.split(" ")[0]], cor:"Question inédite, corrigée d’après ton cours" } : { src:k, session, ref, cor };
  _c.Q.splice(_at < 0 ? _c.Q.length : _at++, 0, { id:_c.id + "-" + id, ...m, ...(y ? { year:+y[0] } : {}), themes:th.split(" "), type, q:_p(q), reflex, ...o, ...(x || {}) });
}
function qcm(id, src, th, q, opts, ans, sol, why, reflex, x) { _add(id, src, th, "qcm", q, reflex, { opts, ans, sol:_p(sol), why }, x); }
function calc(id, src, th, minutes, q, parts, reflex, x) { _add(id, src, th, "calc", q, reflex, { minutes, sol:"", parts:parts.map(p => ({ q:p[0], f:p[1], sol:_p(p[2]), figs:p[3] })) }, x); }
function open(id, src, th, minutes, q, check, sol, reflex, x) { _add(id, src, th, "open", q, reflex, { minutes, check, sol:_p(sol) }, x); }
/* synthèse : s("titre", [ ["point", 1 si haut rendement, "détail", [figures]] ]) */
function syn(t, items) { _c.SYN.push({ t, items:items.map(i => ({ h:i[0], hy:i[1], d:_p(i[2]), figs:i[3] })) }); }
/* tableau rapide : tb("a|b|c", "1|2|3", …), première ligne = en-tête ; un tableau dont la première cellule commence par # met la première colonne en en-tête */
function tb(...rows) {
  const side = rows[0][0] === "#"; if (side) rows[0] = rows[0].slice(1);
  return "<div class=\"tw\"><table>" + rows.map((r, i) => "<tr>" + r.split("|").map((c, j) => i === 0 || (side && j === 0) ? `<th>${c}</th>` : `<td>${c}</td>`).join("") + "</tr>").join("") + "</table></div>";
}
/* arbre de décision : jeu("titre", "(A ; B) en millions d’€", J("A", 0, ["choix", [10, 5]], ["autre choix", J("B", 1, …)])).
   Le 2e argument de J est la place du joueur dans les gains. La solution est calculée en remontant l’arbre. */
const J = (w, p, ...opts) => ({ w, p, opts });
function _solve(n) { const v = n.opts.map(o => Array.isArray(o[1]) ? o[1] : _solve(o[1])); n.best = v.reduce((b, x, i) => x[n.p] > v[b][n.p] ? i : b, 0); return n.val = v[n.best]; }
function jeu(t, o, root) { _solve(root); return { tree:root, t, o }; }
/* tableau des gains d’un jeu : pay("X", "Y", ["bas","haut"], ["bas","haut"], [["(15 ; 15)", …], …], [ligne, colonne] de l’équilibre) */
function pay(a, b, ra, cb, cells, eq) {
  return `<div class="tw"><table class="pay"><tr><td></td><td></td><th colspan="${cb.length}">${b}</th></tr><tr><td></td><td></td>${cb.map(c => `<th>${c}</th>`).join("")}</tr>${ra.map((r, i) => `<tr>${i ? "" : `<th rowspan="${ra.length}">${a}</th>`}<th>${r}</th>${cells[i].map((c, j) => `<td${eq && eq[0] === i && eq[1] === j ? ' class="eq"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
}

/* ===== MAGASIN D’ÉTAT =====
   Une seule source de vérité : S, enregistrée dans le navigateur (localStorage).
   Toute modification passe par commit() : enregistrement, puis rafraîchissement de ce qui est affiché.
   Les autres onglets ouverts reçoivent la modification par l’événement « storage ». */
const KEY = "umons-revision-q1", OLD = "umons-micro-ch2";

/* ----- index des données de cours ----- */
const QS = CHS.flatMap(c => c.Q), byId = {}, QCH = {}, CH = {}, CO = {};
CHS.forEach(c => { CH[c.id] = c; c.Q.forEach((q, i) => { byId[q.id] = q; QCH[q.id] = c; q.i = i; }); });
COURSES.forEach(c => { CO[c.id] = c; c.chs = CHS.filter(k => k.course === c.id); });

/* Tout ce qui se révise a une clé : question « a26-12 », carte mémo « m2:3 », point de synthèse « m2/1.4 ».
   itemOf() rend les cartes et les points de synthèse sous la même forme qu’une question. */
const _items = new Map();
function itemOf(k) {
  if (byId[k]) return byId[k];
  if (_items.has(k)) return _items.get(k);
  let m, it = null;
  if ((m = /^([a-z]\d+):(\d+)$/.exec(k)) && CH[m[1]]?.CARDS[m[2]]) {
    const [q, sol] = CH[m[1]].CARDS[m[2]]; it = { id:k, type:"card", kd:"c", src:"C", q:`<p>${q}</p>`, h:q, sol:`<p>${sol}</p>`, themes:[] };
  } else if ((m = /^([a-z]\d+)\/(\d+)\.(\d+)$/.exec(k)) && CH[m[1]]?.SYN[m[2]]?.items[m[3]]) {
    const p = CH[m[1]].SYN[m[2]].items[m[3]]; it = { id:k, type:"card", kd:"s", src:"Y", q:`<p>${p.h}</p>`, h:p.h, sol:p.d, graph:p.figs, sec:CH[m[1]].SYN[m[2]].t, themes:[] };
  }
  if (it) QCH[k] = CH[m[1]];
  _items.set(k, it); return it;
}
const cardKeys = c => c.CARDS.map((_, i) => `${c.id}:${i}`);
const synKeys = c => c.SYN.flatMap((s, a) => s.items.map((_, i) => `${c.id}/${a}.${i}`));

/* ----- portée affichée : "" = les 4 cours, "micro" = un cours, "m2" = un chapitre ----- */
let sc = "", tab = "home";
const chsOf = (s = sc) => CH[s] ? [CH[s]] : CO[s] ? CO[s].chs : CHS;
const courseOf = (s = sc) => CH[s] ? CO[CH[s].course] : CO[s] || null;
const _qs = new Map(), qsOf = (s = sc) => { if (!_qs.has(s)) _qs.set(s, chsOf(s).flatMap(c => c.Q)); return _qs.get(s); };
const scName = (s = sc) => CH[s] ? `${CO[CH[s].course].name}, chapitre ${CH[s].n}` : CO[s] ? CO[s].name : "Les 4 cours";
const chTag = c => `${CO[c.course].short}, ch.\u00a0${c.n}`;
const inSc = (k, s) => !s || QCH[k]?.id === s || QCH[k]?.course === s;

/* ----- dates : des jours locaux « AAAA-MM-JJ », et une seule horloge ----- */
let clock = () => Date.now();
const now = () => clock(), DAY = 864e5, p2 = n => String(n).padStart(2, "0");
const dk = (t = now()) => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };
const dOf = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d, 12); };
const addD = (k, n) => { const d = dOf(k); d.setDate(d.getDate() + n); return dk(+d); };
const diffD = (a, b) => Math.round((dOf(b) - dOf(a)) / DAY);
const isDay = k => typeof k === "string" && /^\d{4}-\d\d-\d\d$/.test(k) && dk(+dOf(k)) === k;
const JN = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
const MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const dNum = d => d.getDate() === 1 ? "1er" : d.getDate();
const dLong = k => { const d = dOf(k); return `${JN[d.getDay()]} ${dNum(d)} ${MN[d.getMonth()]}`; };
const dMid = k => { const d = dOf(k); return `${JC[d.getDay()]} ${dNum(d)}\u00a0${MC[d.getMonth()]}`; };
const dRel = k => { const n = diffD(dk(), k); return n === 0 ? "aujourd’hui" : n === 1 ? "demain" : n === -1 ? "hier" : dMid(k); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const dot = s => /\.(<\/b>)?$/.test(s) ? s : s + "."; // point final, sauf après une abréviation

/* ----- forme de l’état ----- */
const JSETS = { "1-3-7":[1, 3, 7], "1-3-7-14":[1, 3, 7, 14], "1-3-7-14-30":[1, 3, 7, 14, 30] };
const SET0 = { work:50, rest:10, sound:true, chain:false, auto:true, j:"1-3-7-14", gq:10, gc:10, gb:4 };
const blank = () => ({ v:3, res:{}, nb:{}, notes:{}, cards:{}, syn:{}, hist:[], exam:null, past:null, at:null, theme:null, set:{ ...SET0 }, dates:{}, rev:{}, day:{}, log:{}, pomo:null });
let S = blank(), storageOk = true;

/* ----- contrôle de tout ce qui vient du stockage ou d’un fichier importé ----- */
const CAUSES = {
  inatt:{ t:"Inattention", ic:"eyeoff", tip:"Relis l’énoncé lentement et repère ce qui est demandé avant de répondre." },
  calc:{ t:"Erreur de calcul", ic:"calc", tip:"Pose chaque étape, puis vérifie le signe et l’ordre de grandeur." },
  concept:{ t:"Concept mal compris", ic:"bulb", tip:"Relis le point de synthèse avant de refaire la question." },
  methode:{ t:"Méthode oubliée", ic:"route", tip:"Réécris la marche à suivre en trois lignes dans tes notes." }
};
const ORIG = { train:"Entraînement", exam:"Examen blanc", card:"Carte mémo", syn:"Synthèse", man:"Ajout manuel" };
const obj = o => o && typeof o === "object" && !Array.isArray(o) ? o : null;
const int = (v, a, b, d) => { const n = Math.round(+v); return isFinite(n) && v !== null && v !== "" ? Math.min(b, Math.max(a, n)) : d; };
const san = (v, n = 0) => typeof v === "string" ? v.slice(0, 6000) : typeof v === "number" || typeof v === "boolean" ? v : v == null || n > 5 ? null : Array.isArray(v) ? v.slice(0, 80).map(x => san(x, n + 1)) : typeof v === "object" ? Object.fromEntries(Object.entries(v).slice(0, 80).map(([k, x]) => [k, san(x, n + 1)])) : null;
function cleanExam(e) {
  if (!obj(e) || !Array.isArray(e.secs) || !isFinite(e.end)) return null;
  const secs = e.secs.filter(s => obj(s) && Array.isArray(s.ids)).map(s => ({ t:String(s.t || ""), type:s.type, pts:+s.pts || 1, ids:s.ids.filter(i => byId[i] && byId[i].type === s.type) })).filter(s => s.ids.length); if (!secs.length) return null;
  const n = secs.reduce((a, s) => a + s.ids.length, 0);
  return { name:String(e.name || "Examen blanc"), sc:CH[e.sc] || CO[e.sc] ? e.sc : "", secs, ans:obj(san(e.ans)) || {}, self:obj(san(e.self)) || {}, start:+e.start || 0, end:+e.end, neg:!!e.neg, pen:Math.min(1, Math.max(0, +e.pen || 0)), pos:Math.min(Math.max(0, e.pos | 0), n - 1), ts:+e.ts || 0, used:+e.used || 0 };
}
function cleanEntry(x) { // une fiche du Cahier Rouge
  if (!obj(x) || !(x.auto || x.man)) return null;
  const hist = Array.isArray(x.hist) ? x.hist.filter(h => Array.isArray(h) && isFinite(h[0])).map(h => [+h[0], h[1] ? 1 : 0]).slice(-40) : [], known = isDay(x.due) || +x.done > 0;
  return { auto:!!x.auto, man:!!x.man, src:ORIG[x.src] ? x.src : x.auto ? "train" : "man", cause:CAUSES[x.cause] ? x.cause : null, wrong:obj(san(x.wrong)), ts:+x.ts || now(), step:int(x.step, 0, 9, 0), due:+x.done > 0 ? null : isDay(x.due) ? x.due : dk(), done:+x.done > 0 ? +x.done : null, hist, ...(known ? {} : { old:1 }) };
}
function clean(o) { // ne garde que ce qui a la bonne forme
  const r = blank(); if (!obj(o)) return r;
  const each = (src, ok, f) => { if (obj(src)) for (const k of Object.keys(src)) if (ok(k)) f(k, src[k]); }, isQ = k => !!byId[k], isIt = k => !!itemOf(k), isC = k => !!CO[k], okko = v => ["ok", "ko"].includes(v);
  each(o.res, isQ, (k, x) => { if (x && okko(x.last)) r.res[k] = { last:x.last, n:Math.max(1, +x.n || 1), good:Math.max(0, +x.good || 0), ...(+x.t ? { t:+x.t } : {}) }; });
  each(o.nb, isIt, (k, x) => { const e = cleanEntry(x); if (e) r.nb[k] = e; });
  /* fiches venues de l’ancienne version : dix par jour à partir d’aujourd’hui, les plus récentes d’abord */
  Object.keys(r.nb).filter(k => r.nb[k].old).sort((a, b) => r.nb[b].ts - r.nb[a].ts).forEach((k, i) => { const e = r.nb[k]; delete e.old; e.due = addD(dk(), Math.floor(i / 10)); if (e.auto) e.hist = [[e.ts, 0]]; if (r.res[k]?.last === "ok") e.hist.push([now(), 1]); });
  each(o.notes, isIt, (k, x) => { if (typeof x === "string" && x) r.notes[k] = x.slice(0, 6000); });
  if (obj(o.cards)) for (const k of Object.keys(o.cards)) if (okko(o.cards[k])) { const n = k.includes(":") ? k : "m2:" + k; if (itemOf(n)?.kd === "c") r.cards[n] = o.cards[k]; }
  each(o.syn, k => itemOf(k)?.kd === "s", (k, x) => { if (okko(x)) r.syn[k] = x; });
  if (Array.isArray(o.hist)) r.hist = o.hist.filter(h => h && isFinite(h.note) && isFinite(h.ts)).map(h => ({ note:+h.note, ts:+h.ts, sc:CH[h.sc] || CO[h.sc] ? h.sc : h.sc === "" ? "" : "m2" })).slice(-60);
  if (["light", "dark"].includes(o.theme)) r.theme = o.theme;
  if (obj(o.at) && byId[o.at.id]) r.at = { sc:CH[o.at.sc] || CO[o.at.sc] ? o.at.sc : "", id:o.at.id, by:Object.fromEntries(Object.entries(obj(o.at.by) || {}).filter(([k, i]) => (k === "" || CH[k] || CO[k]) && byId[i])) };
  if (obj(o.set)) { const s = o.set; r.set = { work:int(s.work, 5, 120, 50), rest:int(s.rest, 1, 60, 10), sound:s.sound !== false, chain:!!s.chain, auto:s.auto !== false, j:JSETS[s.j] ? s.j : SET0.j, gq:int(s.gq, 1, 60, 10), gc:int(s.gc, 1, 60, 10), gb:int(s.gb, 1, 12, 4) }; }
  each(o.dates, isC, (k, x) => { if (isDay(x)) r.dates[k] = x; });
  each(o.rev, k => !!CH[k], (k, x) => { if (obj(x) && isDay(x.d0)) r.rev[k] = { d0:x.d0, step:int(x.step, 0, 9, 0), due:+x.done > 0 ? null : isDay(x.due) ? x.due : dk(), done:+x.done > 0 ? +x.done : null, hist:Array.isArray(x.hist) ? x.hist.map(Number).filter(isFinite).slice(-20) : [] }; });
  each(o.day, isDay, (k, x) => { if (obj(x) && Array.isArray(x.m)) r.day[k] = { m:[...new Set(x.m.filter(isC))].slice(0, 2), ch:Object.fromEntries(Object.entries(obj(x.ch) || {}).filter(([c, h]) => CO[c] && CH[h]?.course === c)), x:Object.fromEntries(Object.entries(obj(x.x) || {}).filter(([t, v]) => v && /^[a-z]+:syn$/.test(t)).map(([t]) => [t, 1])), own:!!x.own }; });
  const nums = (x, ok = isC) => Object.fromEntries(Object.entries(obj(x) || {}).filter(([k, v]) => ok(k) && +v > 0).map(([k, v]) => [k, +v]));
  each(o.log, isDay, (k, x) => { if (obj(x)) r.log[k] = { q:nums(x.q), ok:nums(x.ok), c:nums(x.c), s:nums(x.s), min:nums(x.min, () => true), rk:Array.isArray(x.rk) ? [...new Set(x.rk.filter(i => itemOf(i)))] : [], b:int(x.b, 0, 99, 0) }; });
  if (obj(o.pomo) && ["work", "rest"].includes(o.pomo.ph)) { const p = o.pomo; r.pomo = { ph:p.ph, run:!!p.run && isFinite(p.end), end:+p.end || 0, left:Math.max(0, +p.left || 0), len:Math.max(1, +p.len || 1), from:isFinite(p.from) ? Math.max(0, +p.from) : Math.max(1, +p.len || 1), c:CO[p.c] ? p.c : "", ext:p.ext ? 1 : 0 }; }
  r.exam = cleanExam(o.exam); r.past = cleanExam(o.past);
  clampSteps(r); return r;
}
/* si les intervalles choisis sont moins nombreux, une fiche ne peut pas attendre une échéance qui n’existe plus */
function clampSteps(o) { const n = JSETS[o.set.j].length; [...Object.values(o.nb), ...Object.values(o.rev)].forEach(e => { e.step = e.done ? n : Math.min(e.step, n - 1); }); }

/* ----- lecture et écriture ----- */
let migrated = "";
function load() {
  try {
    const cur = localStorage.getItem(KEY);
    if (cur) {
      const o = JSON.parse(cur); S = clean(o);
      if ((+o.v || 2) < 3) { migrated = "v2"; try { localStorage.setItem(KEY + "-avant-refonte", cur); } catch (e) { /* place insuffisante : la nouvelle sauvegarde suffit */ } }
      return;
    }
    const old = localStorage.getItem(OLD);
    if (old) { S = clean({ ...JSON.parse(old), exam:null }); if (Object.keys(S.res).length + Object.keys(S.nb).length) migrated = "m2"; }
  } catch (e) { S = blank(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; }
  catch (e) { if (storageOk) toast("Ce navigateur bloque la sauvegarde automatique. Exporte ta progression en JSON avant de fermer.", { ic:"warn", ms:9000 }); storageOk = false; }
}
const subs = new Set();
function commit(why) { save(); subs.forEach(f => f(why)); }
addEventListener("storage", ev => {
  if (ev.key !== KEY) return;
  try { S = ev.newValue ? clean(JSON.parse(ev.newValue)) : blank(); } catch (e) { return; }
  subs.forEach(f => f("sync"));
});
/* deux onglets ouverts : si l’autre a déjà fait le travail, on reprend son état au lieu de le refaire */
function moved(f) {
  try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && f(o)) { S = clean(o); subs.forEach(g => g("sync")); return true; } } catch (e) { /* stockage indisponible : cet onglet est seul */ }
  return false;
}
load();

/* ----- petits outils ----- */
const $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const tx = h => fx(h).replace(/ ([:;!?»%€])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); // texte des données : formules et espaces insécables
const fr = (n, d = 2) => frN(n, d);
const pl = (n, s, p) => `${fr(n)}\u00a0${n > 1 ? p || s + "s" : s}`;
const LET = "abcde";
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").replace(/\u00a0/g, " ").replace(/œ/g, "oe");
const plain = h => String(h).replace(/\$/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const clone = o => o == null ? o : JSON.parse(JSON.stringify(o));
const stats = L => { let g = 0, b = 0; for (const q of L) { const r = S.res[q.id]; if (r) r.last === "ok" ? g++ : b++; } return { g, b, n:L.length, d:g + b }; };

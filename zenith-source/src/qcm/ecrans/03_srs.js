/* ===== CAHIER ROUGE ET MÉTHODE DES J =====
   Une erreur → une fiche. La fiche revient à J+1, J+3, J+7, J+14 (réglable).
   Réussie le jour prévu ou après : elle passe à l’échéance suivante. Ratée : elle repart à J+1.
   Réussie avant l’heure : son statut passe au vert, mais l’échéance reste, car c’est l’espacement qui fixe la mémoire. */
const STAT = { ko:{ t:"À retravailler", c:"rd" }, go:{ t:"En cours", c:"go" }, ok:{ t:"Maîtrisé", c:"gn" } };
const steps = () => JSETS[S.set.j];
const stOf = e => e.done ? "ok" : e.hist.length && e.hist[e.hist.length - 1][1] ? "go" : "ko";
const isDue = (e, d = dk()) => !e.done && e.due <= d;
const nbKeys = (s = sc) => Object.keys(S.nb).filter(k => itemOf(k) && inSc(k, s));
const byDue = (a, b) => { const x = S.nb[a], y = S.nb[b], u = x.due || "9", v = y.due || "9"; return u < v ? -1 : u > v ? 1 : x.ts - y.ts; };
const live = c => !S.dates[c] || S.dates[c] >= dk(); // une matière dont l’examen est passé ne réclame plus rien
const inTime = (e, c) => !S.dates[c] || !e.due || e.due <= S.dates[c]; // échéance encore utile avant l’examen
const dueKeys = (s = "", d = dk()) => nbKeys(s).filter(k => isDue(S.nb[k], d) && live(QCH[k].course)).sort(byDue);
const nextDue = (s = "") => { const l = nbKeys(s).filter(k => !S.nb[k].done && S.nb[k].due > dk() && live(QCH[k].course) && inTime(S.nb[k], QCH[k].course)).map(k => S.nb[k].due).sort(); return l.length ? { d:l[0], n:l.filter(x => x === l[0]).length } : null; };
const stepName = i => `J+${steps()[Math.min(i, steps().length - 1)]}`;

/* prochaine échéance dans « gap » jours, ramenée à la veille de l’examen si elle tombait après */
function planDue(course, gap) {
  const t = dk(), d = addD(t, gap), ex = S.dates[course];
  if (!ex || d < ex) return d;
  const eve = addD(ex, -1); return eve > t ? eve : d;
}
function addErr(k, src, wrong) {
  const it = itemOf(k), c = QCH[k].course, old = S.nb[k], prev = clone(old) || null, t = now(); if (!it) return null;
  const e = old || { auto:false, man:false, cause:null, ts:t, hist:[] };
  Object.assign(e, { auto:true, src, wrong:wrong || null, ts:t, step:0, due:planDue(c, steps()[0]), done:null });
  e.hist = [...e.hist, [t, 0]].slice(-40); S.nb[k] = e;
  return { ok:false, prev, was:prev ? stOf(prev) : null };
}
function okEntry(k) {
  const e = S.nb[k], J = steps(), t = now(); if (!e) return null;
  const prev = clone(e), was = stOf(e), last = e.hist[e.hist.length - 1];
  if (!(last && last[1] && dk(last[0]) === dk())) e.hist = [...e.hist, [t, 1]].slice(-40);
  if (e.done) return { ok:true, prev, was, already:true };
  if (!isDue(e)) return { ok:true, prev, was, early:true };
  e.step++;
  if (e.step >= J.length) { e.done = t; e.due = null; e.step = J.length; return { ok:true, prev, was, mastered:true }; }
  e.due = planDue(QCH[k].course, J[e.step] - J[e.step - 1]);
  return { ok:true, prev, was, step:e.step };
}
function pinEntry(k) {
  S.nb[k] = { auto:false, man:true, src:"man", cause:null, wrong:null, ts:now(), step:0, due:planDue(QCH[k].course, steps()[0]), done:null, hist:[] };
}
const restore = (k, prev) => { if (prev) S.nb[k] = prev; else delete S.nb[k]; commit("nb"); };
function setCause(k, c) { const e = S.nb[k]; if (!e) return; e.cause = e.cause === c ? null : c; commit("nb"); }
function togglePin(k) {
  itemOf(k); const e = S.nb[k], prev = clone(e) || null, undo = { act:["Annuler", () => { restore(k, prev); refreshView(); }] };
  if (e?.man && !e.auto) { delete S.nb[k]; toast("Retirée du Cahier Rouge.", undo); }
  else if (e?.man) { e.man = false; toast("Épingle retirée. La fiche reste au Cahier Rouge à cause de ton erreur."); }
  else if (e) { e.man = true; toast("Épinglée. Elle était déjà au Cahier Rouge."); }
  else { pinEntry(k); toast(`Ajoutée au Cahier Rouge. ${nextMsg(S.nb[k], QCH[k].course, "Première révision")}`, { ic:"book", ...undo }); }
  commit("nb");
}
/* où en est une fiche, en une phrase courte */
function dueText(e, c) {
  if (e.done) return `maîtrisée le ${dMid(dk(e.done))}`; if (c && !live(c)) return "examen passé"; if (c && !inTime(e, c)) return "plus de révision avant l’examen";
  const n = diffD(dk(), e.due); return n < 0 ? `à revoir, en retard de ${pl(-n, "jour")}` : n === 0 ? "à revoir aujourd’hui" : `revient ${dRel(e.due)}`;
}
/* annonce de la prochaine révision, et état général quand plus rien n’est prévu */
const nextMsg = (e, c, lab = "Prochaine révision") => inTime(e, c) ? dot(`${lab} ${dRel(e.due)}`) : "Plus de révision avant l’examen.";
const restMsg = L => L.every(k => S.nb[k].done) ? "Toutes tes fiches sont maîtrisées." : "Plus aucune révision n’est prévue avant l’examen.";
/* dates suivantes si chaque révision est réussie : pour l’affichage du calendrier */
function forecast(e, course) {
  if (e.done) return []; const J = steps(), r = []; let d = e.due < dk() ? dk() : e.due;
  for (let i = e.step + 1; i < J.length; i++) { let n = addD(d, J[i] - J[i - 1]); const ex = S.dates[course]; if (ex && n >= ex) { const eve = addD(ex, -1); if (eve <= d) break; n = eve; } r.push(n); d = n; }
  return r;
}

/* ===== RÉSULTATS : toute réponse, d’où qu’elle vienne, passe ici ===== */
let lastErr = null; // dernière erreur envoyée, pour pouvoir l’annuler
function record(k, ok, src = "train", wrong = null) {
  const q = itemOf(k), c = QCH[k].course, was = S.nb[k], due = !!was && isDue(was); let fx = null;
  if (q.type === "card") (q.kd === "c" ? S.cards : S.syn)[k] = ok ? "ok" : "ko";
  else { const r = S.res[k] || { n:0, good:0 }; r.n++; if (ok) r.good++; r.last = ok ? "ok" : "ko"; r.t = now(); S.res[k] = r; }
  const L = logOf(), kd = q.kd || "q"; L[kd][c] = (L[kd][c] || 0) + 1; if (ok && kd === "q") L.ok[c] = (L.ok[c] || 0) + 1;
  if (ok) { if (was) fx = okEntry(k); } else if (S.set.auto || was) { fx = addErr(k, src, wrong); lastErr = { k, prev:fx.prev }; }
  if (due && !L.rk.includes(k)) L.rk.push(k);
  commit("record"); return fx;
}

/* ===== JOURNAL : ce qui a été fait chaque jour ===== */
function logOf(d = dk()) {
  return S.log[d] ||= { q:{}, ok:{}, c:{}, s:{}, min:{}, rk:[], b:0 };
}
const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
const NOLOG = { q:{}, ok:{}, c:{}, s:{}, min:{}, rk:[], b:0 };
const peek = (d = dk()) => S.log[d] || NOLOG;
const hm = m => { m = Math.round(m); return m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? "\u00a0" + p2(m % 60) : ""}`; };

/* ===== CHAPITRES : même méthode des J, à partir du jour où le chapitre est étudié (J0) ===== */
function revStart(ch) { S.rev[ch] = { d0:dk(), step:0, due:planDue(CH[ch].course, steps()[0]), done:null, hist:[] }; commit("rev"); }
function revDone(ch) {
  const r = S.rev[ch], J = steps(); if (!r || r.done) return null; const prev = clone(r); r.hist.push(now()); r.step++;
  if (r.step >= J.length) { r.done = now(); r.due = null; } else r.due = planDue(CH[ch].course, J[r.step] - J[r.step - 1]);
  commit("rev"); return prev;
}
const revDue = (d = dk(), s = "") => Object.keys(S.rev).filter(h => S.rev[h].due && S.rev[h].due <= d && live(CH[h].course) && (!s || h === s || CH[h].course === s)).sort((a, b) => S.rev[a].due < S.rev[b].due ? -1 : 1);

/* où en est un chapitre suivi, en quelques mots */
const revOver = h => { const r = S.rev[h], c = CH[h].course; return r.done ? "révisions terminées" : !live(c) ? "examen passé" : !inTime(r, c) ? "plus de révision avant l’examen" : ""; };
const revText = h => { const r = S.rev[h]; return revOver(h) || `${stepName(r.step)} ${dRel(r.due < dk() ? dk() : r.due)}`; };

/* ===== PROGRAMME DU JOUR : deux matières, un chapitre chacune ===== */
const PAIRS = [["micro", "droit"], ["math", "stat"], ["micro", "math"], ["stat", "droit"], ["micro", "stat"], ["math", "droit"]];
function autoPair(k) { // alternance régulière ; un examen dans les 3 jours passe devant, un examen passé sort du programme
  const left = COURSES.map(c => c.id).filter(c => !S.dates[c] || S.dates[c] > k); if (left.length < 3) return left;
  const near = left.filter(c => S.dates[c] && diffD(k, S.dates[c]) <= 3).sort((a, b) => S.dates[a] < S.dates[b] ? -1 : 1);
  const i = Math.round(dOf(k) / DAY) % PAIRS.length, turn = [0, 1, 2, 3, 4, 5].flatMap(j => PAIRS[(i + j) % PAIRS.length]).filter(c => left.includes(c));
  return [...new Set([...near, ...turn])].slice(0, 2);
}
function suggestCh(c) { // révision due, sinon premier chapitre pas encore terminé
  const due = revDue(dk(), c)[0]; if (due) return due;
  const L = CO[c].chs.filter(k => !CO[c].later?.[k.id]), part = k => { const s = stats(k.Q); return s.g / s.n; };
  return (L.find(k => part(k) < .999) || [...L].sort((a, b) => part(a) - part(b))[0] || CO[c].chs[0]).id;
}
function dayOf(k = dk()) { return S.day[k] || { m:autoPair(k), ch:{}, x:{}, own:false }; }
function today() { // le programme du jour est figé à la première ouverture, puis modifiable
  const k = dk(), d = S.day[k] ||= { m:autoPair(k), ch:{}, x:{}, own:false }; let ch = false;
  if (!d.own && d.m.length < 2) { const a = autoPair(k); if (a.length > d.m.length) { d.m = a; ch = true; } }
  d.m.forEach(c => { if (CH[d.ch[c]]?.course !== c) { d.ch[c] = suggestCh(c); ch = true; } });
  if (ch) save(); return d;
}
/* étapes de la journée ; n sur of, et où aller pour avancer */
function dayTasks() {
  const d = today(), L = peek(), T = [], due = dueKeys().length, did = L.rk.length;
  if (due || did) T.push({ k:"nb", t:"Cahier Rouge", ic:"book", n:did, of:did + due, left:due });
  revDue().forEach(h => T.push({ k:"rev:" + h, t:`${CO[CH[h].course].short} ch.\u00a0${CH[h].n}, révision ${stepName(S.rev[h].step)}`, ic:"again", n:0, of:1, h }));
  d.m.forEach(c => courseSteps(c, d).forEach(s => T.push(s)));
  T.push({ k:"blocs", t:`Blocs de ${S.set.work}\u00a0min`, ic:"timer", n:L.b, of:S.set.gb });
  return T;
}
function courseSteps(c, d = today()) {
  const L = peek(), h = d.ch[c], K = CH[h], nS = Math.min(8, synKeys(K).length), nC = Math.min(S.set.gc, K.CARDS.length), nQ = S.set.gq, man = !!d.x[c + ":syn"];
  return [
    { k:c + ":syn", c, h, kind:"syn", t:"Réciter la synthèse", ic:"doc", n:man ? nS : Math.min(nS, L.s[c] || 0), of:nS, man },
    { k:c + ":c", c, h, kind:"c", t:`${nC} cartes mémo`, ic:"cards", n:Math.min(nC, L.c[c] || 0), of:nC },
    { k:c + ":q", c, h, kind:"q", t:pl(nQ, "question"), ic:"quiz", n:Math.min(nQ, L.q[c] || 0), of:nQ }
  ].filter(s => s.of);
}
const dayPct = (T = dayTasks()) => T.length ? T.reduce((a, t) => a + Math.min(1, t.n / t.of), 0) / T.length * 100 : 0;

/* ===== CALENDRIER : ce qui tombe chaque jour ===== */
function calMap() {
  const M = {}, t = dk(), at = d => M[d] ||= { nb:[], fc:[], rev:[], ex:[] };
  nbKeys("").forEach(k => { const e = S.nb[k], c = QCH[k].course; if (e.done || !live(c) || !inTime(e, c)) return; at(e.due < t ? t : e.due).nb.push(k); forecast(e, QCH[k].course).forEach(d => at(d).fc.push(k)); });
  Object.entries(S.rev).forEach(([h, r]) => { if (r.due && live(CH[h].course) && inTime(r, CH[h].course)) at(r.due < t ? t : r.due).rev.push(h); });
  Object.entries(S.dates).forEach(([c, d]) => at(d).ex.push(c));
  return M;
}

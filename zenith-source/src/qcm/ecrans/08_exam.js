/* ===== EXAMEN BLANC : réglages, passage chronométré, correction ===== */
const E = { mode:"real", n:{ qcm:10, calc:1, open:0 }, pool:"all", chs:[], neg:false, pen:.25, min:60, tm:false, sc:null, view:"setup" };
const exIds = e => e.secs.flatMap(s => s.ids);
const POOLS = { all:["Toutes les sources", () => true], AS:["Annales et syllabus", q => q.src !== "P"], P:["Type Prof", q => q.src === "P"], nb:["Mon Cahier Rouge", q => !!S.nb[q.id]] };
const poolOf = () => CHS.filter(c => E.chs.includes(c.id)).flatMap(c => c.Q).filter(POOLS[E.pool][1]);
const secsOf = () => E.mode === "real" ? courseOf().exam.secs : TYPES.map(([k, t]) => ({ t, type:k, n:E.n[k], pts:E.n[k] * (k === "qcm" ? 1 : 4) })).filter(s => s.n);
const candOf = (s, P) => { let l = P.filter(q => q.type === s.type); if (s.from) { const m = l.filter(q => s.from.includes(QCH[q.id].id)); if (m.length) l = m; } if (s.long) { const m = l.filter(q => q.minutes >= s.long); if (m.length >= s.n) l = m; } return l; };
function spreadPick(l, n) { // tirage au hasard, réparti entre les chapitres
  const g = {}; shuffle(l).forEach(q => (g[QCH[q.id].id] ||= []).push(q)); const ks = shuffle(Object.keys(g)), r = [];
  while (r.length < n && ks.some(k => g[k].length)) for (const k of ks) if (r.length < n && g[k].length) r.push(g[k].pop());
  return r;
}
function planExam() {
  const P = poolOf(), used = new Set();
  return secsOf().map(s => { const r = spreadPick(candOf(s, P.filter(q => !used.has(q.id))), s.n); r.forEach(q => used.add(q.id)); const ids = (s.type === "qcm" ? shuffle(r) : r).map(q => q.id); return { t:s.t, type:s.type, pts:s.pts, ids }; }).filter(s => s.ids.length);
}
function estMin() { // durée conseillée : temps écrit sur les exercices, 2 min par QCM (3 en maths et en stats)
  const c = courseOf(), P = poolOf(); if (E.mode === "real" && c.exam.min && !CH[sc]) return c.exam.min;
  return Math.max(3, Math.round(secsOf().reduce((a, s) => { const l = candOf(s, P), k = Math.min(s.n, l.length); return a + (s.type === "qcm" ? k * (c && /math|stat/.test(c.id) ? 3 : 2) : k * (l.reduce((x, q) => x + q.minutes, 0) / (l.length || 1))); }, 0) / 5) * 5) || 5;
}
function initSetup() {
  const c = courseOf(); E.sc = sc; E.view = "setup"; E.mode = c ? "real" : "free"; E.pool = "all"; E.tm = false; E.n = { qcm:10, calc:1, open:0 };
  E.chs = CH[sc] ? [sc] : c?.exam.chs ? [...c.exam.chs] : chsOf().filter(k => !CO[k.course].later?.[k.id]).map(k => k.id);
  E.neg = !!c?.exam.neg; E.pen = c?.exam.pen ?? .25; E.min = estMin();
}
DRAW.exam = o => {
  if (S.exam) return drawExam(); if (E.sc !== sc || !(o && o.stay)) initSetup();
  E.view === "result" && S.past ? drawResult() : drawSetup();
};
const noteTag = n => `<b class="note20">${fr(n, 1)}<small>/20</small></b>`;
function drawSetup() {
  const c = courseOf(), multi = !CH[sc], F = secsOf(), P = poolOf(), got = F.map(s => Math.min(s.n, candOf(s, P).length)), tot = got.reduce((a, b) => a + b, 0); if (!E.tm) E.min = estMin(); E.view = "setup";
  const H = S.hist.filter(h => h.sc === sc).slice(-8), miss = F.some((s, i) => got[i] < s.n);
  $("#pane").innerHTML = `<header class="ph"><div class="ph-t"><div><h1>${emo()}<span>Examen blanc</span></h1><p>Chronomètre, correction complète et note sur 20. Tes erreurs partent dans le Cahier Rouge.</p></div>${S.past ? `<div class="ph-a"><button type="button" class="btn" data-a="past">${ic("clock")}Revoir mon dernier examen</button></div>` : ""}</div></header>
  <div class="exset"><nav class="picks" aria-label="Matière de l’examen">${COURSES.map(k => { const n = S.hist.filter(h => h.sc === k.id || CH[h.sc]?.course === k.id), b = n.length ? Math.max(...n.map(h => h.note)) : null; return `<a href="#/${k.id}/examen" class="pick"${c?.id === k.id ? ' aria-current="page"' : ""}>${ic(k.id)}<span><b>${k.name}</b><small>${n.length ? `${pl(n.length, "essai")}, meilleure note ${fr(b, 1)}` : "Pas encore d’essai"}</small></span></a>`; }).join("")}<a href="#/examen" class="pick"${sc ? "" : ' aria-current="page"'}>${ic("lib")}<span><b>Les 4 cours mélangés</b><small>Test de mémoire</small></span></a></nav>
  <form class="card setup" id="setup" novalidate>
    ${CH[sc] ? `<p class="row"><span class="tag">Chapitre ${CH[sc].n}</span><b>${tx(CH[sc].t)}</b><a class="lnk" href="#/${c.id}/examen">Prendre tout le cours</a></p>` : ""}
    ${c ? `<fieldset><legend>Format</legend><label class="ck"><input type="radio" name="mode" value="real" ${E.mode === "real" ? "checked" : ""}> <span><b>${c.exam.t}</b><small>${tx(c.exam.d)}</small></span></label><label class="ck"><input type="radio" name="mode" value="free" ${E.mode === "free" ? "checked" : ""}> <span><b>Personnalisé</b><small>Tu choisis le nombre de questions.</small></span></label></fieldset>` : `<p class="warn">${ic("info")}<span>Un examen qui mélange plusieurs cours n’existe pas à l’université, mais c’est un bon test de mémoire. Pour le vrai format, choisis une matière.</span></p>`}
    ${E.mode === "free" ? `<div class="nums">${TYPES.map(([k, t]) => `<label>${t}<input type="number" name="n_${k}" min="0" max="40" value="${E.n[k]}"></label>`).join("")}</div><p class="note">Un QCM vaut 1 point, un exercice ou une question ouverte 4 points. Le total est ramené sur 20.</p>` : ""}
    <div class="two"><label>Questions tirées de<select name="pool">${Object.entries(POOLS).map(([k, p]) => `<option value="${k}" ${E.pool === k ? "selected" : ""}>${p[0]}</option>`).join("")}</select></label><label>Durée en minutes<input type="number" name="min" min="1" max="300" value="${E.min}"></label></div>
    ${E.mode === "real" && c.exam.min && multi ? "" : `<p class="note">Durée conseillée par moi, d’après le temps de chaque question.</p>`}
    ${multi ? `<details class="chd" ${E.open ? "open" : ""}><summary>${ic("cd", "s")}Chapitres inclus\u00a0: ${E.chs.length} sur ${chsOf().length}</summary>${chsOf().map(k => `<label class="ck"><input type="checkbox" name="ch" value="${k.id}" ${E.chs.includes(k.id) ? "checked" : ""}> <span>${c ? "" : CO[k.course].short + ", "}${k.n}. ${tx(k.t)}${CO[k.course].later?.[k.id] ? ` <span class="tag">${CO[k.course].laterT}</span>` : ""}</span></label>`).join("")}</details>` : ""}
    <fieldset><legend>Cotation des QCM</legend><label class="ck"><input type="radio" name="neg" value="0" ${E.neg ? "" : "checked"}> <span><b>Standard</b><small>Une erreur vaut 0.</small></span></label><label class="ck"><input type="radio" name="neg" value="1" ${E.neg ? "checked" : ""}> <span><b>Points négatifs</b><small>Une erreur retire <input type="number" name="pen" min="0" max="1" step="0.05" value="${+E.pen.toFixed(2)}" aria-label="Points retirés par erreur, pour un QCM à 1 point"> par QCM à 1 point.</small></span></label></fieldset>
    <div id="setInfo">${tot ? `<h3>Au programme</h3><ul class="prgm">${F.map((s, i) => got[i] ? `<li><span>${s.t}</span><small>${pl(got[i], "question")}</small><b>${pl(s.pts, "point")}</b></li>` : "").join("")}</ul>${miss ? `<p class="note">La sélection contient moins de questions que le format\u00a0: la note est ramenée sur 20.</p>` : ""}` : `<p class="info">Cette sélection est vide. Change de source ou de chapitres.</p>`}</div>
    <div class="acts"><button class="btn pri lg" id="exGo" ${tot ? "" : "disabled"}>${ic("play", "f")}Commencer l’examen</button></div>
    ${H.length ? `<div class="hist"><h3>Tes notes ici</h3><ol>${H.map(h => `<li style="--v:${h.note / 20 * 100}"><i></i><b>${fr(h.note, 1)}</b><small>${dMid(dk(h.ts)).replace(/^\S+ /, "")}</small></li>`).join("")}</ol></div>` : ""}</form></div>`;
}
function readSetup() {
  const f = $("#setup"), num = (n, a, b, d) => { const v = parseFloat(String(f[n]?.value ?? "").replace(",", ".")); return isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
  const m = f.mode ? f.mode.value : "free", ch = f.ch ? [...(f.ch.length != null ? f.ch : [f.ch])].filter(x => x.checked).map(x => x.value) : E.chs, d = $(".chd", f);
  const n = m === "free" && f.n_qcm ? { qcm:num("n_qcm", 0, 40, 10) | 0, calc:num("n_calc", 0, 40, 1) | 0, open:num("n_open", 0, 40, 0) | 0 } : E.n, mn = num("min", 1, 300, E.min), pen = num("pen", 0, 1, E.pen);
  const same = m === E.mode && f.pool.value === E.pool && String(ch) === String(E.chs) && JSON.stringify(n) === JSON.stringify(E.n); if (!same) E.tm = false; else if (mn !== E.min) E.tm = true;
  if (m !== E.mode && m === "real") { const x = courseOf().exam; E.neg = !!x.neg; E.pen = x.pen ?? .25; } else { E.neg = f.neg.value === "1"; if (Math.abs(pen - E.pen) > .006) E.pen = pen; }
  Object.assign(E, { mode:m, pool:f.pool.value, chs:ch, n, min:mn, open:!!d?.open });
}
function startExam() {
  const secs = planExam(); if (!secs.length) return;
  S.exam = { name:E.mode === "real" ? courseOf().exam.t : "Examen personnalisé", sc, secs, ans:{}, self:{}, start:now(), end:now() + E.min * 60000, neg:E.neg, pen:E.pen, pos:0 }; commit("exam"); render(); $("#qcard").focus({ preventScroll:true });
}
const answered = id => hasAns(byId[id], S.exam.ans[id]);
const secAt = (e, p) => { let k = 0; for (const s of e.secs) { if (p < k + s.ids.length) return [s, p - k]; k += s.ids.length; } return [e.secs[0], 0]; };
function drawExam() { // plein écran : la barre latérale et les onglets disparaissent
  const e = S.exam, ids = exIds(e), id = ids[e.pos], q = byId[id], st = (e.ans[id] ||= {}), [s, k] = secAt(e, e.pos), v = s.pts / s.ids.length, na = ids.filter(answered).length, Q = e.secs.find(x => x.type === "qcm");
  $("#pane").innerHTML = `<div class="exbar"><div><b>${esc(scName(e.sc))}</b><small>${na} sur ${ids.length} répondues</small></div><span id="clock" role="timer" aria-label="Temps restant"></span><div class="row"><button type="button" class="btn ghost" data-a="quit">Abandonner</button><button type="button" class="btn pri" data-a="finish">Terminer</button></div>${bar(na, ids.length, { k:"exam" })}</div>
  <div class="cols"><article class="card qcard" id="qcard" tabindex="-1"><p class="secl"><b>${esc(s.t)}</b>, ${k + 1} sur ${s.ids.length}, ${pl(+v.toFixed(2), "point")}</p>${renderQ(q, { ...st, done:false }, true)}<div class="acts">${q.type === "qcm" && st.sel != null ? `<button type="button" class="btn" data-a="clear">Laisser vide</button>` : ""}<span class="sp"></span>${pinBtn(id)}</div>${pager(e.pos, ids.length)}</article>
  <aside class="rail"><div class="card tight">${(() => { let n = 0; return e.secs.map(x => `<p class="gh">${esc(x.t)}</p><div class="grid">${x.ids.map(i => { const j = n++; return `<button type="button" data-a="goq" data-v="${j}" class="${answered(i) ? "an" : ""}" ${j === e.pos ? 'aria-current="true"' : ""} aria-label="Question ${j + 1}, ${answered(i) ? "répondue" : "vide"}">${j + 1}</button>`; }).join("")}</div>`).join(""); })()}</div><p class="keys">${Q ? (e.neg ? `QCM faux\u00a0: − ${fr(e.pen * Q.pts / Q.ids.length)} point. Dans le doute total, laisse vide.` : "Pas de point négatif : réponds à tous les QCM.") : ""}</p></aside></div>`;
  tickExam(); settle();
}
function tickExam() {
  if (!S.exam) return; const left = S.exam.end - now();
  if (left <= 0) { if ($("#dlg").open) $("#dlg").close(); toast("Temps écoulé.", { ic:"clock" }); return finishExam(); }
  const c = $("#clock"); if (!c) return; c.textContent = mmss(left); c.classList.toggle("low", left < 3e5);
}
function grade(e) { // note section par section ; les questions ouvertes comptent dès que tu t’évalues
  const secs = e.secs.map(s => {
    const val = s.pts / s.ids.length; let got = 0; const rows = s.ids.map(id => {
      const q = byId[id], a = e.ans[id] || {}, has = hasAns(q, a); let p = 0, ok = false, wait = false, txt;
      if (q.type === "qcm") { ok = a.sel === q.ans; p = ok ? val : has && e.neg ? -val * e.pen : 0; txt = has ? (ok ? "Juste" : "Faux") : "Vide"; }
      else if (q.type === "calc") { const n = fieldsOf(q).length, k = score(q, a.vals); p = val * k / n; ok = k === n; txt = has ? `${k} sur ${n}` : "Vide"; }
      else { const z = e.self[id]; if (z == null) { wait = true; txt = "À évaluer"; } else { p = val * z; ok = z > .999; txt = Math.round(z * 100) + "\u00a0%"; } }
      got += p; return { q, a, has, ok, wait, txt, p, val };
    });
    return { t:s.t, type:s.type, pts:s.pts, got:s.type === "qcm" ? Math.max(0, got) : got, rows, wait:rows.filter(r => r.wait).length };
  });
  const max = secs.reduce((a, s) => a + s.pts, 0), got = secs.reduce((a, s) => a + s.got, 0), wait = secs.reduce((a, s) => a + s.wait, 0), open = secs.reduce((a, s) => a + s.rows.filter(r => r.wait).reduce((x, r) => x + r.val, 0), 0);
  return { secs, max, note:20 * got / max, wait, top:20 * (got + open) / max };
}
function finishExam() {
  const e = S.exam; if (!e || moved(o => !o.exam)) return; e.used = Math.min(now(), e.end) - e.start; e.ts = now(); const g = grade(e);
  S.exam = null; S.past = e; S.hist.push({ note:Math.round(g.note * 10) / 10, ts:e.ts, sc:e.sc }); S.hist = S.hist.slice(-60);
  g.secs.forEach(s => s.rows.forEach(r => { if (r.has && r.q.type !== "open") record(r.q.id, r.ok, "exam", r.ok ? null : wrongOf(r.q, r.a)); }));
  commit("exam"); sc = e.sc; tab = "exam"; E.sc = sc; E.view = "result"; render({ stay:true }); scrollTo(0, 0); $("#qcard").focus({ preventScroll:true });
}
const unsentOf = g => g.secs.flatMap(s => s.rows).filter(r => !r.ok && !r.wait && (r.has || r.q.type === "open") && !S.nb[r.q.id]).map(r => r.q.id);
function drawResult(keep) {
  const e = S.past, g = grade(e), y = scrollY, lost = {}; E.view = "result"; g.secs.forEach(s => s.rows.forEach(r => { if (!r.wait) lost[QCH[r.q.id].id] = (lost[QCH[r.q.id].id] || 0) + (r.val - r.p); }));
  const L = Object.entries(lost).filter(x => x[1] > .01).sort((a, b) => b[1] - a[1]).slice(0, 4), openD = keep ? $$(".rev[open]").map(d => d.dataset.id) : [], n = g.note, bad = g.secs.flatMap(s => s.rows).filter(r => !r.ok && !r.wait && (r.has || r.q.type === "open") && S.nb[r.q.id]), todo = bad.filter(r => !S.nb[r.q.id].cause).length, out = unsentOf(g);
  $("#pane").innerHTML = `<div class="exres"><article class="card qcard" id="qcard" tabindex="-1">
    <div class="res-h"><div class="rg">${ring(n / 20 * 100, { w:9, k:"dayexam", c:n >= 10 ? "g" : "a", lab:`Note estimée : ${fr(n, 1)} sur 20` })}<span>${noteTag(n)}</span></div><div><h1>${g.wait ? "Note provisoire" : n >= 16 ? "Très solide" : n >= 10 ? "Au-dessus de la moyenne" : "Encore du travail ici"}</h1><p class="info">${esc(scName(e.sc))}, ${esc(e.name.toLowerCase())}, ${dLong(dk(e.ts))}. Temps utilisé\u00a0: ${Math.max(1, Math.round(e.used / 60000))}\u00a0min.</p>${L.length && !CH[e.sc] ? `<p>À revoir en premier\u00a0: ${L.map(([k, v]) => `<a class="lnk" href="#/${k}/syn">${chTag(CH[k])}</a> (− ${fr(v, 1)})`).join(", ")}.</p>` : ""}</div></div>
    ${g.wait ? `<p class="warn">${ic("info")}<span>Il reste ${pl(g.wait, "question ouverte", "questions ouvertes")} à évaluer ci-dessous. Coche ce que ta réponse contenait\u00a0: ta note peut monter jusqu’à ${fr(g.top, 1)}.</span></p>` : ""}
    <div class="tw"><table class="rt"><thead><tr><th>Partie</th><th>Points</th><th>Détail</th></tr></thead><tbody>${g.secs.map(s => { const c = k => s.rows.filter(r => r.txt === k).length; return `<tr><td>${esc(s.t)}</td><td><b>${fr(s.got)}</b> / ${fr(s.pts)}</td><td>${s.type === "qcm" ? `${c("Juste")} juste${c("Juste") > 1 ? "s" : ""}, ${c("Faux")} faux, ${c("Vide")} vide${c("Vide") > 1 ? "s" : ""}${e.neg ? `, − ${fr(e.pen * s.rows[0].val)} par erreur` : ""}` : s.type === "calc" ? s.rows.map(r => r.has ? r.txt + " justes" : "vide").join(", ") : s.rows.map(r => r.txt.toLowerCase()).join(", ")}</td></tr>`; }).join("")}</tbody></table></div>
    <div class="acts"><button type="button" class="btn pri" data-a="setup">${ic("again")}Nouvel examen blanc</button><a class="btn" href="${hashOf(e.sc, "carnet")}">${ic("book")}Ouvrir le Cahier Rouge</a></div></article>
    ${bad.length ? `<p class="warn rd">${ic("book")}<span><b>${pl(bad.length, "erreur envoyée", "erreurs envoyées")} dans le Cahier Rouge.</b> ${todo ? `${bad.length > 1 ? "Précise la cause de chacune" : "Précise sa cause"} ci-dessous\u00a0: un clic suffit.` : bad.length > 1 ? "Chaque cause est notée." : "Sa cause est notée."}</span></p>` : ""}
    ${out.length ? `<div class="warn rd">${ic("book")}<span><b>${pl(out.length, "erreur")} hors du Cahier Rouge.</b> Envoie-${out.length > 1 ? "les" : "la"} pour ${out.length > 1 ? "les" : "la"} revoir aux bonnes échéances.</span><button type="button" class="btn sm red" data-a="sendall">${ic("send")}${out.length > 1 ? "Tout envoyer" : "Envoyer"}</button></div>` : ""}
    <section class="card"><h2>Correction</h2>${g.secs.map(s => `<h3 class="ghd">${esc(s.t)}</h3>${s.rows.map((r, k) => { return `<div class="revr"><details class="rev" data-id="${r.q.id}"><summary>${ic("cd", "s")}<span class="res ${r.wait ? "wt" : r.ok ? "ok" : r.has || r.q.type === "open" ? "ko" : ""}">${r.txt}</span><span>${k + 1}. ${tx(label(r.q))}${CH[e.sc] ? "" : ` <small>${chTag(QCH[r.q.id])}</small>`}</span></summary><div class="rbody"></div></details>${!r.ok && !r.wait ? errBtn(r.q.id) : ""}</div>`; }).join("")}`).join("")}</section></div>`;
  openD.forEach(id => { const d = $(`.rev[data-id="${id}"]`); if (d) { fillRev(d); d.open = true; } }); settle(); if (keep) scrollTo(0, y);
}
function fillRev(d) { // le détail d’une question n’est dessiné qu’à l’ouverture
  const b = $(".rbody", d), id = d.dataset.id; if (!b || b.innerHTML) return; const e = S.past, q = byId[id], a = e.ans[id] || {}, z = e.self[id], r = grade(e).secs.flatMap(s => s.rows).find(x => x.q.id === id), missed = r && !r.ok && !r.wait;
  b.innerHTML = renderQ(q, { ...a, done:true, lock:z != null, ck:a.ck }) + `<div class="acts">${q.type === "open" && z == null ? `<button type="button" class="btn pri" data-a="count" data-v="${id}">Compter ces points</button>` : ""}<span class="sp"></span>${missed ? carnetBtn(id) : ""}${pinBtn(id)}</div>`;
}
function countOpen(id, box) { // auto-évaluation d’une question ouverte : part des éléments cochés
  const e = S.past, c = $$("[data-ck]", box), z = c.filter(x => x.checked).length / c.length; (e.ans[id] ||= {}).ck = c.map(x => x.checked); e.self[id] = z; record(id, z > .999, "exam", z > .999 ? null : wrongOf(byId[id], e.ans[id]));
  const g = grade(e), h = S.hist.find(x => x.ts === e.ts); if (h) h.note = Math.round(g.note * 10) / 10; commit("exam"); drawResult(true); toast(`${Math.round(z * 100)} % des éléments. Note : ${fr(g.note, 1)} / 20.`);
}

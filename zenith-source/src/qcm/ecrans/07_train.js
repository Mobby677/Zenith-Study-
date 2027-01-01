/* ===== ENTRAÎNEMENT ET SESSIONS =====
   Même moteur pour les deux. mode "all" : l’onglet Entraînement et ses filtres.
   mode "ses" : une liste finie (révision du Cahier Rouge, série de questions), avec avancement et bilan. */
const T = { mode:"all", f:"all", th:"", ty:"", list:[], pos:0, st:{}, mixed:false, sc:null, title:"", kind:"", back:"#/", end:false, t0:0 };
const FILTERS = { all:["Tous", () => true], A:["Annales uniquement", q => q.src === "A"], S:["Syllabus et cours", q => q.src === "S"], P:["Type Prof", q => q.src === "P"], todo:["Non faits", q => !S.res[q.id]], err:["Erreurs", q => S.res[q.id]?.last === "ko"] };
const TYPES = [["qcm", "QCM"], ["calc", "Exercices"], ["open", "Questions ouvertes"]];
const selfT = q => q.type === "open" || q.type === "card"; // questions que l’étudiant évalue lui-même

function rebuild(at) {
  T.mode = "all"; T.mixed = T.end = false; T.sc = sc;
  T.list = qsOf().filter(q => FILTERS[T.f][1](q) && (!T.th || q.themes.includes(T.th)) && (!T.ty || q.type === T.ty)).map(q => q.id);
  T.pos = Math.max(0, at ? T.list.indexOf(at) : 0); if (T.f === "err" || T.f === "todo") T.list.forEach(i => delete T.st[i]);
}
function openQ(id) { const s = inSc(id, sc) && sc ? sc : QCH[id].id; T.f = "all"; T.th = T.ty = ""; sc = s; rebuild(id); nav(s, "train"); }
/* lance une session : { ids, title, kind:"nb"|"set", back } */
function startSession(o) {
  if (S.exam) return toast(LOCKED, { ic:"lock" }); if (!o.ids.length) return;
  Object.assign(T, { mode:"ses", kind:o.kind, title:o.title, list:o.ids, pos:0, end:false, mixed:true, back:o.back || (tab === "session" ? T.back : hashOf()), t0:now() }); o.ids.forEach(i => delete T.st[i]); nav("", "session");
}
const LOT = 15; // une série de révision ne dépasse pas quinze fiches
const reviewDue = (s = "") => startSession({ ids:dueKeys(s).slice(0, LOT), title:"Révision du jour", kind:"nb" });
const lotTxt = L => L.length > LOT ? `Par séries de ${LOT}, environ ${hm(estMinOf(L.slice(0, LOT)))} chacune.` : `Environ ${hm(estMinOf(L))}.`;
function pickSet(h, n) { // série : jamais faites d’abord, puis ratées, puis les plus anciennes réussites
  const rank = q => { const r = S.res[q.id]; return !r ? 0 : r.last === "ko" ? 1 : 2; };
  return [...CH[h].Q].sort((a, b) => rank(a) - rank(b) || (S.res[a.id]?.t || 0) - (S.res[b.id]?.t || 0) || a.i - b.i).slice(0, n).map(q => q.id);
}
const estMinOf = ids => Math.max(1, Math.round(ids.reduce((a, k) => { const q = itemOf(k); return a + (q.minutes || (q.type === "card" ? .5 : 1.5)); }, 0)));

const emptyMsg = () => {
  const c = courseOf(), one = CH[sc];
  if (T.f === "A") return ["flag", `Aucune annale ${one ? "pour ce chapitre" : c ? "pour ce cours" : ""}`, c?.noExam || "Tes documents ne contiennent aucune question d’examen datée sur cette matière. Travaille les exercices du syllabus et les questions Type Prof."];
  if (T.f === "err") return ["check", "Aucune erreur en cours", "Les questions ratées apparaissent ici jusqu’à ce que tu les réussisses."];
  if (T.f === "todo") return ["check", "Tout est fait au moins une fois", "Reprends tes erreurs, ou lance un examen blanc."];
  if (T.f === "S") return ["doc", "Aucun exercice de syllabus ici", "Cette partie de tes documents ne contient pas d’exercices. Les questions Type Prof la couvrent."];
  return ["search", "Aucune question ne correspond", "Change de filtre, de thème ou de format."];
};
/* ----- numéros des questions, regroupés par chapitre quand il y en a plusieurs -----
   G retient ce qui est affiché : ensuite, seules les cases qui changent sont réécrites. */
const G = { key:"", v:[], pos:-1 };
const cellOf = i => (S.res[i]?.last || "") + (S.nb[i] ? "*" : ""), cellIn = (i, k) => `${k + 1}${S.nb[i] ? "<sup></sup>" : ""}`;
const cellLab = (i, k) => `Question ${k + 1}, ${S.res[i] ? (S.res[i].last === "ok" ? "réussie" : "ratée") : "non faite"}${S.nb[i] ? ", au Cahier Rouge" : ""}`;
function gridHtml(ids, pos) {
  const multi = !T.mixed && new Set(ids.map(i => QCH[i].id)).size > 1, L = [];
  ids.forEach((i, k) => { const c = multi ? QCH[i].id : ""; if (!L.length || L[L.length - 1].c !== c) L.push({ c, h:"", n:0 }); const g = L[L.length - 1]; g.n++; g.h += `<button type="button" data-a="goq" data-v="${k}" class="${S.res[i]?.last || ""}"${k === pos ? ' aria-current="true"' : ""} aria-label="${cellLab(i, k)}">${cellIn(i, k)}</button>`; });
  return L.map(g => `${g.c ? `<p class="gh">${chTag(CH[g.c])}</p>` : ""}<div class="grid${g.c ? " far" : ""}"${g.c ? ` style="contain-intrinsic-size:auto ${Math.ceil(g.n / 6) * 36 - 4}px"` : ""}>${g.h}</div>`).join("");
}
function paintGrid(key) {
  const box = $(".gscroll"), ids = T.list; let moved = true;
  if (!box.firstChild || G.key !== key) { box.innerHTML = gridHtml(ids, T.pos); Object.assign(G, { key, v:ids.map(cellOf), pos:T.pos }); }
  else {
    const B = $$("[data-a=goq]", box); ids.forEach((i, k) => { const v = cellOf(i); if (G.v[k] === v) return; G.v[k] = v; const b = B[k]; b.className = S.res[i]?.last || ""; b.setAttribute("aria-label", cellLab(i, k)); b.innerHTML = cellIn(i, k); });
    moved = G.pos !== T.pos; if (moved) { B[G.pos]?.removeAttribute("aria-current"); B[T.pos]?.setAttribute("aria-current", "true"); G.pos = T.pos; }
  }
  const cur = moved && $("[aria-current]", box); if (cur) box.scrollTop = cur.offsetTop - box.clientHeight / 2;
}

/* ----- ce qui suit une réponse ----- */
function feedback(q, st) {
  if (!st.done || (selfT(q) && st.ok == null)) return "";
  if (st.ok) return st.fx ? wonHtml(q.id, st.fx) : "";
  return S.nb[q.id] && !st.unsent ? sentHtml(q.id, { keys:true, in:true }) : offerHtml(q.id);
}
function actions(q, st) {
  let m = ""; const ses = T.mode === "ses", last = T.pos === T.list.length - 1;
  if (!st.done) m = selfT(q) ? `<button type="button" class="btn pri lg" data-a="val">${q.type === "card" ? "Voir la réponse" : "Voir la correction"} <kbd>Entrée</kbd></button>` : `<button type="button" class="btn pri lg" data-a="val" ${q.type === "qcm" && st.sel == null ? "disabled" : ""}>Valider <kbd>Entrée</kbd></button>`;
  else if (selfT(q) && st.ok == null) m = q.type === "card" ? `<button type="button" class="btn grn lg" data-a="self" data-v="1">${ic("check")}Je savais <kbd>1</kbd></button><button type="button" class="btn rse lg" data-a="self" data-v="0">${ic("x")}Je ne savais pas <kbd>2</kbd></button>` : `<button type="button" class="btn grn lg" data-a="self" data-v="1">${ic("check")}Complète <kbd>1</kbd></button><button type="button" class="btn rse lg" data-a="self" data-v="0">${ic("x")}Incomplète <kbd>2</kbd></button>`;
  else m = `<button type="button" class="btn pri lg" data-a="next" ${!ses && last ? "disabled" : ""}>${ses && last ? "Voir le bilan" : "Continuer"} <kbd>Entrée</kbd></button><span class="res ${st.ok ? "ok" : "ko"}" role="status">${ic(st.ok ? "check" : "x")}${st.ok ? "Réussi" : q.type === "calc" ? `${score(q, st.vals)} sur ${fieldsOf(q).length}` : "Raté"}</span><button type="button" class="btn ghost" data-a="redo" aria-label="Refaire">${ic("again")}<span>Refaire</span></button>`;
  return `<div class="acts">${m}<span class="sp"></span>${st.done && st.ok === false ? carnetBtn(q.id) : ""}${pinBtn(q.id)}</div>`;
}
const pager = (pos, n, ses) => `<div class="pn"><button type="button" class="btn ghost" data-a="prev" ${pos ? "" : "disabled"}>${ic("left")}<span>Précédente</span></button><span>${pos + 1} / ${n}</span><button type="button" class="btn ghost" data-a="next" ${pos < n - 1 || ses ? "" : "disabled"}><span>${ses && pos === n - 1 ? "Bilan" : "Suivante"}</span>${ic("right")}</button></div>`;
const cardOf = (q, st) => `<article class="card qcard" id="qcard" tabindex="-1">${renderQ(q, st, false, feedback(q, st))}${actions(q, st)}${pager(T.pos, T.list.length, T.mode === "ses")}</article>`;

let navPref = null; const navOpen = () => navPref ?? matchMedia("(min-width:1100px)").matches;
DRAW.train = drawTrain;
function drawTrain() {
  if (T.mode !== "all" || T.sc !== sc) { T.f = "all"; T.th = T.ty = ""; rebuild(S.at?.by[sc]); }
  const L = qsOf(), id = T.list[T.pos], q = byId[id], st = q ? (T.st[id] ||= {}) : null, one = CH[sc], e = q ? null : emptyMsg(), pane = $("#pane");
  if (q && (S.at?.id !== id || S.at.sc !== sc)) { S.at = { sc, id, by:{ ...S.at?.by, [sc]:id } }; save(); }
  if (!$("#qbox", pane)) pane.innerHTML = `<div class="bar"></div>
  <div class="cols"><div id="qbox"></div>
    <aside class="rail">
      <details class="card tight" id="navd" ${navOpen() ? "open" : ""}><summary></summary><div class="gscroll"></div><p class="leg"><span><i class="ok"></i>réussie</span><span><i class="ko"></i>ratée</span><span><i class="nb"></i>au Cahier Rouge</span></p></details>
      <p class="keys"><kbd>1</kbd> à <kbd>5</kbd> ou <kbd>A</kbd> à <kbd>E</kbd> : répondre<br><kbd>Entrée</kbd> : valider, puis continuer<br><kbd>←</kbd> <kbd>→</kbd> : naviguer<br><kbd>F</kbd> : épingler au Cahier Rouge</p>
    </aside>
  </div>`;
  const nb = put($(".bar", pane), `
    <div class="chips" role="group" aria-label="Filtrer les questions">${Object.entries(FILTERS).map(([k, f]) => `<button type="button" class="chip" data-a="filter" data-v="${k}" aria-pressed="${T.f === k}">${f[0]} <span>${L.filter(f[1]).length}</span></button>`).join("")}</div>
    <div class="row">
      ${one ? `<select id="fTh" aria-label="Thème"><option value="">Tous les thèmes</option>${Object.entries(one.themes).map(([k, v]) => `<option value="${k}" ${T.th === k ? "selected" : ""}>${esc(plain(v))}</option>`).join("")}</select>` : ""}
      <select id="fTy" aria-label="Format"><option value="">Tous les formats</option>${TYPES.map(([k, v]) => `<option value="${k}" ${T.ty === k ? "selected" : ""}>${v}</option>`).join("")}</select>
      <button type="button" class="btn" data-a="mix">${ic("shuffle")}Mélanger</button>
      <a class="btn" href="${hashOf(sc, "exam")}" id="goExam">${ic("exam")}Examen blanc</a>
    </div>`);
  put($("#qbox"), q ? cardOf(q, st) : `<article class="card qcard" id="qcard" tabindex="-1">${empty(...e, T.f !== "all" || T.th || T.ty ? `<button type="button" class="btn" data-a="filter" data-v="all">Voir toutes les questions</button>` : "")}</article>`);
  put($("#navd summary"), `<span>${pl(T.list.length, "question")}</span><small>${pl(T.list.filter(i => S.res[i]?.last === "ok").length, "réussie")}</small>${ic("cd", "s")}`);
  $(".cols", pane).classList.toggle("solo", !q); paintGrid(`${sc}|${T.mixed}|${T.list.join()}`); if (nb) near($(".bar .chips", pane), $(".bar .chips [aria-pressed=true]", pane));
}

/* ----- session : avancement en haut, une fiche à la fois, bilan à la fin ----- */
DRAW.session = drawSession;
function drawSession() {
  const n = T.list.length, done = T.list.filter(i => T.st[i]?.ok != null).length, pips = `<div class="pips" role="img" aria-label="${done} sur ${n} faites">${T.list.map((i, k) => { const s = T.st[i]; return `<i class="${s?.ok === true ? "ok" : s?.ok === false ? "ko" : ""}${k === T.pos && !T.end ? " cur" : ""}"></i>`; }).join("")}</div>`;
  if (T.end) return drawEnd(pips);
  const id = T.list[T.pos], q = itemOf(id), st = T.st[id] ||= {}, e = S.nb[id];
  $("#pane").innerHTML = `<div class="ses"><header class="ses-h"><div><h1>${esc(T.title)}</h1><p>${T.pos + 1} sur ${n}${T.kind === "nb" && e && !st.done ? `, ${e.done ? "déjà maîtrisée" : isDue(e) ? stepName(e.step) : "en avance"}${e.cause ? `. Dernière cause\u00a0: ${CAUSES[e.cause].t.toLowerCase()}` : ""}` : ""}</p></div><button type="button" class="btn ghost" data-a="quitses">${ic("x")}Quitter</button></header>${pips}${T.kind === "nb" && e && !st.done && S.notes[id] ? `<details class="mynote"><summary>${ic("pencil")}Voir ma note avant de répondre</summary><p>${esc(S.notes[id]).replace(/\n/g, "<br>")}</p></details>` : ""}${cardOf(q, st)}</div>`;
}
function drawEnd(pips) {
  const R = T.list.map(i => [i, T.st[i]]), ok = R.filter(r => r[1]?.ok === true), ko = R.filter(r => r[1]?.ok === false), skip = R.length - ok.length - ko.length, max = ok.filter(r => r[1].fx?.mastered).length, left = dueKeys().length, mn = Math.max(1, Math.round((now() - T.t0) / 6e4));
  const t = !ok.length && !ko.length ? "Session quittée sans réponse" : !ko.length && !skip ? "Sans faute" : ko.length > ok.length ? "Voilà ce qu’il faut retravailler" : "Session terminée";
  const L = R.filter(r => r[1]?.ok != null);
  $("#pane").innerHTML = `<div class="ses"><header class="ses-h"><div><h1>${t}</h1><p>${esc(T.title)}, ${hm(mn)}.</p></div></header>${pips}
    <article class="card qcard" id="qcard" tabindex="-1"><p class="sumup"><span class="pill gn">${ic("check")}${pl(ok.length, "réussie")}</span>${ko.length ? `<span class="pill rd">${ic("x")}${ko.length} à retravailler</span>` : ""}${max ? `<span class="pill gn">${ic("award")}${pl(max, "maîtrisée")}</span>` : ""}${skip ? `<span class="pill">${skip} sans réponse</span>` : ""}</p>
    <ul class="slist">${L.map(([i, s]) => { const q = itemOf(i), e = S.nb[i]; return `<li><span class="dot ${s.ok ? "ok" : "ko"}">${ic(s.ok ? "check" : "x")}</span><span class="tt"><b class="snip">${snip(q)}</b><small>${chTag(QCH[i])}${e ? `, ${dueText(e, QCH[i].course)}` : ""}</small></span>${s.ok ? "" : errBtn(i)}</li>`; }).join("")}</ul>
    <div class="acts">${left && T.kind === "nb" ? `<button type="button" class="btn pri lg" data-a="review" data-v="">Continuer\u00a0: ${pl(left, "fiche")} à revoir</button>` : `<button type="button" class="btn pri lg" data-a="endses">${T.back === "#/" ? "Retour au Focus" : "Terminer"}</button>`}${ko.length ? `<button type="button" class="btn" data-a="retry">${ic("again")}Refaire ${ko.length > 1 ? `les ${ko.length} ratées` : "la ratée"} maintenant</button>` : ""}${left && T.kind === "nb" ? `<button type="button" class="btn ghost" data-a="endses">Terminer</button>` : ""}</div></article></div>`;
}

/* ----- valider, s’évaluer, avancer ----- */
const inRun = () => tab === "train" || tab === "session";
function redraw(focusCard) { const y = scrollY; DRAW[tab](); settle(); scrollTo(0, y); if (focusCard) $("#qcard")?.focus({ preventScroll:true }); }
function settleAnswer(q, st, ok) { st.done = true; st.ok = ok; st.fx = record(q.id, ok, q.type === "card" ? (q.kd === "c" ? "card" : "syn") : "train", ok ? null : wrongOf(q, st)); }
const glide = () => shell.reducedMotion() ? "auto" : "smooth";
function showSolution() { // question ouverte ou carte : la correction apparaît souvent sous le bord de la fenêtre
  redraw(true); const t = $(".mine,.check,.sol", $("#qcard")); if (t && t.getBoundingClientRect().top > innerHeight * .5) scrollBy({ top:t.getBoundingClientRect().top - 84, behavior:glide() });
}
function showResult(q) { // amène la réponse et le panneau du Cahier Rouge sous les yeux
  redraw(true); const c = $("#qcard"), t = $(".sent,.won", c) || (c.getBoundingClientRect().top < -40 && !selfT(q) ? $(".part .rs, .opt.good, .sol", c) : null); if (!t) return;
  const r = t.getBoundingClientRect(), lim = innerHeight - shell.dock() - 90; if (r.bottom > lim || r.top < 70) scrollBy({ top:Math.min(r.bottom - lim, r.top - 90), behavior:glide() });
}
function validate() {
  const q = itemOf(T.list[T.pos]), st = q && T.st[q.id]; if (!q || st.done) return;
  if (q.type === "qcm") { if (st.sel == null) return toast("Choisis d’abord une proposition."); settleAnswer(q, st, st.sel === q.ans); return showResult(q); }
  if (q.type === "calc") {
    if (!hasAns(q, st)) return toast("Remplis au moins une case avant de valider.");
    const u = unreadOf(q, st.vals), sig = JSON.stringify(st.vals); // saisie illisible : on prévient une fois avant de la compter fausse
    if (u.length && st.warn !== sig) { st.warn = sig; $(`#qcard [data-f="${u[0].i}"]`)?.focus(); return toast(`Je n’arrive pas à lire « ${u[0].t} ». Vérifie les parenthèses, ou valide encore pour garder cette réponse.`, { ic:"warn", ms:7000 }); }
    settleAnswer(q, st, score(q, st.vals) === fieldsOf(q).length); return showResult(q);
  }
  st.done = true; showSolution();
}
function selfEval(ok) { const q = itemOf(T.list[T.pos]), st = T.st[q.id]; if (!st.done || st.ok != null) return; st.lock = true; settleAnswer(q, st, ok); showResult(q); }
function move(d) {
  if (S.exam) { const e = S.exam, p = e.pos + d; if (p < 0 || p >= exIds(e).length) return; e.pos = p; save(); drawExam(); }
  else { const p = T.pos + d; if (p < 0) return; if (p >= T.list.length) { if (T.mode !== "ses") return; T.end = true; } else { T.pos = p; T.end = false; } DRAW[tab](); settle(); }
  const c = $("#qcard"); c?.focus({ preventScroll:true }); if (c && c.getBoundingClientRect().top < 0) scrollTo(0, Math.max(0, c.getBoundingClientRect().top + scrollY - 84));
}

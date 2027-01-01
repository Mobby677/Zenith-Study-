/* ===== ÉVÉNEMENTS =====
   Un seul écouteur de clics : data-a="nom" appelle ACTS.nom(valeur, bouton). */
const curQ = () => S.exam ? byId[exIds(S.exam)[S.exam.pos]] : inRun() && !T.end ? itemOf(T.list[T.pos]) : null;
const curSt = () => S.exam ? S.exam.ans[exIds(S.exam)[S.exam.pos]] : T.st[T.list[T.pos]];
const refresh = () => { if (S.exam) { const y = scrollY; save(); drawExam(); scrollTo(0, y); } else redraw(); };
const again = () => keepFocus(() => { const y = scrollY; DRAW[tab]({ stay:true }); settle(); scrollTo(0, y); });
let lastIn = null;

/* envoi depuis une liste de correction : bilan de session ou résultat d’examen */
function sendOut(L) {
  const ex = tab === "exam"; L.forEach(k => { const q = itemOf(k), a = ex ? S.past.ans[k] : T.st[k], f = addErr(k, ex ? "exam" : q.type === "card" ? (q.kd === "c" ? "card" : "syn") : "train", a && (q.type === "open" || q.type === "card" || hasAns(q, a)) ? wrongOf(q, a) : null); if (!ex) { a.unsent = false; a.fx = f; } });
  commit("nb"); keepFocus(() => ex ? drawResult(true) : drawSession());
}

const ACTS = {
  /* répondre */
  opt:v => pick(+v), val:validate, self:v => selfEval(v === "1"), prev:() => move(-1), next:() => move(1),
  redo:() => { T.st[T.list[T.pos]] = {}; redraw(true); },
  goq:v => { if (S.exam) { S.exam.pos = +v; save(); drawExam(); } else { T.pos = +v; DRAW[tab](); } const c = $("#qcard"); c.focus({ preventScroll:true }); if (c.getBoundingClientRect().top < 0 || innerWidth < 1000) scrollTo(0, Math.max(0, c.getBoundingClientRect().top + scrollY - 84)); },
  addrow:v => { const st = curSt(), i = +v, n = fieldsOf(curQ())[i][1].n, x = ((st.vals ||= [])[i] ||= {}); (x.r ||= [n.map(() => "")]).push(n.map(() => "")); refresh(); $(`[data-f="${i}"][data-r="${x.r.length - 1}"]`)?.focus(); },
  delrow:v => { const [i, a] = v.split(",").map(Number); curSt().vals[i].r.splice(a, 1); refresh(); $(`[data-f="${i}"]`)?.focus(); },
  none:v => { const st = curSt(), x = ((st.vals ||= [])[+v] ||= {}); x.none = !x.none; refresh(); $(`[data-a="none"][data-v="${v}"]`)?.focus(); },
  filter:v => { T.f = v; if (v === "all" && !$("#qcard .pn")) T.th = T.ty = ""; rebuild(); again(); },
  mix:() => { T.list = shuffle(T.list); T.mixed = true; T.pos = 0; again(); }, openq:v => openQ(v),
  proft:v => { sc = v; T.f = "P"; T.th = T.ty = ""; rebuild(); nav(v, "train"); }, errs:v => { sc = v; T.f = "err"; T.th = T.ty = ""; rebuild(); nav(v, "train"); }, resume, skip:() => $("#main").focus(),
  /* Cahier Rouge */
  pin:(v, b) => { togglePin(v); keepFocus(() => $$(`.pin[data-v="${v}"]`).forEach(x => { x.outerHTML = pinBtn(v); })); },
  send:v => { const q = itemOf(v), st = curQ()?.id === v ? curSt() : null; const f = addErr(v, q.type === "card" ? (q.kd === "c" ? "card" : "syn") : "train", st ? wrongOf(q, st) : S.nb[v]?.wrong || null); lastErr = { k:v, prev:f.prev }; if (st) { st.unsent = false; st.fx = f; } commit("nb"); st ? redraw() : floatSent(v); },
  unsend:v => { const st = curQ()?.id === v ? curSt() : null, prev = st ? st.fx?.prev : lastErr?.k === v ? lastErr.prev : null; restore(v, prev || null); if (st) { st.unsent = true; redraw(); } else { hideSent(); if (tab === "form" && C.v === "cards") drawCard(); } toast(prev ? "Envoi annulé. La fiche garde son échéance d’avant." : "Envoi annulé.", { ic:"undo" }); },
  sendx:v => { sendOut([v]); toast(`Envoyée. ${nextMsg(S.nb[v], QCH[v].course, "Première révision")}`, { ic:"book" }); }, sendall:() => { const L = unsentOf(grade(S.past)); sendOut(L); toast(`${pl(L.length, "erreur envoyée", "erreurs envoyées")} dans le Cahier Rouge.`, { ic:"book" }); },
  hidesent:hideSent,
  cause:v => { const [k, c] = v.split("|"); setCause(k, c); keepFocus(() => paintCause(k, true)); },
  causemenu:(v, b) => openMenu(b, Object.entries(CAUSES).map(([k, c]) => ({ t:c.t, d:c.tip, ic:c.ic, on:S.nb[v]?.cause === k, act:() => { setCause(v, k); keepFocus(() => tab === "exam" ? drawResult(true) : drawSession()); } })), { end:true, c:"wide" }),
  one:v => startSession({ ids:[v], title:"Une fiche du Cahier Rouge", kind:"nb" }), review:v => reviewDue(v), nbtrain:() => startSession({ ids:nbSorted(), title:"Mon Cahier Rouge", kind:"nb" }),
  nbst:v => { N.st = v; N.max = 40; keepFocus(() => { drawNbF(); drawNbL(); }); }, nbcause:v => { N.cs = N.cs === v ? "" : v; N.max = 40; again(); }, nbopen:nbToggle, nbfo:(v, b) => { N.fo = !N.fo; b.setAttribute("aria-expanded", N.fo); }, nbclear:() => { Object.assign(N, { c:"", cs:"", st:"", o:"all", q:"" }); again(); if (!root.activeElement) $("#main").focus({ preventScroll:true }); }, nbmore:() => { N.max += 60; drawNbL(); }, nbrm:nbRemove,
  nbagain:v => { Object.assign(S.nb[v], { step:0, due:dk(), done:null }); commit("nb"); refreshView(); toast("Fiche remise au programme d’aujourd’hui.", { ic:"again" }); }, print:() => print(),
  /* sessions */
  quitses:() => { if (T.list.some(i => T.st[i]?.ok != null)) { T.end = true; drawSession(); $("#qcard").focus({ preventScroll:true }); } else go(T.back); }, endses:() => go(T.back),
  retry:() => startSession({ ids:T.list.filter(i => T.st[i]?.ok === false), title:"Les ratées, encore une fois", kind:T.kind, back:T.back }),
  /* examen blanc */
  setup:() => { initSetup(); drawSetup(); scrollTo(0, 0); $("#main").focus({ preventScroll:true }); }, past:() => { drawResult(); scrollTo(0, 0); $("#qcard").focus({ preventScroll:true }); },
  clear:() => { delete curSt().sel; refresh(); $("#qcard").focus({ preventScroll:true }); }, count:(v, b) => countOpen(v, b.closest(".rbody")),
  finish:() => { const L = exIds(S.exam), v = L.filter(i => !answered(i)).length, o = L.filter(i => byId[i].type === "open").length; ask("Terminer l’examen ?", (v ? `Il reste ${pl(v, "question")} sans réponse dans l’application.` : "Toutes les questions ont une réponse.") + (o ? " Tu évalueras ta théorie rédigée sur papier à l’écran suivant." : ""), "Terminer", finishExam); },
  quit:() => ask("Abandonner l’examen ?", "Tes réponses à cet examen seront perdues et rien ne sera noté.", "Abandonner", () => { S.exam = null; E.view = "setup"; commit("exam"); render(); }, true),
  /* Pomodoro */
  pomo:pomoToggle, pomoskip:pomoSkip, pomoreset:pomoReset, pomoc:(v, b) => pickPomo(b), hidealert:hideAlert, alertgo:() => { hideAlert(); if (!S.pomo.run) pomoToggle(); },
  alertmore:() => { hideAlert(); setPhase("work", true, 3e5); commit("pomo"); paintPomoCard(); }, sound:() => { S.set.sound = !S.set.sound; if (S.set.sound) { audio(); chime(false, true); } commit("set"); toast(S.set.sound ? "Sons activés." : "Sons coupés.", { ic:S.set.sound ? "sound" : "mute" }); },
  /* journée et calendrier */
  task:runTask, plan:v => openPlan(v), daych:(v, b) => pickDayCh(b, v), synman:v => { const d = today(), k = v + ":syn"; if (d.x[k]) delete d.x[k]; else d.x[k] = 1; commit("plan"); refreshView(); },
  calday:v => { K.next = v; nav("", "cal"); }, day:v => pickDay(v), calm:v => { K.m = mShift(K.m, +v); K.d = K.m === dk().slice(0, 7) ? dk() : K.m + "-01"; again(); }, calnow:() => pickDay(dk(), true),
  revstart:studied, revdone:revised, revmenu:(v, b) => revMenu(b, v), revpick:(v, b) => pickRev(b),
  /* synthèse et cartes */
  reveal:(v, b) => { const d = b.closest("details"); d.dataset.seen = 1; $(".lzb", d).innerHTML = ""; fillLazy(d); $("[data-a=synok]", d)?.focus({ preventScroll:true }); }, synok:(v, b) => { const [k, o] = v.split("|"); synAnswer(k, o === "1", b); },
  synall:(v, b) => { const o = b.textContent === "Tout ouvrir"; $$("#synL details").forEach(x => { if (o) fillLazy(x); x.open = o; }); b.textContent = o ? "Tout fermer" : "Tout ouvrir"; },
  fv:v => { C.v = v; again(); }, flip:() => { C.flip = !C.flip; drawCard(); $("#flip").focus({ preventScroll:true }); }, card:nextCard,
  cardreset:() => { const o = clone(S.cards); chsOf().flatMap(cardKeys).forEach(k => delete S.cards[k]); commit("cards"); dealCards(); drawCard(); toast("Cartes remises à zéro.", { act:["Annuler", () => { S.cards = o; commit("cards"); C.order = null; if (tab === "form") DRAW.form(); }] }); },
  /* cadre */
  tree:v => { if (isOpen(v)) { treeOpen.delete(v); treeShut = v; } else { treeOpen.add(v); if (treeShut === v) treeShut = ""; } drawShell(); }, pickc:(v, b) => pickCourse(b), pickh:(v, b) => pickChapter(b), theme:flipTheme, cmd:openCmd, closecmd:() => $("#cmd").close(), cmdgo:v => cmdGo(+v),
  settings:v => openSettings(v), save:openSave, closemodal:closeModal, exp:exportJson, imp:() => $("#impF").click(), rst:wipe,
  chaps:openChaps, closechaps:closeChaps,
  /* passerelle vers le Carnet */
  carnet:toCarnet, carnetnote:noteToCarnet, note:openNote
};
root.addEventListener("click", ev => {
  if (!ev.target.closest) return; const pop = $("#pop"); if (pop && !pop.contains(ev.target) && !menuFrom?.contains(ev.target)) closeMenu();
  const a = ev.target.closest('a[href^="#/"]'); if (a) { if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return; ev.preventDefault(); closeModal(); closeChaps(); return void go(a.getAttribute("href")); }
  const b = ev.target.closest("button"); if (!b || b.disabled) return; if (b.dataset.ins) return insert(b, b.dataset.ins);
  if (b.dataset.a) ACTS[b.dataset.a](b.dataset.v, b);
});
/* clic en dehors du module (barre de la coque) : le menu ouvert se ferme */
document.addEventListener("pointerdown", ev => { if ($("#pop") && !ev.composedPath().includes(host)) closeMenu(); });
/* clic sur le voile : la fenêtre se ferme */
["modal", "cmd", "chaps"].forEach(i => $("#" + i).addEventListener("pointerdown", ev => { if (ev.target !== ev.currentTarget) return; const r = ev.currentTarget.getBoundingClientRect(); if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) ev.currentTarget.close(); }));

function pick(i) {
  const st = curSt(); if (S.exam) { if (st.sel === i) delete st.sel; else st.sel = i; } else { if (st.done) return; st.sel = i; }
  refresh(); $(`[data-a="opt"][data-v="${i}"]`)?.focus({ preventScroll:true });
}
/* symboles et aperçu de lecture */
root.addEventListener("pointerdown", ev => { if (ev.target.closest?.("[data-ins]")) ev.preventDefault(); });
root.addEventListener("focusin", ev => { if (ev.target.matches?.("input[data-f]")) { lastIn = ev.target; preview(ev.target); } });
function insert(b, s) {
  const part = b.closest(".part"), el = lastIn && part.contains(lastIn) && lastIn.isConnected ? lastIn : $("input[data-f]", part); if (!el) return;
  el.focus(); const a = el.selectionStart ?? el.value.length, z = el.selectionEnd ?? a; el.setRangeText(s, a, z, "end"); el.dispatchEvent(new Event("input", { bubbles:true }));
}
function preview(el) { const o = $(".pv", el.closest(".part") || root); if (!o) return; const v = el.value.trim(); if (!v || /^[-−+]?[\d.,\s]+$/.test(v)) return o.innerHTML = ""; const h = showX(v); o.innerHTML = h ? `Lu\u00a0: ${h}` : `<span>Expression incomplète</span>`; }
const touched = t => { const b = t.closest?.("#qbox"); if (b) b._h = null; }; // la question affichée a été modifiée à la main
const later = (t, f, ms) => { clearTimeout(t._t); t._t = setTimeout(f, ms); };
root.addEventListener("input", ev => {
  const t = ev.target, d = t.dataset; touched(t);
  if (d.f != null && t.tagName === "INPUT") { setVal(curSt(), curQ(), t); preview(t); if (S.exam) save(); }
  else if ("txt" in d) { curSt().txt = t.value; if (S.exam) save(); }
  else if (d.note) { if (t.value) S.notes[d.note] = t.value; else delete S.notes[d.note]; save(); }
  else if (d.wrong) { const e = S.nb[d.wrong]; if (e) { e.wrong = { txt:t.value }; save(); } }
  else if (t.id === "synQ") { Y.q = t.value; later(t, drawSynL, 130); }
  else if (t.id === "formQ") { C.q = t.value; later(t, () => { $("#formL").innerHTML = viewForm(C.v); }, 160); }
  else if (t.id === "nbQ") { N.q = t.value; N.max = 40; later(t, () => { drawNbF(); drawNbL(); }, 140); }
  else if (t.id === "cmdQ") drawCmd(t.value);
});
root.addEventListener("change", ev => {
  const t = ev.target, d = t.dataset; touched(t);
  if (d.f != null && t.tagName === "SELECT") { (curSt().vals ||= [])[+d.f] = t.value; if (S.exam) save(); }
  else if (d.ck != null && !S.exam && inRun()) (curSt().ck ||= [])[+d.ck] = t.checked;
  else if (d.nf) { N[d.nf] = t.value; N.max = 40; keepFocus(() => { drawNbF(); drawNbL(); }); }
  else if (t.id === "fTh" || t.id === "fTy") { t.id === "fTh" ? T.th = t.value : T.ty = t.value; rebuild(); again(); }
  else if (t.id === "synHide") { Y.hide = t.checked; drawSynL(); } else if (t.id === "synHy") { Y.hy = t.checked; drawSynL(); }
  else if (t.id === "impF") { if (t.files[0]) importJson(t.files[0]); t.value = ""; }
  else if (t.form?.id === "setup") { const n = t.name, v = t.value; readSetup(); drawSetup(); ($(`#setup [name="${n}"][value="${v}"]`) || $(`#setup [name="${n}"]`))?.focus({ preventScroll:true }); }
});
root.addEventListener("submit", ev => { ev.preventDefault(); if (ev.target.id === "setup") { readSetup(); startExam(); } else if (ev.target.method === "dialog") ev.target.closest("dialog").close(); });

/* ----- clavier ----- */
document.addEventListener("keydown", ev => {
  if (!shell.keys()) return; // le Carnet est affiché, ou une fenêtre de la coque est ouverte
  const t = ev.composedPath()[0], k = ev.key;
  if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey && k.toLowerCase() === "k") { ev.preventDefault(); return $("#cmd").open ? $("#cmd").close() : openCmd(); }
  if ($("#cmd").open) { if (k === "ArrowDown" || k === "ArrowUp") { ev.preventDefault(); cmdMove(k === "ArrowDown" ? 1 : -1); } else if (k === "Enter" && t.id === "cmdQ") { ev.preventDefault(); cmdGo(); } return; }
  if (ev.ctrlKey || ev.metaKey || ev.altKey || $("#dlg").open || $("#modal").open || $("#chaps").open || $("#pop")) return;
  if (k === "Escape") { if (dismiss()) ev.preventDefault(); return; }
  if (t.closest?.(".cal-g") && /^(Arrow|Home|End|Page)/.test(k)) { const n = { ArrowLeft:-1, ArrowRight:1, ArrowUp:-7, ArrowDown:7 }[k], d = K.d, w = (dOf(d).getDay() + 6) % 7; ev.preventDefault(); return pickDay(n ? addD(d, n) : k === "Home" ? addD(d, -w) : k === "End" ? addD(d, 6 - w) : mShift(d.slice(0, 7), k === "PageUp" ? -1 : 1) + "-01", true); }
  const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) && t.type !== "checkbox", btn = t.closest?.("button,summary,a");
  if (tab === "form" && C.v === "cards" && !typing) {
    if ((k === " " || k === "Enter") && !btn) { ev.preventDefault(); return ACTS.flip(); } if (C.flip && (k === "1" || k === "2" || /^Digit[12]$/.test(ev.code))) { ev.preventDefault(); return nextCard(k === "1" || ev.code === "Digit1" ? "ok" : "ko"); } if (k === "ArrowRight") { ev.preventDefault(); return nextCard(""); } return;
  }
  if (!S.exam && !inRun() || !$("#qcard .pn")) return;
  if (t.dataset?.f != null && t.tagName === "INPUT" && k === "Enter") { ev.preventDefault(); const a = $$("#qcard [data-f]"), nx = a[a.indexOf(t) + 1]; return nx ? nx.focus() : S.exam ? move(1) : validate(); }
  if (typing) return; if (ev.repeat && k === "Enter") return ev.preventDefault();
  const q = curQ(), st = curSt(); if (!q || !st) return;
  if (k === "ArrowLeft" || k === "ArrowRight") { ev.preventDefault(); return move(k === "ArrowRight" ? 1 : -1); }
  if (k.toLowerCase() === "f") { ev.preventDefault(); return ACTS.pin(q.id); }
  const i = /^[1-5]$/.test(k) ? +k - 1 : /^Digit[1-5]$/.test(ev.code) && !ev.shiftKey && !/^[a-e]$/i.test(k) ? +ev.code[5] - 1 : /^[a-e]$/i.test(k) ? LET.indexOf(k.toLowerCase()) : -1;
  if (i >= 0) {
    if (q.type === "qcm" && !st.done && i < q.opts.length) { ev.preventDefault(); return pick(i); }
    if (S.exam || !st.done) return; if (selfT(q) && st.ok == null) { if (i < 2) { ev.preventDefault(); selfEval(i === 0); } return; }
    const c = Object.keys(CAUSES)[i]; if (st.ok === false && c && S.nb[q.id] && !st.unsent && !/^[a-e]$/i.test(k)) { ev.preventDefault(); setCause(q.id, c); paintCause(q.id); } return;
  }
  if (k === "Enter") {
    if (btn && t.dataset.a !== "opt") return; // le bouton actif garde son rôle
    ev.preventDefault(); if (S.exam) return move(1); if (!st.done) return validate();
    if (selfT(q) && st.ok == null) return toast(q.type === "card" ? "Dis d’abord si tu savais : 1 oui, 2 non." : "Évalue d’abord ta réponse : 1 complète, 2 incomplète."); return move(1);
  }
});

/* ===== DÉMARRAGE ===== */
/* police sans parenthèses extensibles (certains téléphones) : les délimiteurs des matrices sont dessinés en CSS */
const fenceTest = () => { const d = document.createElement("div"); d.style.cssText = "position:absolute;visibility:hidden"; d.innerHTML = fx("$mat(1;2;3;4)$"); root.append(d); const h = s => $(s, d).getBoundingClientRect().height; if (h("mo") < h("mtable") * .7) host.classList.add("nofence"); d.remove(); };
S.theme = shell.getTheme(); // le thème de la coque fait foi
if (S.exam) { sc = S.exam.sc; tab = "exam"; } else if (location.hash.startsWith("#/")) [sc, tab] = parseHash();
render({ focus:false }); startTicker(); (window.requestIdleCallback || (f => setTimeout(f, 200)))(fenceTest, { timeout:1500 });
if (migrated) { commit("load"); toast(migrated === "m2" ? "Ta progression du chapitre 2 de micro a été reprise." : Object.keys(S.nb).length ? "Ta progression est là. Tes fiches du Cahier Rouge sont maintenant planifiées, dix par jour." : "Ta progression a été reprise.", { ic:"check", ms:7000 }); }

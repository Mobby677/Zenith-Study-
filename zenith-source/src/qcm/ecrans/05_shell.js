/* ===== NAVIGATION ET CADRE DE L’APPLICATION =====
   Adresses : #/ · #/cahier · #/calendrier · #/examen · #/matieres · #/session · #/micro · #/m2/train · #/micro/syn · #/tout/form */
const TABS = {
  plan:{ t:"Chapitres", ic:"lib" }, train:{ t:"Entraînement", ic:"quiz" }, carnet:{ t:"Cahier Rouge", ic:"book" },
  prof:{ t:"Dans la peau du Professeur", ic:"prof" }, syn:{ t:"Synthèse", ic:"doc" }, form:{ t:"Notions et formules", ic:"formula" }
};
const VIEWS = { home:"Focus", mat:"Matières", cal:"Calendrier des J", exam:"Examen blanc", session:"Session" };
const ALIAS = { "":["", "home"], matieres:["", "mat"], cahier:["", "carnet"], calendrier:["", "cal"], examen:["", "exam"], session:["", "session"] };
const DRAW = {}; // rempli par chaque écran : DRAW.home = fonction de dessin
const formT = () => courseOf()?.defs ? "Notions et définitions" : TABS.form.t;
const tabT = t => t === "form" ? formT() : TABS[t]?.t || VIEWS[t];

function hashOf(s = sc, t = tab) {
  if (t === "home") return "#/"; if (t === "mat") return "#/matieres"; if (t === "cal") return "#/calendrier"; if (t === "session") return "#/session";
  if (t === "exam") return s ? `#/${s}/examen` : "#/examen"; if (t === "carnet" && !s) return "#/cahier"; if (t === "plan") return `#/${s}`;
  return `#/${s || "tout"}/${t}`;
}
function parseHash(h = location.hash) {
  let a = "", b = ""; try { [, a = "", b = ""] = decodeURIComponent(h).split("/"); } catch (e) { return ["", "home"]; }
  if (!b && ALIAS[a]) return ALIAS[a]; if (a !== "tout" && !CO[a] && !CH[a]) return ["", "home"];
  const s = a === "tout" ? "" : a; if (b === "examen") return [s, "exam"]; if (!b) return [s, CO[s] ? "plan" : "train"];
  return [s, TABS[b] && (b !== "plan" || CO[s]) ? b : "train"];
}
const LOCKED = "Termine ou abandonne d’abord l’examen blanc.";
function nav(s, t, o = {}) {
  if (S.exam && !(t === "exam" && s === S.exam.sc)) { toast(LOCKED, { ic:"lock" }); return false; }
  hideTip(); closeMenu(); sc = s; tab = t; if (location.hash !== hashOf()) location.hash = hashOf(); render(o); return true;
}
const go = h => { const [s, t] = parseHash(h); return nav(s, t); };
addEventListener("hashchange", () => {
  if (!location.hash.startsWith("#/")) return; // adresse du Carnet : elle ne concerne pas ce module
  const [s, t] = parseHash(); if (s === sc && t === tab) return;
  if (S.exam) { history.replaceState(null, "", hashOf()); return toast(LOCKED, { ic:"lock" }); }
  sc = s; tab = t; closeModal(); render();
});

function render(o = {}) {
  const v = $("#view"), c = courseOf(); fresh = !o.stay; mark();
  if (tab === "session" && !T.list.length) { sc = ""; tab = "home"; if (shell.visible()) history.replaceState(null, "", "#/"); mark(); }
  v.innerHTML = TABS[tab] ? pageHead() + `<div id="pane"></div>` : `<div id="pane"></div>`;
  hideSent();
  DRAW[tab](o); drawShell(); settle(); near($(".tabs"), $(".tabs [aria-current]"));
  baseTitle = TABS[tab] ? `${tabT(tab)}, ${CH[sc] ? `${c.short} ch. ${CH[sc].n}` : scName()}` : VIEWS[tab]; paintTitle();
  if (o.stay) return;
  scrollTo(0, 0); shell.enter(v); if (o.focus !== false) $("#main").focus({ preventScroll:true });
}
function refreshView() { const y = scrollY; keepFocus(() => render({ stay:true })); scrollTo(0, y); }
let baseTitle = "Focus", fresh = true, lastSc = S.at?.sc || ""; // fresh : écran ouvert à l’instant ; lastSc : dernier cours ou chapitre consulté
const mark = () => { host.dataset.tab = tab; host.classList.toggle("in-exam", !!S.exam); if (TABS[tab] && (sc || tab !== "carnet")) lastSc = sc; };
function paintTitle() { if (flashT) return; const p = S.pomo; shell.title(`${p?.run ? mmss(pomoLeft()) + (p.ph === "work" ? "" : " pause") + ", " : ""}${baseTitle}`); }

/* ----- en-tête d’un cours ou d’un chapitre, avec ses onglets ----- */
function pageHead() {
  const c = courseOf(), h = CH[sc], L = qsOf(), s = stats(L), nb = nbKeys().length, i = h ? c.chs.indexOf(h) : -1;
  if (tab === "carnet" && !sc) return "";
  const tabs = Object.keys(TABS).filter(t => t === "plan" ? !!CO[sc] : true);
  return `<header class="ph">
    <div class="ph-t"><div><h1${h && h.t.length > 24 ? " class=long" : ""}>${emo()}<span>${h ? tx(h.t) : c ? c.name : "Les 4 cours"}</span></h1><p>${h ? `${c.name}, chapitre ${h.n}. ` : ""}${pl(L.length, "question")}, ${pl(s.g, "réussie")}${nb ? `, ${pl(nb, "fiche")} au Cahier Rouge` : ""}${h && c.later?.[h.id] ? ` <span class="tag">${c.laterT}</span>` : ""}</p></div>
    <div class="ph-a">${h ? revChip(h.id) : ""}${h ? `<span class="join"><a class="ibtn" ${i > 0 ? `href="${hashOf(c.chs[i - 1].id, tab)}"` : 'aria-disabled="true"'} data-tip="Chapitre précédent" aria-label="Chapitre précédent">${ic("cl")}</a><a class="ibtn" ${i < c.chs.length - 1 ? `href="${hashOf(c.chs[i + 1].id, tab)}"` : 'aria-disabled="true"'} data-tip="Chapitre suivant" aria-label="Chapitre suivant">${ic("cr")}</a></span>` : c ? `<a class="btn" href="#/${sc}/examen">${ic("exam")}Examen blanc</a>` : ""}</div></div>
    ${seg(s.g, s.b, s.n)}
    <nav class="tabs" aria-label="Onglets">${tabs.map(t => `<a href="${hashOf(sc, t)}"${t === tab ? ' aria-current="page"' : ""}>${tabT(t)}${t === "carnet" && nb ? ` <span class="n">${nb}</span>` : ""}</a>`).join("")}</nav>
  </header>`;
}
/* méthode des J du chapitre : départ, prochaine révision, ou terminé */
function revChip(h) {
  const r = S.rev[h];
  if (!r) return `<button type="button" class="btn" data-a="revstart" data-v="${h}" data-tip="Planifie ses révisions à ${steps().map(j => "J+" + j).join(", ")}">${ic("calcheck")}J’ai étudié ce chapitre</button>`;
  if (revOver(h)) return `<button type="button" class="btn ghost" data-a="revmenu" data-v="${h}" aria-haspopup="menu">${r.done ? ic("award", "ok") : ic("cal")}${cap(revOver(h))}${ic("cd", "s")}</button>`;
  const due = r.due <= dk();
  return `${due ? `<button type="button" class="btn amb" data-a="revdone" data-v="${h}">${ic("check")}Révision ${stepName(r.step)} faite</button>` : ""}<button type="button" class="btn ghost" data-a="revmenu" data-v="${h}" aria-haspopup="menu">${ic("cal")}${due ? `À faire ${dRel(r.due < dk() ? dk() : r.due)}` : `${stepName(r.step)}, ${dRel(r.due)}`}${ic("cd", "s")}</button>`;
}

/* ----- barre latérale, barre du haut, barre du bas ----- */
const treeOpen = new Set(); let treeShut = ""; // la matière affichée est dépliée, sauf si on la replie
const isOpen = c => treeOpen.has(c) || (courseOf()?.id === c && treeShut !== c);
const isAt = (s, t) => tab === t && sc === s;
/* ce que la coque affiche dans sa barre et son en-tête */
const EMO = { home:"🎯", mat:"📚", plan:"📚", train:"✏️", exam:"⏱️", carnet:"📕", cal:"📅", syn:"🧠", form:"📐", prof:"👩‍🏫" };
const emo = (t = tab) => `<span class="emoji${fresh ? " emoji-in" : ""}" aria-hidden="true">${EMO[t]}</span>`;
const status = () => ({ tab, kind:tab === "session" ? T.kind : "", exam:!!S.exam, label:tab === "session" ? "Session" : tabT(tab), sub:sc && (TABS[tab] || tab === "exam") ? CH[sc] ? chTag(CH[sc]) : CO[sc].name : "", badges:{ carnet:dueKeys().length, cal:revDue().length } });
const drawShell = () => keepFocus(paintShell);
function paintShell() {
  area("#tree").html = `<a class="t-h" href="#/matieres"${tab === "mat" ? ' aria-current="page"' : ""}>Matières</a>` + COURSES.map(c => {
    const s = stats(qsOf(c.id)), op = isOpen(c.id);
    return `<div class="t-c"><div class="t-r"><a class="ni" href="#/${c.id}"${isAt(c.id, tab) && TABS[tab] ? ' aria-current="page"' : ""}>${ic(c.id)}<span>${c.name}</span><small>${Math.round(s.g / s.n * 100)}\u00a0%</small></a><button type="button" class="ibtn xs" data-a="tree" data-v="${c.id}" aria-expanded="${op}" aria-label="Chapitres de ${c.name}">${ic("cd")}</button></div>
      ${op ? `<ul>${c.chs.map(k => { const z = stats(k.Q); return `<li><a href="${hashOf(k.id, TABS[tab] && tab !== "plan" ? tab : "train")}"${sc === k.id ? ' aria-current="page"' : ""}><i>${k.n}</i><span>${tx(k.t)}</span>${z.g === z.n ? ic("check", "ok") : ""}</a></li>`; }).join("")}</ul>` : ""}</div>`;
  }).join("");
  const c = courseOf(), h = CH[sc];
  area("#crumb").html = TABS[tab] && !(tab === "carnet" && !sc) ? `<button type="button" class="cb${c ? " c1" : ""}" data-a="pickc" aria-haspopup="menu">${ic(c ? c.id : "lib")}<span>${c ? c.name : "Les 4 cours"}</span>${ic("cd", "s")}</button>${c ? `<span class="sl">/</span><button type="button" class="cb" data-a="pickh" aria-haspopup="menu">${ic(c.id, "m-only")}<span class="d-only">${h ? `Chapitre ${h.n}` : "Tous les chapitres"}</span><span class="m-only">${h ? chTag(h) : c.short}</span>${ic("cd", "s")}</button>` : ""}` : `<span class="cb on">${ic(tab === "home" ? "focus" : tab === "cal" ? "cal" : tab === "exam" ? "exam" : tab === "mat" ? "lib" : "book")}${tab === "cal" || tab === "session" ? `<span class="d-only">${tab === "cal" ? VIEWS.cal : esc(T.title || "Session")}</span><span class="m-only">${tab === "cal" ? "Calendrier" : T.kind === "nb" ? "Révision" : "Série"}</span>` : `<span>${tab === "carnet" ? "Cahier Rouge" : VIEWS[tab]}</span>`}</span>`;
  shell.changed(status());
  const dark = shell.dark();
  area("#tools").html = `<button type="button" class="ibtn t-s" data-a="cmd" aria-label="Rechercher" data-tip="Rechercher">${ic("search")}</button><span id="mpomo"></span><button type="button" class="ibtn" data-a="note" aria-label="Écrire une note pour le Carnet" data-tip="Note pour le Carnet">${ic("note")}</button><button type="button" class="ibtn t-x" data-a="sound" aria-pressed="${S.set.sound}" aria-label="Sons du Pomodoro" data-tip="${S.set.sound ? "Couper les sons" : "Activer les sons"}">${ic(S.set.sound ? "sound" : "mute")}</button><button type="button" class="ibtn t-x" data-a="theme" aria-label="${dark ? "Mode clair" : "Mode sombre"}" data-tip="${dark ? "Mode clair" : "Mode sombre"}">${ic(dark ? "sun" : "moon")}</button>`;
  drawMini();
}
subs.add(why => { if (why === "sync") {
  applyTheme(); const was = host.classList.contains("in-exam"); // un examen lancé ou terminé dans un autre onglet
  if (S.exam && (tab !== "exam" || sc !== S.exam.sc)) { sc = S.exam.sc; tab = "exam"; if (shell.visible()) history.replaceState(null, "", hashOf()); return render({ focus:false }); } if (was && !S.exam) { E.view = S.past ? "result" : "setup"; return render({ stay:true }); }
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(root.activeElement?.tagName) && $("#main").contains(root.activeElement)) drawShell(); else refreshView(); } else drawShell(); });

/* menus du fil d’Ariane */
const pickCourse = b => openMenu(b, [{ t:"Les 4 cours", ic:"lib", on:!sc, act:() => nav("", tab === "plan" ? "train" : tab) }, { sep:true }, ...COURSES.map(c => ({ t:c.name, ic:c.id, on:courseOf()?.id === c.id, act:() => nav(c.id, tab) }))]);
const pickChapter = b => { const c = courseOf(), lone = !$("#crumb .c1").offsetWidth; openMenu(b, // sur téléphone, ce menu change aussi de matière
  [{ t:"Tous les chapitres", on:sc === c.id, act:() => nav(c.id, tab) }, { sep:true }, ...c.chs.map(k => ({ h:`${k.n}. ${tx(k.t)}`, d:c.later?.[k.id] ? c.laterT : "", on:sc === k.id, act:() => nav(k.id, tab === "plan" ? "train" : tab) })),
    ...(lone ? [{ sep:"Autre matière" }, ...COURSES.filter(k => k !== c).map(k => ({ t:k.name, ic:k.id, act:() => nav(k.id, tab) })), { t:"Les 4 cours", ic:"lib", act:() => nav("", tab === "plan" ? "train" : tab) }] : [])], { c:"wide" }); };

/* ----- thème : la coque l’applique aux deux modules ; null suit l’appareil ----- */
const applyTheme = () => shell.setTheme(S.theme);

/* ===== RECHERCHE ET COMMANDES (Ctrl K) : écrans, actions, chapitres, synthèse, notions, questions ===== */
const Q = { L:[], i:0, ix:null };
function openSyn(k) { // ouvre un point de synthèse précis
  Y.q = ""; Y.hy = false; nav(QCH[k].id, "syn"); const d = $(`#synL [data-syn="${k}"]`); if (!d) return;
  fillLazy(d); d.open = true; d.classList.add("hit"); setTimeout(() => d.classList.remove("hit"), 1600); $("summary", d).focus({ preventScroll:true }); d.scrollIntoView({ block:d.getBoundingClientRect().height > innerHeight - 216 ? "start" : "center" });
}
const openFx = (c, t) => { C.q = t; nav(c, "form", { v:"fx" }); };
const resume = () => { const a = S.at; if (!a) return; T.sc = null; nav(a.sc, "train"); };
function cmdIndex() { // construit une seule fois, à la première ouverture
  if (Q.ix) return Q.ix; const L = [], add = (g, t, d, i, act, k = "", h = "") => L.push({ g, t, d, ic:i, act, h, a:norm(t), k:norm(`${t} ${d} ${k}`) });
  CHS.forEach(c => { const co = CO[c.course], p = plain(c.t); add("Chapitres", `${c.n}. ${p}`, co.name, co.id, () => nav(c.id, "train"), `${co.short} ch ${c.n} chapitre ${c.n}`, `${c.n}. ${tx(c.t)}`); });
  CHS.forEach(c => synKeys(c).forEach(k => { const i = itemOf(k); add("Synthèse", plain(i.h), chTag(c), "doc", () => openSyn(k), plain(i.sec), tx(i.h)); }));
  CHS.forEach(c => c.FORMULAS.forEach(f => add("Notions et formules", plain(f[0]), chTag(c), "formula", () => openFx(c.id, plain(f[0])), plain(f[1]), tx(f[0]))));
  QS.forEach(q => { const c = QCH[q.id]; add("Questions", plain(q.q), `${chTag(c)}, ${plain(label(q))}`, "quiz", () => openQ(q.id), SRC[q.src], snip(q)); });
  return Q.ix = L;
}
function cmdActs() {
  const due = dueKeys().length, p = S.pomo, dark = shell.dark(), g = "Actions", nx = nextStep(dayTasks()), at = S.at && byId[S.at.id];
  const A = [nx && nx.k !== "blocs" && { t:nx.t, d:"Prochaine étape de ta journée", ic:"focus", act:() => runTask(nx.k) }, due && nx?.k !== "nb" && { t:`Réviser ${due > LOT ? `une série de ${LOT} fiches` : due > 1 ? `les ${due} fiches du jour` : "la fiche du jour"}`, d:"Cahier Rouge", ic:"again", act:() => reviewDue() }, { t:p?.run ? "Mettre le Pomodoro en pause" : "Démarrer le Pomodoro", d:mmss(pomoLeft()), ic:p?.run ? "pause" : "play", act:pomoToggle }, at && { t:"Reprendre où j’en étais", d:`${scName(S.at.sc)}, ${plain(label(at))}`, ic:"enter", act:resume },
    { t:"Modifier le programme du jour", d:"Choisir deux matières", ic:"tune", act:() => openPlan(dk()) }, { t:dark ? "Passer en mode clair" : "Passer en mode sombre", d:"Apparence", ic:dark ? "sun" : "moon", act:flipTheme }, { t:"Exporter ma progression", d:"Sauvegarde JSON", ic:"down", act:exportJson }, { t:"Importer une sauvegarde", d:"Sauvegarde JSON", ic:"up", act:() => $("#impF").click() }, { t:"Dates d’examen", d:"Réglages", ic:"flag", act:() => openSettings("dates") }, { t:"Réglages", d:"Pomodoro, objectifs, intervalles", ic:"tune", act:() => openSettings() }].filter(Boolean);
  const N0 = [["Focus", "#/", "focus"], ["Cahier Rouge", "#/cahier", "book"], ["Calendrier des J", "#/calendrier", "cal"], ["Examen blanc", "#/examen", "exam"], ["Matières", "#/matieres", "lib"], ...COURSES.flatMap(c => [[c.name, `#/${c.id}`, c.id], [`Examen blanc de ${c.name}`, `#/${c.id}/examen`, "exam"]])];
  return [...A.map(x => ({ g, ...x })), ...N0.map(([t, h, i]) => ({ g:"Aller à", t, d:"", ic:i, act:() => go(h) })), ...shell.carnetTabs().map(t => ({ g:"Carnet", t:t.label, d:"Module Carnet", ic:"carnet", act:() => shell.openCarnet(null, t.id) }))].map(x => ({ ...x, a:norm(x.t), k:norm(`${x.t} ${x.d}`) }));
}
function openCmd() {
  if (S.exam) return toast(LOCKED, { ic:"lock" }); closeMenu(); closeModal(); const d = $("#cmd"); if (d.open) return;
  d.innerHTML = `<div class="cmd-h">${ic("search")}<input type="text" id="cmdQ" role="combobox" aria-expanded="true" aria-controls="cmdL" aria-autocomplete="list" autocomplete="off" spellcheck="false" placeholder="Chapitre, notion, question ou action" aria-label="Rechercher"><button type="button" class="ibtn sm" data-a="closecmd" aria-label="Fermer">${ic("x")}</button></div><div class="cmd-l" id="cmdL" role="listbox" aria-label="Résultats"></div><p class="cmd-f"><span><kbd>↑</kbd> <kbd>↓</kbd> choisir</span><span><kbd>Entrée</kbd> ouvrir</span><span><kbd>Échap</kbd> fermer</span></p>`;
  d.showModal(); drawCmd(""); $("#cmdQ").focus();
}
function drawCmd(v) {
  const w = norm(v).trim().split(/\s+/).filter(Boolean), A = cmdActs(); let L;
  if (!w.length) L = [...A.filter(x => x.g === "Actions").slice(0, 4), ...A.filter(x => x.g === "Aller à").slice(0, 5)];
  else {
    const rank = x => { let s = 0; for (const t of w) { const i = x.a.indexOf(t); if (i < 0) { if (!x.k.includes(t)) return 0; s += 1; } else s += i === 0 ? 6 : /[^a-z0-9]/.test(x.a[i - 1]) ? 4 : 2; } return s / w.length; }, MAX = { "Aller à":4, Actions:3, Chapitres:6, "Synthèse":6, "Notions et formules":5, Questions:8, Carnet:4 };
    const G = {}; [...A, ...cmdIndex()].forEach((x, n) => { const s = rank(x); if (s) (G[x.g] ||= []).push([s, n, x]); });
    L = Object.entries(G).map(([g, l]) => { l.sort((a, b) => b[0] - a[0] || a[1] - b[1]); return [l[0][0], g, l.slice(0, MAX[g]).map(x => x[2])]; }).sort((a, b) => b[0] - a[0] || Object.keys(MAX).indexOf(a[1]) - Object.keys(MAX).indexOf(b[1])).flatMap(x => x[2]);
  }
  Q.L = L; Q.i = 0; let g = "";
  $("#cmdL").innerHTML = L.map((x, i) => `${x.g !== g ? `<p role="presentation">${w.length || x.g !== "Actions" ? (g = x.g) : (g = x.g, "Pour commencer")}</p>` : ""}<button type="button" role="option" id="co${i}" data-a="cmdgo" data-v="${i}" tabindex="-1" aria-selected="${!i}">${ic(x.ic)}<span class="snip">${x.h || esc(x.t)}</span><small>${esc(x.d)}</small></button>`).join("") || empty("search", `Rien pour « ${esc(v)} »`, "Essaie un mot plus court, ou le nom d’un chapitre.");
  $("#cmdQ").setAttribute("aria-activedescendant", L.length ? "co0" : ""); $("#cmdL").scrollTop = 0;
}
function cmdMove(d) { const n = Q.L.length; if (!n) return; Q.i = (Q.i + d + n) % n; $$("#cmdL [role=option]").forEach((b, i) => b.setAttribute("aria-selected", i === Q.i)); $("#cmdQ").setAttribute("aria-activedescendant", "co" + Q.i); $("#co" + Q.i).scrollIntoView({ block:"nearest" }); }
function cmdGo(i = Q.i) { const x = Q.L[i]; if (!x) return; $("#cmd").close(); x.act(); }

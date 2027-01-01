/* ===== CAHIER ROUGE : la vue =====
   N : filtres affichés. Chaque compteur tient compte des autres filtres déjà choisis. */
const N = { sc:null, c:"", cs:"", st:"", o:"all", q:"", sort:"due", max:40, fo:false, open:new Set() }; // fo : listes de filtres ouvertes, sur téléphone
const ORI = { all:["Toutes les origines", () => true], auto:["Erreurs auto", e => e.auto], man:["Épinglées manuellement", e => e.man] };
const SORTS = { due:"Par échéance", new:"Plus récentes d’abord", ch:"Par chapitre" };
const chOrd = k => CHS.indexOf(QCH[k]), byCh = (a, b) => chOrd(a) - chOrd(b) || (itemOf(a).i ?? 999) - (itemOf(b).i ?? 999) || (a < b ? -1 : 1);
const _nx = new Map(), nbIx = k => { if (!_nx.has(k)) { const q = itemOf(k); _nx.set(k, norm(plain([q.h, q.q, q.sol, q.reflex, q.ref, q.session].filter(Boolean).join(" ")))); } return _nx.get(k) + " " + norm(S.notes[k] || ""); };
function nbFiltered(skip = "") {
  const w = norm(N.q).split(/\s+/).filter(Boolean);
  return nbKeys().filter(k => {
    const e = S.nb[k];
    return (skip === "c" || !N.c || inSc(k, N.c)) && (skip === "cs" || !N.cs || (N.cs === "?" ? e.auto && !e.cause : e.cause === N.cs)) && (skip === "st" || !N.st || stOf(e) === N.st) && (skip === "o" || ORI[N.o][1](e)) && (!w.length || w.every(x => nbIx(k).includes(x)));
  });
}
const nbSorted = () => nbFiltered().sort(N.sort === "ch" ? byCh : N.sort === "new" ? (a, b) => S.nb[b].ts - S.nb[a].ts : (a, b) => { const r = k => { const c = QCH[k].course; return S.nb[k].done ? 3 : !live(c) ? 2 : inTime(S.nb[k], c) ? 0 : 1; }; return r(a) - r(b) || byDue(a, b); });
const nbActive = () => N.c || N.cs || N.st || N.o !== "all" || N.q;

DRAW.carnet = () => {
  if (N.sc !== sc) { Object.assign(N, { sc, c:"", cs:"", st:"", o:"all", q:"", max:40, fo:false }); N.open.clear(); }
  const all = nbKeys(), due = dueKeys(sc), nx = nextDue(sc), tot = nbKeys("").length;
  const hd = sc ? "" : `<header class="ph"><div class="ph-t"><div><h1>${emo()}<span>Cahier Rouge</span></h1><p>${all.length ? `${pl(all.length, "fiche")} des 4 cours. Chacune revient jusqu’à ce que tu la maîtrises.` : "Tes erreurs, rangées et planifiées pour toi."}</p></div></div></header>`;
  if (!all.length) {
    $("#pane").innerHTML = hd + `<section class="card">${empty("book", sc && tot ? "Aucune fiche pour cette partie" : "Ton Cahier Rouge est vide", S.set.auto ? "Quand tu rates une question, elle arrive ici toute seule avec ta réponse, la correction et sa date de révision. Tu peux aussi épingler une question réussie avec la touche F." : "L’envoi automatique est désactivé dans les réglages. Après une erreur, utilise le bouton « Envoyer dans le Cahier Rouge ».", `<a class="btn pri" href="${sc ? hashOf(sc, "train") : "#/matieres"}">${sc ? "S’entraîner" : "Choisir un chapitre"}</a>${sc && tot ? `<a class="btn" href="#/cahier">Voir les ${pl(tot, "fiche")} des 4 cours</a>` : ""}`)}</section>`; return;
  }
  const n = k => all.filter(x => stOf(S.nb[x]) === k).length, S3 = { ko:n("ko"), go:n("go"), ok:n("ok") };
  const er = all.filter(k => S.nb[k].auto), cz = Object.keys(CAUSES).map(c => [c, er.filter(k => S.nb[k].cause === c).length]).sort((a, b) => b[1] - a[1]), no = er.filter(k => !S.nb[k].cause).length, mx = Math.max(1, ...cz.map(x => x[1]));
  $("#pane").innerHTML = `${hd}<div class="nbtop">
    <section class="card" aria-labelledby="nbT"><h2 id="nbT">${due.length ? `${pl(due.length, "fiche")} à revoir aujourd’hui` : "Rien à revoir aujourd’hui"}</h2><p class="info">${due.length ? `${lotTxt(due)} Une fiche réussie passe à l’échéance suivante, une fiche ratée repart à ${stepName(0)}.` : nx ? `Prochaine échéance\u00a0: ${dRel(nx.d)}, ${pl(nx.n, "fiche")}.` : `${restMsg(all)} Continue à t’entraîner pour en trouver d’autres.`}</p>
      <div class="row">${due.length ? `<button type="button" class="btn pri lg" data-a="review" data-v="${sc}">${ic("again")}Réviser maintenant</button>` : ""}<button type="button" class="btn${due.length ? "" : " pri"} lg" id="nbTrain" data-a="nbtrain">S’entraîner uniquement sur mon Cahier Rouge</button></div>
      <div class="stat3"><span class="seg3" role="img" aria-label="${S3.ko} à retravailler, ${S3.go} en cours, ${S3.ok} maîtrisées">${["ko", "go", "ok"].map(k => S3[k] ? `<i class="${k}" style="flex-grow:${S3[k]}"></i>` : "").join("")}</span><p class="leg"><span><i class="rd"></i>${S3.ko} à retravailler</span><span><i class="go"></i>${S3.go} en cours</span><span><i class="ok"></i>${pl(S3.ok, "maîtrisée")}</span></p></div></section>
    <section class="card" aria-labelledby="nbC"><h2 id="nbC">Pourquoi tu te trompes</h2>${er.length ? `<ul class="cz">${cz.map(([c, v]) => `<li><button type="button" data-a="nbcause" data-v="${c}" aria-pressed="${N.cs === c}"${v || N.cs === c ? "" : " disabled"}>${ic(CAUSES[c].ic)}<span>${CAUSES[c].t}</span><i class="hb2"><i style="width:${v / mx * 100}%"></i></i><b class="num">${v}</b></button></li>`).join("")}</ul><p class="note">${cz[0][1] > 1 && cz[0][1] > cz[1][1] ? `${CAUSES[cz[0][0]].tip}` : "Note la cause de chaque erreur\u00a0: c’est elle qui te dit quoi changer."}${no ? ` <button type="button" class="lnk" data-a="nbcause" data-v="?">${pl(no, "cause")} à préciser</button>` : ""}</p>` : `<p class="info">Tes fiches sont toutes épinglées à la main. Les causes apparaissent dès ta première erreur.</p>`}</section>
  </div>
  <div class="nbbar"><div class="bar"><div class="chips" role="group" aria-label="Statut" id="nbSt"></div><button type="button" class="btn" id="nbPdf" data-a="print">${ic("print")}Exporter en PDF</button></div>
    <div class="row"><label class="srch">${ic("search")}<input type="search" id="nbQ" value="${esc(N.q)}" placeholder="Chercher une fiche" aria-label="Chercher une fiche"></label><button type="button" class="btn" id="nbFo" data-a="nbfo" aria-expanded="${N.fo}" aria-controls="nbSel"></button><span id="nbSel" class="row"></span></div></div>
  <div id="nbL"></div>`;
  drawNbF(); drawNbL();
};
function drawNbF() { // statuts et listes déroulantes, avec leurs compteurs
  const L = nbFiltered("st"), cnt = (f, ok) => nbFiltered(f).filter(ok).length, co = CO[sc], one = CH[sc], on = !!N.c + !!N.cs + (N.o !== "all"), fo = $("#nbFo");
  fo.classList.toggle("on", on > 0); fo.innerHTML = `${ic("tune")}Filtrer${on ? ` <b class="num">${on}</b>` : ""}`;
  $("#nbSt").innerHTML = [["", "Tous les statuts", L.length], ...Object.entries(STAT).map(([k, s]) => [k, s.t, L.filter(x => stOf(S.nb[x]) === k).length])].map(([k, t, n]) => `<button type="button" class="chip" data-a="nbst" data-v="${k}" aria-pressed="${N.st === k}">${k ? `<i class="d ${STAT[k].c}"></i>` : ""}${t} <span>${n}</span></button>`).join("");
  const opt = (v, t, n, cur) => `<option value="${v}"${v === cur ? " selected" : ""}${n || v === cur || v === "" || v === "all" ? "" : " disabled"}>${esc(t)}${n == null ? "" : ` (${n})`}</option>`;
  $("#nbSel").innerHTML = `${one ? "" : `<select data-nf="c" aria-label="${co ? "Chapitre" : "Matière"}">${opt("", co ? "Tous les chapitres" : "Toutes les matières", null, N.c)}${(co ? co.chs : COURSES).map(c => opt(c.id, co ? `${c.n}. ${plain(c.t)}` : c.name, cnt("c", k => inSc(k, c.id)), N.c)).join("")}</select>`}
    <select data-nf="cs" aria-label="Cause de l’erreur">${opt("", "Toutes les causes", null, N.cs)}${Object.entries(CAUSES).map(([k, c]) => opt(k, c.t, cnt("cs", x => S.nb[x].cause === k), N.cs)).join("")}${opt("?", "Cause à préciser", cnt("cs", x => S.nb[x].auto && !S.nb[x].cause), N.cs)}</select>
    <select data-nf="o" aria-label="Origine">${Object.entries(ORI).map(([k, o]) => opt(k, k === "all" ? "Toutes les fiches" : o[0], cnt("o", x => o[1](S.nb[x])), N.o)).join("")}</select>
    <select data-nf="sort" aria-label="Ordre">${Object.entries(SORTS).map(([k, t]) => opt(k, t, null, N.sort)).join("")}</select>${on ? `<button type="button" class="btn ghost" id="nbClr" data-a="nbclear">Effacer les filtres</button>` : ""}`;
}
const nbMeta = k => { const e = S.nb[k], q = itemOf(k); return `${statPill(e)}<span class="meta">${chTag(QCH[k])}</span>${causeTag(e)}${e.man ? `<span class="meta">${ic("pin")}Épinglée</span>` : ""}<span class="meta${isDue(e) && live(QCH[k].course) ? " due" : ""}">${ic(e.done ? "award" : "cal")}${cap(dueText(e, QCH[k].course))}</span>${q.type === "card" ? `<span class="meta">${SRC[q.src]}</span>` : ""}`; };
const bare = q => q.type === "card" || (!q.qfig && !q.parts?.some(p => p.q) && !/<(table|figure|svg|ul|ol|br)/.test(q.q) && (q.q.match(/<p/g) || []).length < 2); // énoncé qui tient dans le titre
const nbItem = k => `<article class="nbc${bare(itemOf(k)) ? " bare" : ""}${N.open.has(k) ? " on" : ""}" data-id="${k}"><h3><button type="button" class="nbc-h" data-a="nbopen" data-v="${k}" aria-expanded="${N.open.has(k)}"><span class="snip">${snip(itemOf(k))}</span>${ic("cd", "s")}</button></h3><p class="nbc-m">${nbMeta(k)}</p><div class="nbc-b"><div>${N.open.has(k) ? nbBody(k) : ""}</div></div></article>`;
function drawNbL() {
  const ids = nbSorted(), t = dk(), box = $("#nbL"); let last = null, h = "";
  if (!ids.length) { box.innerHTML = `<section class="card">${empty("search", N.q ? `Rien pour « ${esc(N.q)} »` : "Aucune fiche avec ces filtres", N.q ? "Essaie un mot plus court, ou retire un filtre." : "Élargis la sélection pour retrouver tes fiches.", `<button type="button" class="btn" data-a="nbclear">Effacer les filtres</button>`)}</section>`; return; }
  const grp = k => { const e = S.nb[k]; if (N.sort === "ch") return QCH[k].id; if (N.sort === "new") return ""; return e.done ? "ok" : !live(QCH[k].course) ? "old" : !inTime(e, QCH[k].course) ? "fin" : e.due <= t ? "now" : diffD(t, e.due) <= 7 ? "wk" : "la"; };
  const G = {}; ids.forEach(k => { const g = grp(k); G[g] = (G[g] || 0) + 1; });
  const nm = { now:"À revoir aujourd’hui", wk:"Dans les 7 jours", la:"Plus tard", fin:"Plus de révision avant l’examen", old:"Examen passé", ok:"Maîtrisées" };
  ids.slice(0, N.max).forEach(k => { const g = grp(k); if (g !== last) { h += `${last === null ? "" : "</section>"}<section class="ngr">${g ? `<h2>${nm[g] || `${CO[CH[g].course].name}, chapitre ${CH[g].n}`} <span>${G[g]}</span></h2>` : ""}`; last = g; } h += nbItem(k); });
  box.innerHTML = h + "</section>" + (ids.length > N.max ? `<div class="row c"><button type="button" class="btn" data-a="nbmore">Afficher les ${ids.length - N.max} suivantes</button></div>` : "");
}
/* détail d’une fiche : énoncé, ma réponse, la bonne, l’explication, la cause, les échéances et mes notes */
const explain = q => (q.type === "calc" ? q.parts.map((p, n) => `<div class="xpt">${q.parts.length > 1 ? `<h4>${partTag(p, n).replace(/^(?!Partie)/, "Partie ")}</h4>` : ""}<div class="psol">${tx(p.sol)}${figsHtml(p.figs)}</div></div>`).join("") : "") + correction(q);
function nbBody(k) {
  const q = itemOf(k), e = S.nb[k], H = e.hist.slice(-8);
  return `${bare(q) ? "" : `<div class="enonce">${tx(q.q)}</div>${figsHtml(q.qfig)}${q.parts?.some(p => p.q) ? `<div class="enonce">${q.parts.map(p => p.q ? `<p>${tx(p.q)}</p>` : "").join("")}</div>` : ""}`}
  <div class="duo">${e.auto ? `<section class="bx rd"><h4>Ma réponse</h4>${wrongHtml(q, e.wrong)}</section>` : ""}<section class="bx gn"><h4>La bonne réponse</h4>${rightHtml(q)}</section></div>
  ${q.type === "card" ? "" : `<details class="lz xpl" data-xpl="${k}"><summary>${ic("cd", "s")}Explication détaillée</summary><div class="lzb"></div></details>`}
  ${e.auto ? causesHtml(k) : ""}
  <div class="tl-w"><h4>Méthode des J</h4>${timeline(e, -1, QCH[k].course)}${H.length ? `<p class="tries">${H.map(([t, ok]) => `<span class="${ok ? "ok" : "ko"}">${ic(ok ? "check" : "x")}<span class="vh">${ok ? "réussie" : "ratée"}</span>${dMid(dk(t)).replace(/^\S+ /, "")}</span>`).join("")}</p>` : ""}</div>
  <label class="fl-in">Mes notes<textarea data-note="${k}" rows="2" placeholder="Pourquoi cette erreur, comment m’en souvenir…">${esc(S.notes[k] || "")}</textarea></label><p class="row"><button type="button" class="btn sm ghost" data-a="carnetnote" data-v="${k}">${ic("note")}Envoyer cette note au Carnet</button></p>
  <div class="acts"><button type="button" class="btn pri" data-a="one" data-v="${k}">${ic("again")}Refaire maintenant</button><a class="btn" href="#/${QCH[k].id}/syn">${ic("doc")}Relire la synthèse</a>${carnetBtn(k)}${e.done ? `<button type="button" class="btn" data-a="nbagain" data-v="${k}">Remettre au programme</button>` : ""}<span class="sp"></span><button type="button" class="btn ghost" data-a="nbrm" data-v="${k}">${ic("trash")}Retirer</button></div>`;
}
function nbToggle(k, btn) {
  const a = btn.closest(".nbc"), b = $(".nbc-b>div", a), on = !N.open.has(k); btn.setAttribute("aria-expanded", on);
  if (on) { N.open.add(k); b.innerHTML = nbBody(k); a.classList.add("on"); } else { N.open.delete(k); a.classList.remove("on"); setTimeout(() => { if (!N.open.has(k)) b.innerHTML = ""; }, 240); }
}
function nbRemove(k) {
  const prev = clone(S.nb[k]); delete S.nb[k]; N.open.delete(k); commit("nb"); refreshView(); $("#main").focus({ preventScroll:true });
  toast("Fiche retirée. Tes notes restent enregistrées si elle revient.", { act:["Annuler", () => { restore(k, prev); refreshView(); }] });
}
/* après un changement de cause : seules les parties concernées sont redessinées */
function paintCause(k, c) {
  $$(`.causes[data-k="${k}"]`).forEach(b => { const t = document.createElement("div"); t.innerHTML = causesHtml(k, "keys" in b.dataset); b.replaceWith(t.firstElementChild); });
  $$(`.nbc[data-id="${k}"] .nbc-m`).forEach(m => { m.innerHTML = nbMeta(k); }); if (c && tab === "carnet") drawNbF();
}

/* ----- PDF : une mise en page prévue pour le papier, à partir de la sélection affichée ----- */
function buildPrint() {
  const ids = nbFiltered().sort(byCh), sel = [N.st && STAT[N.st].t.toLowerCase(), CAUSES[N.cs]?.t.toLowerCase(), N.o !== "all" && ORI[N.o][0].toLowerCase()].filter(Boolean); let last = null, n = 0;
  $("#print").innerHTML = `<h1>Cahier Rouge</h1><p>${esc(scName(N.c || sc))}. ${pl(ids.length, "fiche")}${sel.length ? ` (${sel.join(", ")})` : ""}, ${dLong(dk())} ${dOf(dk()).getFullYear()}.</p>${ids.map(k => {
    const c = QCH[k], e = S.nb[k], q = itemOf(k), hd = c !== last ? `<h2 class="pch">${esc(CO[c.course].name)}, chapitre ${c.n}\u00a0: ${tx(c.t)}</h2>` : ""; last = c;
    return `${hd}<section><h3>Fiche ${++n}</h3><p class="pmeta">${STAT[stOf(e)].t}${e.cause ? `. Cause\u00a0: ${CAUSES[e.cause].t.toLowerCase()}` : ""}. ${dot(cap(dueText(e, c.course)))}</p>${fullQ(q, e.auto ? `<div class="mine"><h4>Ma réponse</h4>${wrongHtml(q, e.wrong)}</div>` : "")}<div class="pnote"><b>Mes notes</b><p>${S.notes[k] ? esc(S.notes[k]).replace(/\n/g, "<br>") : ""}</p></div></section>`;
  }).join("")}`;
}
let reopen = [], oldTitle = "", printAll = false;
addEventListener("beforeprint", () => {
  if (!shell.visible()) return;
  oldTitle = document.title;
  if (tab === "carnet" && nbFiltered().length) { buildPrint(); host.classList.add("pnb"); document.title = `Cahier Rouge, ${scName(N.c || sc)}`; return; }
  if (tab === "form") { printAll = true; DRAW.form(); } reopen = $$("#pane details:not([open])"); reopen.forEach(d => { fillLazy(d); d.open = true; });
});
addEventListener("afterprint", () => {
  host.classList.remove("pnb"); $("#print").innerHTML = ""; if (oldTitle) document.title = oldTitle; oldTitle = "";
  if (printAll) { printAll = false; DRAW.form(); } reopen.forEach(d => { d.open = false; }); reopen = [];
});

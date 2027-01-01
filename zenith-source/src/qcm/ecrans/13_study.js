/* ===== CHAPITRES : page d’un cours et liste des matières ===== */
const TYP = { train:"quiz", syn:"doc", form:"cards", prof:"prof" };
const chRow = (c, k) => { const z = stats(k.Q), r = S.rev[k.id]; return `<li><a class="chr" href="#/${k.id}/train"><i class="num">${k.n}</i><span><b>${tx(k.t)}</b><small>${z.g} sur ${z.n} réussies${r ? `, ${revText(k.id)}` : ""}${c.later?.[k.id] ? ` <em class="tag">${c.laterT}</em>` : ""}</small></span>${seg(z.g, z.b, z.n)}</a><span class="chr-a">${["syn", "form", "prof"].map(t => `<a class="ibtn sm" href="#/${k.id}/${t}" aria-label="${t === "form" && c.defs ? "Notions et définitions" : TABS[t].t}, chapitre ${k.n}" data-tip="${t === "form" && c.defs ? "Notions et définitions" : TABS[t].t}">${ic(TYP[t])}</a>`).join("")}</span></li>`; };
DRAW.plan = () => {
  const c = CO[sc], x = S.dates[c.id], n = x ? diffD(dk(), x) : null, H = S.hist.filter(h => h.sc === c.id || CH[h.sc]?.course === c.id), nx = CH[suggestCh(c.id)], L = qsOf(), w = L.filter(q => S.res[q.id]?.last === "ko").length;
  $("#pane").innerHTML = `<div class="plan"><section class="card" aria-label="Chapitres"><ul class="chl">${c.chs.map(k => chRow(c, k)).join("")}</ul></section>
  <div class="side"><section class="card"><h2>Par où continuer</h2><p>Chapitre ${nx.n}\u00a0: ${tx(nx.t)}.</p><div class="row"><a class="btn pri" href="#/${nx.id}/train">${ic("quiz")}S’entraîner</a><a class="btn" href="#/${nx.id}/syn">${ic("doc")}Synthèse</a></div>${w ? `<p><button type="button" class="lnk" data-a="errs" data-v="${c.id}">Refaire ${w > 1 ? `tes ${pl(w, "erreur")}` : "ton erreur"} dans ce cours</button></p>` : ""}</section>
  <section class="card"><h2>L’examen</h2><p class="${n != null && n >= 0 ? "" : "info"}">${x ? n > 0 ? `<b>Dans ${pl(n, "jour")}</b>, le ${dLong(x)}.` : n === 0 ? "<b>C’est aujourd’hui.</b>" : `Passé le ${dLong(x)}.` : "Ajoute sa date\u00a0: tes révisions se caleront dessus."}</p><p>${tx(c.exam.d)}</p>${H.length ? `<p class="info">Meilleure note en examen blanc\u00a0: <b>${fr(Math.max(...H.map(h => h.note)), 1)}\u00a0/\u00a020</b> (${pl(H.length, "essai")}).</p>` : ""}<div class="row"><a class="btn" href="#/${c.id}/examen">${ic("exam")}Examen blanc</a><button type="button" class="btn ghost" data-a="settings" data-v="dates">${ic("flag")}${x ? "Changer la date" : "Ajouter la date"}</button></div></section>
  <details class="card know"><summary>${ic("cd", "s")}Ce que contiennent tes documents</summary><ul class="dots">${c.know.map(k => `<li>${tx(k)}</li>`).join("")}</ul></details></div></div>`;
};
DRAW.mat = () => {
  const s = stats(QS);
  $("#pane").innerHTML = `<header class="ph"><div class="ph-t"><div><h1>${emo()}<span>Matières</span></h1><p>${CHS.length} chapitres, ${fr(QS.length)} questions. ${s.d ? `${pl(s.g, "réussie")}, ${s.b} à revoir.` : "Ta progression s’enregistre toute seule dans ce navigateur."}</p></div></div>${seg(s.g, s.b, s.n)}</header>
  <div class="mats">${COURSES.map(c => { const L = qsOf(c.id), z = stats(L), an = L.filter(q => q.src === "A").length, x = S.dates[c.id], n = x ? diffD(dk(), x) : -1; return `<section class="card mat" aria-labelledby="mt-${c.id}"><div class="c-h"><span class="sq">${ic(c.id)}</span><div><h2 id="mt-${c.id}"><a href="#/${c.id}">${c.name}</a></h2><p>${pl(L.length, "question")}, ${an ? `dont ${pl(an, "annale")}` : "aucune annale dans tes documents"}</p></div>${n >= 0 ? `<span class="when${n <= 7 ? " am" : ""}"><b>${n ? "J−" + n : "aujourd’hui"}</b></span>` : ""}</div>${seg(z.g, z.b, z.n)}
    <ul class="chs">${c.chs.map(k => { const y = stats(k.Q); return `<li><a href="#/${k.id}/train"><i class="num">${k.n}</i><span>${tx(k.t)}${c.later?.[k.id] ? ` <em class="tag">${c.laterT}</em>` : ""}</span><small class="num">${y.g} / ${y.n}</small></a></li>`; }).join("")}</ul>
    <div class="row"><a class="btn sm" href="#/${c.id}/train">${ic("quiz")}Tout le cours</a><a class="btn sm" href="#/${c.id}/syn">${ic("doc")}Synthèse</a><a class="btn sm" href="#/${c.id}/examen">${ic("exam")}Examen blanc</a></div></section>`; }).join("")}</div>
  <details class="card know"><summary>${ic("cd", "s")}Ce que contient l’application, et ses limites</summary><p>Une question porte une année seulement si elle vient d’un examen présent dans tes documents. « Syllabus » désigne un exercice de tes TP ou de ton cours, sans date. « Type Prof » désigne une question inventée pour couvrir ce qui n’est pas encore tombé.</p>${COURSES.map(c => `<h3>${c.name}</h3><ul class="dots">${c.know.map(k => `<li>${tx(k)}</li>`).join("")}</ul>`).join("")}</details>`;
};

/* contenu dessiné seulement quand on ouvre un volet */
function fillLazy(d) {
  if (d.classList.contains("rev")) return fillRev(d);
  const b = $(".lzb", d); if (!b || b.innerHTML) return;
  if (d.dataset.xpl) b.innerHTML = explain(itemOf(d.dataset.xpl)); else if (d.dataset.syn) b.innerHTML = synBody(d.dataset.syn, d.dataset.seen); else if (d.dataset.prof) b.innerHTML = profOf(CH[d.dataset.prof]);
}
root.addEventListener("toggle", ev => { const d = ev.target; if (d.tagName !== "DETAILS") return; if (d.open) fillLazy(d); if (d.id === "navd") navPref = d.open; if (d.classList.contains("chd")) E.open = d.open; }, true);

/* ===== DANS LA PEAU DU PROFESSEUR ===== */
const hbar = v => `<i class="hb2"><i style="width:${v}%"></i></i>`;
const freqCard = (title, L, c, note) => { const cnt = Object.entries(c.themes).map(([k, v]) => [v, L.filter(q => q.themes.includes(k)).length]).sort((a, b) => b[1] - a[1]), mx = Math.max(1, cnt[0][1]); return `<section class="card"><h2>${title}</h2><ul class="freq">${cnt.map(([t, n]) => `<li><span>${tx(t)}</span>${hbar(n / mx * 100)}<b class="num">${n}</b></li>`).join("")}</ul>${note ? `<p class="note">${note}</p>` : ""}</section>`; };
const trapsT = L => `<div class="tw"><table class="traps" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">Où</th><th role="columnheader">Le piège</th><th role="columnheader">La parade</th></tr></thead><tbody role="rowgroup">${L.map(t => `<tr role="row"><td role="cell">${tx(t[0])}</td><td role="cell">${tx(t[1])}</td><td role="cell">${tx(t[2])}</td></tr>`).join("")}</tbody></table></div>`;
function profOf(c) {
  const A = c.Q.filter(q => q.src === "A"), SY = c.Q.filter(q => q.src === "S"), co = CO[c.course];
  return `<section class="card"><h2>${c.EXAMS.length ? "Ce que ce chapitre a rapporté" : "Ce qu’il faut en attendre"}</h2>
    ${c.EXAMS.length ? `<ul class="exs0">${c.EXAMS.map(e => `<li><p><b>${tx(e.s)}</b><span>${tx(e.on)}</span></p>${hbar(Math.min(100, e.v / 20 * 100))}<p>${/\d/.test(e.pts) ? `<b>${e.pts} / 20</b> ` : ""}${tx(e.d)}</p></li>`).join("")}</ul>` : co.noExam ? `<p class="warn">${ic("info")}<span>${co.noExam}</span></p>` : ""}
    <p>${tx(c.prof.intro)}</p></section>
  ${A.length ? freqCard(`Thèmes tombés dans ${A.length > 1 ? `les ${A.length} questions` : "la seule question"} d’annales`, A, c, `Une question peut couvrir plusieurs thèmes. ${tx(c.prof.base)}`) : SY.length ? freqCard(`Aucune annale. Thèmes travaillés dans les ${SY.length} exercices de tes syllabus`, SY, c, `Une question peut couvrir plusieurs thèmes. ${tx(c.prof.base)}`) : `<section class="card"><h2>Sur quoi repose cette analyse</h2><p>${tx(c.prof.base)}</p></section>`}
  <section class="card"><h2>${A.length || SY.length ? "Les questions qui reviennent" : "Les questions à attendre"}</h2><div class="pats">${c.PATTERNS.map(p => `<article class="pat"><h3>${tx(p.t)}</h3><p class="freqn">${tx(p.n)}</p><p>${tx(p.d)}</p><p class="exs">${p.ex.map(i => `<button type="button" class="lnk" data-a="openq" data-v="${i}">${tx(byId[i].src === "S" ? byId[i].ref : label(byId[i]))}</button>`).join("")}</p></article>`).join("")}</div></section>
  <section class="card"><h2>Les pièges récurrents</h2>${trapsT(c.TRAPS)}</section>
  <section class="card"><h2>${A.length ? "Au cours, mais absent de tes annales" : "À savoir aussi"}</h2><p>${tx(c.prof.absent)}</p><p><button type="button" class="btn" data-a="proft" data-v="${c.id}">${ic("quiz")}S’entraîner sur les questions Type Prof</button></p></section>`;
}
function matrix(co) { // points par chapitre et par session
  const ses = [...new Set(co.chs.flatMap(c => c.EXAMS.map(e => e.s)))].filter(s => co.chs.some(c => c.EXAMS.some(e => e.s === s && e.v > 0))); if (!ses.length) return co.noExam ? `<p class="warn">${ic("info")}<span>${co.noExam}</span></p>` : "";
  const val = (c, s) => c.EXAMS.find(e => e.s === s), mx = Math.max(...co.chs.flatMap(c => c.EXAMS.map(e => e.v)));
  return `<div class="tw"><table class="heat"><thead><tr><th>Chapitre</th>${ses.map(s => `<th>${tx(s)}</th>`).join("")}</tr></thead><tbody>${co.chs.map(c => `<tr><th><a class="lnk" href="#/${c.id}/prof">${c.n}. ${tx(c.t)}</a></th>${ses.map(s => { const e = val(c, s), v = e ? e.v : 0; return `<td style="--h:${(v / mx).toFixed(2)}"${v / mx > .55 ? ' class="hi"' : ""}>${e ? fr(v) : "–"}</td>`; }).join("")}</tr>`).join("")}</tbody><tfoot><tr><th>Total</th>${ses.map(s => `<td>${fr(co.chs.reduce((a, c) => a + (val(c, s)?.v || 0), 0))} / 20</td>`).join("")}</tr></tfoot></table></div>`;
}
DRAW.prof = () => {
  if (CH[sc]) { $("#pane").innerHTML = profOf(CH[sc]); return; }
  $("#pane").innerHTML = (sc ? [CO[sc]] : COURSES).map(co => {
    const A = co.chs.flatMap(c => c.Q).filter(q => q.src === "A"), kn = [["qcm", "QCM"], ["calc", "exercices"], ["open", "théories"]].map(([k, t]) => [t, A.filter(q => q.type === k).length]).filter(x => x[1]);
    return `<section class="card"><h2>${sc ? "Où sont tombés les points" : co.name}</h2>${matrix(co)}${A.length ? `<p class="note">${co.id === "micro" ? "Points des QCM estimés en leur donnant le même poids. " : ""}Dans tes documents\u00a0: ${pl(A.length, "question")} d’examen, dont ${kn.map(([t, n]) => `${n} ${t}`).join(", ")}. Une ou deux sessions montrent une tendance, pas une certitude.</p>` : ""}</section>${sc ? `<h2 class="ghd">Chapitre par chapitre</h2>` : ""}<div class="folds">${co.chs.map(c => `<details class="card lz fold" data-prof="${c.id}"><summary>${ic("cd", "s")}<span>${c.n}. ${tx(c.t)}</span></summary><div class="lzb"></div></details>`).join("")}</div>`;
  }).join("");
};

/* ===== SYNTHÈSE : la feuille blanche ===== */
const Y = { q:"", hide:false, hy:false }, _ix = new Map();
const ixOf = (c, a, i) => { const k = c.id + a + ":" + i; if (!_ix.has(k)) _ix.set(k, norm(c.SYN[a].t + " " + plain(c.SYN[a].items[i].h) + " " + plain(c.SYN[a].items[i].d))); return _ix.get(k); };
const swi = (id, on, t) => `<label class="sw"><input type="checkbox" role="switch" id="${id}"${on ? " checked" : ""}><i></i><span>${t}</span></label>`;
DRAW.syn = () => {
  $("#pane").innerHTML = `<div class="bar synbar"><label class="srch big">${ic("search")}<input type="search" id="synQ" value="${esc(Y.q)}" placeholder="Un mot, une notion, une formule" aria-label="Rechercher dans la synthèse"></label><div class="row">${swi("synHide", Y.hide, "Cacher les détails")}${swi("synHy", Y.hy, "Haut rendement seulement")}<button type="button" class="btn" id="synAll" data-a="synall">Tout ouvrir</button></div></div><p class="info" id="synI"></p><div id="synL"></div>`;
  drawSynL();
};
const synMark = k => { const v = S.syn[k]; return v ? `<span class="dot ${v}" title="${v === "ok" ? "Récité sans erreur" : "À revoir"}">${ic(v === "ok" ? "check" : "again")}<span class="vh">${v === "ok" ? "su" : "à revoir"}</span></span>` : ""; };
function synInfo() { const K = chsOf().flatMap(synKeys), g = K.filter(k => S.syn[k] === "ok").length; $("#synI").innerHTML = Y.hide ? `Rappel actif\u00a0: récite le point, révèle-le, puis dis si tu le savais. ${pl(g, "point su", "points sus")} sur ${K.length}.` : g ? `${pl(g, "point su", "points sus")} sur ${K.length}. Active « Cacher les détails » pour te tester.` : "Active « Cacher les détails » pour réciter chaque point avant de le lire."; }
function drawSynL() {
  const w = norm(Y.q).split(/\s+/).filter(Boolean), multi = !CH[sc], H = multi ? 3 : 2; let n = 0;
  const h = chsOf().map(c => { const b = c.SYN.map((s, a) => { const it = s.items.map((i, k) => [i, k]).filter(([i, k]) => (!Y.hy || i.hy) && w.every(x => ixOf(c, a, k).includes(x))); n += it.length; return it.length ? `<section class="syn" style="contain-intrinsic-size:auto ${it.length * 51 + 42}px"><h${H}>${tx(s.t)}</h${H}><div class="synb">${it.map(([i, k]) => { const id = `${c.id}/${a}.${k}`; return `<details class="lz" data-syn="${id}"><summary>${ic("cd", "s")}<span>${tx(i.h)}</span>${i.hy ? `<span class="star" data-tip="Haut rendement">${ic("star")}<span class="vh">haut rendement</span></span>` : ""}<span class="mk">${synMark(id)}</span></summary><div class="lzb body"></div></details>`; }).join("")}</div></section>` : ""; }).join(""); return b ? (multi ? `<h2 class="ghd">${chTag(c)}\u00a0: ${tx(c.t)}</h2>` : "") + b : ""; }).join("");
  $("#synL").innerHTML = (w.length && n ? `<p class="info">${pl(n, "point trouvé", "points trouvés")}.</p>` : "") + (n ? h : `<section class="card">${empty("search", Y.q ? `Rien pour « ${esc(Y.q)} »` : "Aucun point ici", `Essaie un mot plus court${sc ? ", ou cherche dans les 4 cours" : ""}.`, sc ? `<a class="btn" href="#/tout/syn">Chercher dans les 4 cours</a>` : "")}</section>`);
  if (w.length && !Y.hide && n <= 25) $$("#synL details").forEach(d => { fillLazy(d); d.open = true; }); $("#synAll").textContent = "Tout ouvrir"; synInfo();
}
function synBody(k, seen) {
  const it = itemOf(k), body = tx(it.sol) + figsHtml(it.graph); if (!Y.hide) return body;
  if (!seen) return `<div class="cover"><p>Récite d’abord ce point à voix haute ou sur ta feuille.</p><button type="button" class="btn pri" data-a="reveal">${ic("eye")}Révéler</button></div>`;
  return body + (seen === "2" ? "" : `<div class="acts ev"><span>Tu le savais ?</span><button type="button" class="btn grn" data-a="synok" data-v="${k}|1">${ic("check")}Je savais</button><button type="button" class="btn rse" data-a="synok" data-v="${k}|0">${ic("again")}À revoir</button></div>`);
}
function synAnswer(k, ok, btn) {
  const d = btn.closest("details"), f = record(k, ok, "syn", ok ? null : { txt:"" }); d.dataset.seen = 2; $(".lzb", d).innerHTML = ""; fillLazy(d); $(".mk", d).innerHTML = synMark(k); synInfo();
  if (!ok) floatSent(k); else { if (f) toast(f.mastered ? "Maîtrisé. Le point quitte ton calendrier." : f.early || f.already ? "Bien. Son échéance reste la même." : `Bien. ${nextMsg(S.nb[k], QCH[k].course)}`, { ic:"check" }); const L = $$("#synL details"), nx = L.slice(L.indexOf(d) + 1).find(x => !x.dataset.seen && S.syn[x.dataset.syn] !== "ok"); if (nx) { d.open = false; nx.open = true; fillLazy(nx); $("summary", nx).focus({ preventScroll:true }); nx.scrollIntoView({ block:"nearest", behavior:glide() }); } }
}

/* ===== NOTIONS ET FORMULES : cartes mémo, formules, comparaisons, réflexes ===== */
const C = { v:"cards", order:null, i:0, flip:false, sc:null, q:"" };
const cardAt = k => { const [c, i] = k.split(":"); return CH[c].CARDS[i]; };
function dealCards() { C.order = shuffle(chsOf().flatMap(cardKeys)).sort((a, b) => (S.cards[a] === "ok") - (S.cards[b] === "ok")); C.i = 0; C.flip = false; C.sc = sc; }
const farOf = (n, h) => CH[sc] ? "\"" : ` far" style="contain-intrinsic-size:auto ${n * h + 44}px"`; // partie d’une longue page : dessinée à l’approche
const multiH = c => CH[sc] ? "" : `<h3 class="ghd">${chTag(c)}\u00a0: ${tx(c.t)}</h3>`;
const FV = () => ({ cards:["Cartes mémo", "cards"], fx:[courseOf()?.defs ? "Définitions" : "Formules", "formula"], cmp:["À ne pas confondre", "tune"], refl:["Réflexes", "bulb"] });
DRAW.form = o => {
  if (!C.order || C.sc !== sc) dealCards(); if (o && o.v) C.v = o.v; const V = FV(), P = printAll;
  $("#pane").innerHTML = `<div class="bar"><div class="sgm" role="group" aria-label="Contenu">${Object.entries(V).map(([k, [t, i]]) => `<button type="button" data-a="fv" data-v="${k}" aria-pressed="${C.v === k}">${ic(i)}<span>${t}</span></button>`).join("")}</div>${/fx|cmp/.test(C.v) ? `<label class="srch">${ic("search")}<input type="search" id="formQ" value="${esc(C.q)}" placeholder="Un mot, une notion" aria-label="Filtrer"></label>` : ""}</div><div id="formL"></div>`;
  near($(".sgm"), $(".sgm [aria-pressed=true]")); $("#formL").innerHTML = P ? viewForm("refl") + viewForm("fx") + viewForm("cmp") : C.v === "cards" ? `<section class="card fcw" id="fc"></section>` : viewForm(C.v); if (!P && C.v === "cards") drawCard();
};
function viewForm(v) {
  const L = chsOf(), defs = courseOf()?.defs, w = norm(C.q).split(/\s+/).filter(Boolean), hit = r => w.every(x => norm(plain(r.join(" "))).includes(x)), none = `<p class="info">Rien ne correspond à « ${esc(C.q)} ».</p>`;
  if (v === "refl") return `<section class="card"><h2>Réflexes absolus</h2>${L.map(c => c.REFLEXES.length ? (CH[sc] ? "" : `<h3 class="ghd">${chTag(c)}</h3>`) + `<ol class="refl">${c.REFLEXES.map(r => `<li>${tx(r)}</li>`).join("")}</ol>` : "").join("")}</section>`;
  if (v === "fx") return `<section class="card"><h2>${defs ? "Notions clés et définitions" : "Formules clés"}</h2>${L.map(c => { const r = c.FORMULAS.filter(hit), d = CO[c.course].defs; return r.length ? multiH(c) + `<div class="tw${farOf(r.length, 41)}><table class="ft" role="table"><thead role="rowgroup"><tr role="row"><th role="columnheader">Notion</th><th role="columnheader">${d ? "Définition" : "Formule"}</th><th role="columnheader">${d ? "Condition ou réflexe" : "Condition ou lecture"}</th></tr></thead><tbody role="rowgroup">${r.map(f => `<tr role="row"><td role="cell">${tx(f[0])}</td><td role="cell" class="${d ? "" : "fx"}">${tx(f[1])}</td><td role="cell">${tx(f[2])}</td></tr>`).join("")}</tbody></table></div>` : ""; }).join("") || none}</section>`;
  return `<section class="card"><h2>À ne pas confondre</h2>${L.map(c => { const r = c.COMPARE.filter(t => hit([t.t, ...t.r.flat()])); return r.length ? multiH(c) + `<div class="cmp${farOf(Math.ceil(r.length / 2), 190)}>${r.map(t => `<div class="tw"><table><caption>${tx(t.t)}</caption><thead><tr>${t.h.map(x => `<th>${tx(x)}</th>`).join("")}</tr></thead><tbody>${t.r.map(r => `<tr><th>${tx(r[0])}</th>${r.slice(1).map(x => `<td>${tx(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`).join("")}</div>` : ""; }).join("") || none}</section>`;
}
function drawCard() {
  const k = C.order[C.i], all = C.order.length, ok = C.order.filter(x => S.cards[x] === "ok").length, c = cardAt(k);
  $("#fc").innerHTML = `<div class="fc-h"><p><b class="num">${C.i + 1} / ${all}</b>${CH[sc] ? "" : `<span>${chTag(CH[k.split(":")[0]])}</span>`}</p><p class="num">${pl(ok, "carte sue", "cartes sues")}</p></div>${bar(ok, all, { k:"cards" + sc, c:"g", lab:`${ok} cartes sues sur ${all}` })}
  <button type="button" class="flash${C.flip ? " on" : ""}" id="flip" data-a="flip"><span class="fq">${tx(c[0])}</span>${C.flip ? `<span class="fa" role="status">${tx(c[1])}</span>` : `<small>Dis ta réponse, puis clique pour vérifier</small>`}</button>
  <div class="acts">${C.flip ? `<button type="button" class="btn grn lg" data-a="card" data-v="ok">${ic("check")}Je savais <kbd>1</kbd></button><button type="button" class="btn rse lg" data-a="card" data-v="ko">${ic("again")}À revoir <kbd>2</kbd></button>` : `<button type="button" class="btn pri lg" data-a="flip">Voir la réponse <kbd>Espace</kbd></button><button type="button" class="btn ghost" data-a="card" data-v="">Passer</button>`}<span class="sp"></span>${S.nb[k] ? `<span class="pill rd">${ic("book")}Au Cahier Rouge</span>` : ""}<button type="button" class="btn ghost" data-a="cardreset">${ic("reset")}Recommencer</button></div>`; settle($("#fc"));
}
function nextCard(v) {
  const k = C.order[C.i]; let end = false; if (v) { const f = record(k, v === "ok", "card", v === "ok" ? null : { txt:"" }); if (v === "ko") floatSent(k); else { hideSent(); if (f && !f.early && !f.already) toast(f.mastered ? "Maîtrisée. Elle quitte ton calendrier." : `Bien. ${nextMsg(S.nb[k], QCH[k].course)}`, { ic:"check" }); } }
  C.flip = false; C.i++; if (C.i >= C.order.length) { dealCards(); end = true; } drawCard(); $("#flip").focus({ preventScroll:true }); if (end) toast("Tour terminé. Les cartes à revoir passent en premier.", { ic:"again" });
}

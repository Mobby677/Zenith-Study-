/* ===== FOCUS : le tableau de bord du jour ===== */
/* où mène chaque étape de la journée */
function runTask(k) {
  if (k === "nb") return reviewDue();
  if (k === "blocs") { if (!S.pomo?.run) pomoToggle(); $("#pomoC")?.scrollIntoView({ block:"nearest", behavior:glide() }); return; }
  const [a, b] = k.split(":"); if (a === "rev") return nav(b, "syn");
  const h = today().ch[a]; if (b === "syn") { Y.hide = true; Y.q = ""; return nav(h, "syn"); }
  if (b === "c") return nav(h, "form", { v:"cards" });
  const left = Math.max(1, S.set.gq - (peek().q[a] || 0)); startSession({ ids:pickSet(h, left), title:`${CO[a].name}, chapitre ${CH[h].n}`, kind:"set", back:"#/" });
}
function nextStep(T) { // la prochaine chose à faire, en une phrase
  const t = T.find(x => x.n < x.of && x.k !== "blocs") || T.find(x => x.n < x.of); if (!t) return null;
  const nm = t.c && CO[t.c].name, ch = t.h && CH[t.h].n;
  if (t.k === "nb") return { k:t.k, t:t.n ? `Encore ${pl(t.left, "fiche")} du Cahier Rouge` : `Commence par ${t.left > 1 ? `tes ${t.left} fiches` : "ta fiche"} du Cahier Rouge`, d:`${lotTxt(dueKeys())} C’est le bon jour pour les revoir.`, b:t.n ? "Continuer" : "Réviser" };
  if (t.k.startsWith("rev:")) return { k:t.k, t:`Révise le chapitre ${ch} de ${CO[CH[t.h].course].name}`, d:`Échéance ${stepName(S.rev[t.h].step)}. Récite la synthèse, vérifie-toi, puis coche la révision.`, b:"Ouvrir" };
  if (t.kind === "syn") return { k:t.k, t:`Récite la synthèse de ${nm}, chapitre ${ch}`, d:"Les détails sont cachés : dis-les d’abord, vérifie ensuite.", b:t.n ? "Continuer" : "Commencer" };
  if (t.kind === "c") return { k:t.k, t:`Passe ${t.of - t.n > 1 ? `${t.of - t.n} cartes mémo` : "une carte mémo"} de ${nm}`, d:"Quelques secondes par carte.", b:t.n ? "Continuer" : "Commencer" };
  if (t.kind === "q") return { k:t.k, t:`Fais ${t.of - t.n > 1 ? `${t.of - t.n} questions` : "une question"} de ${nm}`, d:"Une erreur part toute seule dans le Cahier Rouge.", b:t.n ? "Continuer" : "Commencer" };
  return { k:t.k, t:"Ton programme est fait", d:`Il te reste ${pl(t.of - t.n, "bloc")} de travail pour ton objectif du jour.`, b:S.pomo?.run ? "Voir le chrono" : "Lancer un bloc" };
}
const tickMark = (n, of) => n >= of ? `<span class="dot ok">${ic("check")}</span>` : ring(n / of * 100, { w:14, c:"mini" });
const taskRow = (k, t, n, of, extra = "", b = "") => `<li class="${n >= of ? "done" : ""}"><button type="button" data-a="task" data-v="${k}">${tickMark(n, of)}<span>${t}</span>${b ? bar(n, of, { k:"t" + b, c:n >= of ? "g" : "" }) : ""}<small class="num">${n} / ${of}</small></button>${extra}</li>`;

DRAW.home = () => {
  const T = dayTasks(), d = today(), p = dayPct(T), nx = nextStep(T), due = dueKeys(), names = d.m.map(c => CO[c].name).join(" et ");
  const ex = Object.entries(S.dates).map(([c, x]) => [c, diffD(dk(), x)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1]);
  $("#pane").innerHTML = `<header class="ph"><div class="ph-t"><div><h1>${emo()}<span>${cap(dLong(dk()))}</span></h1><p>${d.m.length ? `Au programme\u00a0: ${names}.` : "Aucune matière au programme."} ${due.length ? `${pl(due.length, "fiche")} à revoir.` : "Cahier Rouge à jour."}</p></div>
    <div class="ph-a">${ex.length ? ex.slice(0, 3).map(([c, n]) => `<span class="when${n <= 3 ? " am" : ""}">${ic(c)}<b>${n ? "J−" + n : "aujourd’hui"}</b><small>${CO[c].short}</small></span>`).join("") : `<button type="button" class="btn ghost" data-a="settings" data-v="dates">${ic("flag")}Ajouter tes dates d’examen</button>`}</div></div></header>
  <div class="bento">
    <section class="card day a1" aria-labelledby="dayH">
      <div class="day-r">${ring(p, { w:7, k:"day", c:p >= 99.9 ? "g" : "", lab:`Journée faite à ${Math.round(p)} %` })}<div><b class="num">${Math.round(p)}<small>\u00a0%</small></b><span>de ta journée</span></div></div>
      <div class="day-m"><h2 id="dayH">${nx ? nx.t : "Journée bouclée"}</h2><p>${nx ? nx.d : "Tout est fait. Repose-toi, ou prends de l’avance sur demain."}</p>
        <div class="row">${nx ? `<button type="button" class="btn pri lg" data-a="task" data-v="${nx.k}">${nx.b}${ic("right")}</button>` : `<a class="btn" href="#/calendrier">${ic("cal")}Voir la suite</a>`}<button type="button" class="btn ghost" data-a="plan" data-v="${dk()}" aria-label="Modifier le programme">${ic("tune")}<span>Modifier<span class="d-only"> le programme</span></span></button></div></div>
      <ul class="todo wide">${T.filter(t => t.k === "nb" || t.k.startsWith("rev:")).map(t => taskRow(t.k, t.t, t.n, t.of, "", t.k)).join("")}${d.m.map(c => { const s = courseSteps(c, d), n = s.filter(x => x.n >= x.of).length; return taskRow((s.find(x => x.n < x.of) || s[0]).k, CO[c].name, n, s.length, "", c); }).join("")}${taskRow("blocs", `Blocs de ${S.set.work}\u00a0min`, peek().b, S.set.gb, "", "blocs")}</ul>
    </section>
    <section class="${pomoCls()}" id="pomoC" aria-labelledby="pH">${pomoInner()}</section>
    ${d.m.map((c, i) => subjCard(c, d, i)).join("")}${d.m.length < 2 ? `<section class="card a3">${empty("lib", d.m.length ? "Une seule matière prévue" : "Aucune matière prévue", "Ajoute une matière pour remplir ta journée.", `<button type="button" class="btn" data-a="plan" data-v="${dk()}">Choisir</button>`)}</section>` : ""}
    ${nbCard(due)}
    ${weekCard()}
    ${progCard()}
  </div>`;
};

/* ----- une des deux matières du jour ----- */
function subjCard(c, d, i) {
  const h = CH[d.ch[c]], st = courseSteps(c, d), z = stats(h.Q);
  return `<section class="card subj a3" aria-labelledby="sj${i}"><div class="c-h"><span class="sq">${ic(c)}</span><div><h2 id="sj${i}"><a href="#/${c}">${CO[c].name}</a></h2><button type="button" class="lnkb" data-a="daych" data-v="${c}" aria-haspopup="menu"><span>${h.n}. ${tx(h.t)}</span>${ic("cd", "s")}</button></div></div>
  <ul class="todo">${st.map(s => taskRow(s.k, s.t, s.n, s.of, s.kind === "syn" ? `<button type="button" class="ibtn sm${s.man ? " on" : ""}" data-a="synman" data-v="${c}" aria-pressed="${s.man}" aria-label="J’ai récité cette synthèse sur papier" data-tip="${s.man ? "Récitée sur papier. Annuler ?" : "Déjà récitée sur papier"}">${ic("pencil")}</button>` : "")).join("")}</ul><a class="chp" href="#/${h.id}/train"><span>Chapitre ${h.n}</span><small class="num">${z.g} sur ${z.n} réussies</small>${seg(z.g, z.b, z.n)}</a></section>`;
}
/* ----- accès rapide au Cahier Rouge ----- */
function nbCard(due) {
  const all = nbKeys(""), n = k => all.filter(x => stOf(S.nb[x]) === k).length, nx = nextDue();
  const body = !all.length ? empty("book", "Vide pour l’instant", "Chaque erreur s’y range toute seule, avec ta réponse et la correction.")
    : due.length ? `<ul class="mlist">${due.slice(0, 3).map(k => { const q = itemOf(k), e = S.nb[k]; return `<li><button type="button" data-a="one" data-v="${k}"><b class="snip">${snip(q)}</b><small>${chTag(QCH[k])}${e.cause ? `, ${CAUSES[e.cause].t.toLowerCase()}` : ""}${e.due < dk() ? `, <em>retard ${diffD(e.due, dk())}\u00a0j</em>` : ""}</small></button></li>`; }).join("")}</ul><button type="button" class="btn full" data-a="review" data-v="">${ic("again")}Réviser ${due.length > LOT ? `une série de ${LOT}` : due.length > 1 ? `les ${due.length} fiches` : "cette fiche"}</button>`
    : `<div class="calm"><span class="dot ok lg">${ic("check")}</span><p><b>Rien à revoir aujourd’hui</b>${nx ? `<br>Prochaine échéance\u00a0: ${dRel(nx.d)}, ${pl(nx.n, "fiche")}.` : `<br>${restMsg(all)}`}</p></div>`;
  return `<section class="card red a3" aria-labelledby="nbH"><div class="c-h"><span class="sq rd">${ic("book")}</span><div><h2 id="nbH"><a href="#/cahier">Cahier Rouge</a></h2><p>${all.length ? `${n("ko")} à retravailler, ${n("go")} en cours, ${pl(n("ok"), "maîtrisée")}` : "Tes erreurs, planifiées pour toi"}</p></div></div>${body}</section>`;
}
/* ----- méthode des J : les 7 prochains jours ----- */
function weekCard() {
  const M = calMap(), t = dk(), D = Array.from({ length:7 }, (_, i) => addD(t, i)), none = D.every(d => !M[d] || !(M[d].nb.length + M[d].rev.length + M[d].ex.length)), mx = Math.max(6, ...D.map(d => (M[d]?.nb.length || 0) + (M[d]?.rev.length || 0)));
  return `<section class="card a4" aria-labelledby="wkH"><div class="c-h"><div><h2 id="wkH"><a href="#/calendrier">Tes 7 prochains jours</a></h2>${none ? "<p>Rien de prévu. Tes erreurs et les chapitres que tu as étudiés s’ajouteront ici.</p>" : ""}</div>${none ? "" : `<p class="leg"><span><i class="am"></i>fiches</span><span><i class="in"></i>chapitres</span></p>`}</div>
  <div class="days">${D.map(d => { const m = M[d] || { nb:[], rev:[], ex:[] }, a = m.nb.length, r = m.rev.length; return `<button type="button" data-a="calday" data-v="${d}" class="${d === t ? "now" : ""}" aria-label="${dLong(d)} : ${pl(a, "fiche")}, ${pl(r, "chapitre")} à réviser${m.ex.length ? ", examen de " + m.ex.map(c => CO[c].name).join(" et ") : ""}"><span class="col"><b>${a + r || ""}</b>${r ? `<i class="in" style="height:${r / mx * 100}%"></i>` : ""}${a ? `<i class="am" style="height:${a / mx * 100}%"></i>` : ""}${!a && !r ? "<i></i>" : ""}</span><span class="dn">${d === t ? "Auj." : cap(JC[dOf(d).getDay()])}</span><span class="dd">${m.ex.length ? ic("flag") : dOf(d).getDate()}</span></button>`; }).join("")}</div></section>`;
}
/* ----- progression par matière ----- */
function progCard() {
  return `<section class="card a5" aria-labelledby="prH"><div class="c-h"><div><h2 id="prH"><a href="#/matieres">Progression</a></h2></div><p class="leg"><span><i class="ok"></i>réussies</span><span><i class="ko"></i>à revoir</span></p></div><ul class="prog">${COURSES.map(c => { const s = stats(qsOf(c.id)), x = S.dates[c.id], n = x ? diffD(dk(), x) : null; return `<li><a href="#/${c.id}">${ic(c.id)}<span>${c.name}</span><small class="num">${s.g} / ${s.n}</small>${seg(s.g, s.b, s.n)}</a>${x ? `<span class="jx${n >= 0 && n <= 7 ? " am" : ""}">${n > 0 ? "J−" + n : n === 0 ? "Jour J" : "passé"}</span>` : `<button type="button" class="jx" data-a="settings" data-v="dates" data-tip="Ajouter la date de l’examen" aria-label="Ajouter la date de l’examen de ${c.name}">${ic("plus")}</button>`}</li>`; }).join("")}</ul>${S.at && byId[S.at.id] ? `<p class="last"><span>Dernière question\u00a0: ${chTag(QCH[S.at.id])}, ${tx(label(byId[S.at.id]))}</span><button type="button" class="btn sm" data-a="resume">Reprendre</button></p>` : ""}</section>`;
}

/* ----- changer le programme d’un jour ----- */
function openPlan(k) {
  const d = clone(k === dk() ? today() : dayOf(k)), cur = new Set(d.m);
  const body = () => `<p class="info">Choisis une ou deux matières pour ${k === dk() ? "aujourd’hui" : dLong(k)}. ${cur.size === 2 ? "Pour en changer, retire d’abord l’une des deux." : ""}</p><div class="pgrid">${COURSES.map(c => { const on = cur.has(c.id), s = stats(qsOf(c.id)), x = S.dates[c.id], du = dueKeys(c.id).length; return `<button type="button" class="pcard" data-pm="${c.id}" aria-pressed="${on}"${!on && cur.size === 2 ? " disabled" : ""}><span class="sq">${ic(c.id)}</span><span><b>${c.name}</b><small>${Math.round(s.g / s.n * 100)}\u00a0% réussi${du ? `, ${pl(du, "fiche")} à revoir` : ""}${x && diffD(k, x) >= 0 ? `, examen dans ${pl(diffD(k, x), "jour")}` : ""}</small></span><span class="dot${on ? " in" : ""}">${on ? ic("check") : ""}</span></button>`; }).join("")}</div>`;
  const foot = () => `<button type="button" class="btn ghost" data-pauto>Proposition automatique</button><span class="sp"></span><button type="button" class="btn pri" data-pok${cur.size ? "" : " disabled"}>Enregistrer</button>`;
  const m = modal({ t:"Programme du jour", h:body(), foot:foot() });
  const redrawPlan = f => { $(".m-b", m).innerHTML = body(); $(".m-f", m).innerHTML = foot(); $(f, m)?.focus(); };
  m.onclick = ev => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.pm) { cur.has(b.dataset.pm) ? cur.delete(b.dataset.pm) : cur.add(b.dataset.pm); redrawPlan(`[data-pm="${b.dataset.pm}"]`); }
    else if ("pauto" in b.dataset) { cur.clear(); autoPair(k).forEach(c => cur.add(c)); redrawPlan("[data-pok]"); }
    else if ("pok" in b.dataset) { const auto = String(autoPair(k)) === String([...cur]); if (auto && k !== dk()) delete S.day[k]; else S.day[k] = { m:[...cur], ch:d.ch || {}, x:d.x || {}, own:!auto }; if (S.pomo && !S.pomo.run && k === dk() && !cur.has(S.pomo.c)) S.pomo.c = [...cur][0]; commit("plan"); closeModal(); refreshView(); toast("Programme enregistré.", { ic:"check" }); }
  };
}
const pickDayCh = (b, c) => openMenu(b, CO[c].chs.map(k => { const s = stats(k.Q); return { h:`${k.n}. ${tx(k.t)}`, d:`${s.g} sur ${s.n} réussies`, on:today().ch[c] === k.id, act:() => { today().ch[c] = k.id; commit("plan"); refreshView(); } }; }), { c:"wide" });

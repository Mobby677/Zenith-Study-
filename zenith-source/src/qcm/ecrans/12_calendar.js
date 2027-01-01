/* ===== CALENDRIER DES J : fiches, chapitres, matières du jour et examens ===== */
const K = { m:null, d:null }; // mois affiché « AAAA-MM », jour choisi
const mShift = (m, n) => { const [y, a] = m.split("-").map(Number), d = new Date(y, a - 1 + n, 1, 12); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}`; };
const NODAY = { nb:[], fc:[], rev:[], ex:[] };

DRAW.cal = o => {
  const t = dk(); if (!K.d || !(o && o.stay)) { K.d = K.next || t; K.next = null; K.m = K.d.slice(0, 7); }
  const [y, a] = K.m.split("-").map(Number), first = new Date(y, a - 1, 1, 12), lead = (first.getDay() + 6) % 7, days = new Date(y, a, 0).getDate(), cells = Math.ceil((lead + days) / 7) * 7, M = calMap(), d0 = addD(dk(+first), -lead);
  const cell = i => {
    const d = addD(d0, i), out = d.slice(0, 7) !== K.m, m = M[d] || NODAY, L = S.log[d], past = d < t, did = L && (sum(L.q) + sum(L.c) + sum(L.s) + L.b > 0), fc = m.fc.length;
    const lab = [dLong(d), m.ex.length && `examen de ${m.ex.map(c => CO[c].name).join(" et ")}`, m.nb.length && `${pl(m.nb.length, "fiche")} à revoir`, m.rev.length && `${pl(m.rev.length, "chapitre")} à réviser`, fc && `${pl(fc, "fiche")} si les révisions d’avant sont réussies`, past && did && "travaillé"].filter(Boolean).join(", ");
    return `<button type="button" role="gridcell" data-a="day" data-v="${d}" class="${[out && "out", d === t && "now", d === K.d && "on", past && "past"].filter(Boolean).join(" ")}" aria-selected="${d === K.d}" aria-label="${lab}" tabindex="${d === K.d ? 0 : -1}"><span class="n">${dOf(d).getDate()}</span><span class="ev">${m.ex.map(c => `<i class="ex">${ic("flag")}<b>${CO[c].short}</b></i>`).join("")}${m.nb.length ? `<i class="am">${ic("book")}<b>${m.nb.length}</b></i>` : ""}${m.rev.length ? `<i class="in">${ic("doc")}<b>${m.rev.length}</b></i>` : ""}${fc ? `<i class="fc">${ic("book")}<b>${fc}</b></i>` : ""}${past && did ? `<i class="ok">${ic("check")}</i>` : ""}</span></button>`;
  };
  const due = dueKeys().length, rd = revDue().length;
  $("#pane").innerHTML = `<header class="ph"><div class="ph-t"><div><h1>${emo()}<span>Calendrier des J</span></h1><p>${due || rd ? `Aujourd’hui\u00a0: ${[due && pl(due, "fiche"), rd && pl(rd, "chapitre")].filter(Boolean).join(" et ")} à revoir.` : "Rien à revoir aujourd’hui."} Intervalles\u00a0: ${steps().map(j => "J+" + j).join(", ")}.</p></div><div class="ph-a"><button type="button" class="btn" data-a="settings" data-v="dates">${ic("flag")}Dates d’examen</button></div></div></header>
  <div class="calw"><section class="card cal" aria-label="Mois"><div class="cal-h"><h2 aria-live="polite">${cap(MN[a - 1])} ${y}</h2><span class="sp"></span>${K.m !== t.slice(0, 7) || K.d !== t ? `<button type="button" class="btn sm" data-a="calnow" aria-label="Revenir à aujourd’hui"><span class="d-only">Aujourd’hui</span><span class="m-only">${ic("cal")}</span></button>` : ""}<span class="join"><button type="button" class="ibtn" data-a="calm" data-v="-1" aria-label="Mois précédent">${ic("cl")}</button><button type="button" class="ibtn" data-a="calm" data-v="1" aria-label="Mois suivant">${ic("cr")}</button></span></div>
    <div class="cal-g" style="--w:${cells / 7}" role="grid" aria-label="${cap(MN[a - 1])} ${y}"><div role="row" class="cal-w">${[1, 2, 3, 4, 5, 6, 0].map(i => `<span role="columnheader" aria-label="${JN[i]}">${cap(JC[i])}</span>`).join("")}</div>${Array.from({ length:cells / 7 }, (_, w) => `<div role="row" class="cal-r">${Array.from({ length:7 }, (_, i) => cell(w * 7 + i)).join("")}</div>`).join("")}</div>
    <p class="leg"><span><i class="am"></i>fiches à revoir</span><span><i class="fc"></i>fiches prévues si tu réussis</span><span><i class="in"></i>chapitres à réviser</span><span>${ic("flag")}examen</span></p></section>
  <aside class="card dayp" aria-live="polite">${dayPanel(K.d, M[K.d] || NODAY)}</aside></div>
  ${revList()}`;
};
/* ----- le jour choisi ----- */
function dayPanel(d, m) {
  const t = dk(), now0 = d === t, past = d < t, L = S.log[d], P = past && !S.day[d] ? null : dayOf(d), nb = m.nb.slice(0, 4);
  let h = `<h2>${cap(dLong(d))}</h2><p class="info">${now0 ? "Aujourd’hui" : past ? `Il y a ${pl(-diffD(t, d), "jour")}` : diffD(t, d) === 1 ? "Demain" : `Dans ${pl(diffD(t, d), "jour")}`}</p>`;
  if (m.ex.length) h += m.ex.map(c => `<p class="exl">${ic("flag")}<span><b>Examen de ${CO[c].name}</b><small>${plain(CO[c].exam.t)}</small></span></p>`).join("");
  if (past) {
    const q = sum(L?.q), k = sum(L?.ok), c = sum(L?.c) + sum(L?.s), mn = sum(L?.min);
    return h + (q || c || L?.b ? `<ul class="facts">${q ? `<li>${ic("quiz")}${pl(q, "question")}, ${pl(k, "réussie")}</li>` : ""}${c ? `<li>${ic("cards")}${pl(c, "carte ou point récité", "cartes et points récités")}</li>` : ""}${L.rk.length ? `<li>${ic("book")}${pl(L.rk.length, "fiche revue", "fiches revues")}</li>` : ""}${mn ? `<li>${ic("timer")}${hm(mn)} de travail, ${pl(L.b, "bloc terminé", "blocs terminés")}</li>` : ""}</ul>` : `<p class="info">Aucune activité enregistrée ce jour-là.</p>`);
  }
  h += `<div class="dp-s"><h3>Matières</h3>${P.m.length ? `<ul class="dps">${P.m.map(c => `<li><a href="#/${c}">${ic(c)}<span>${CO[c].name}</span></a></li>`).join("")}</ul>` : `<p class="info">Aucune matière prévue.</p>`}<button type="button" class="btn sm" data-a="plan" data-v="${d}">${ic("tune")}Modifier</button></div>`;
  if (m.rev.length) h += `<div class="dp-s"><h3>Chapitres à réviser</h3><ul class="dps">${m.rev.map(k => `<li><a href="#/${k}/syn">${ic(CH[k].course)}<span>${CH[k].n}. ${tx(CH[k].t)}<small>${stepName(S.rev[k].step)}</small></span></a>${now0 ? `<button type="button" class="ibtn sm" data-a="revdone" data-v="${k}" aria-label="Marquer comme révisé" data-tip="Marquer comme révisé">${ic("check")}</button>` : ""}</li>`).join("")}</ul></div>`;
  if (m.nb.length) h += `<div class="dp-s"><h3>${now0 ? "Fiches à revoir" : "Fiches prévues"} <span>${m.nb.length}</span></h3><ul class="dpn">${nb.map(k => `<li><span class="snip">${snip(itemOf(k))}</span><small>${chTag(QCH[k])}, ${stepName(S.nb[k].step)}</small></li>`).join("")}</ul>${m.nb.length > 4 ? `<p class="note">Et ${m.nb.length - 4} de plus.</p>` : ""}${now0 ? `<button type="button" class="btn pri full" data-a="review" data-v="">${ic("again")}Réviser maintenant</button>` : ""}</div>`;
  if (m.fc.length) h += `<p class="note">${pl(m.fc.length, "autre fiche", "autres fiches")} ${m.fc.length > 1 ? "reviendront" : "reviendra"} ce jour-là si les révisions d’avant sont réussies.</p>`;
  if (!m.nb.length && !m.rev.length && !m.fc.length && !m.ex.length) h += `<p class="note">${now0 ? "Aucune révision ne tombe aujourd’hui." : "Aucune révision prévue pour l’instant."}</p>`;
  return h;
}
/* ----- les chapitres suivis avec la méthode des J ----- */
function revList() {
  const L = Object.keys(S.rev).sort((a, b) => (S.rev[a].due || "9") < (S.rev[b].due || "9") ? -1 : 1);
  return `<section class="card" aria-labelledby="rvH"><div class="c-h"><div><h2 id="rvH">Chapitres suivis</h2><p>${L.length ? "Coche une révision le jour où tu l’as faite." : "Indique les chapitres que tu as étudiés pour planifier leurs révisions."}</p></div><button type="button" class="btn" data-a="revpick" aria-haspopup="menu">${ic("plus")}Ajouter un chapitre</button></div>
  ${L.length ? `<ul class="rvl">${L.map(h => { const r = S.rev[h], over = !r.done && revOver(h), due = !over && r.due && r.due <= dk(); return `<li>${ic(CH[h].course)}<a href="#/${h}/syn"><b>${CH[h].n}. ${tx(CH[h].t)}</b><small>${CO[CH[h].course].name}, étudié le ${dMid(r.d0)}</small></a>${over ? `<p class="info">${cap(over)}.</p>` : timeline(r)}<span class="row">${r.done ? `<span class="pill gn">${ic("award")}Terminé</span>` : due ? `<button type="button" class="btn sm amb" data-a="revdone" data-v="${h}">${ic("check")}Révisé</button>` : ""}<button type="button" class="ibtn sm" data-a="revmenu" data-v="${h}" aria-haspopup="menu" aria-label="Options du chapitre ${CH[h].n} de ${CO[CH[h].course].name}">${ic("more")}</button></span></li>`; }).join("")}</ul>` : empty("calcheck", "Aucun chapitre suivi", `Ouvre un chapitre, étudie-le, puis clique sur « J’ai étudié ce chapitre ». Il reviendra à ${steps().map(j => "J+" + j).join(", ")}.`)}</section>`;
}
const pickRev = b => openMenu(b, COURSES.flatMap(c => [{ sep:c.name }, ...c.chs.map(k => ({ h:`${k.n}. ${tx(k.t)}`, off:!!S.rev[k.id], act:() => studied(k.id) }))]), { c:"wide", end:true });
function studied(h) {
  revStart(h); refreshView(); toast(`Chapitre suivi. ${nextMsg(S.rev[h], CH[h].course, "Première révision")}`, { ic:"calcheck", act:["Annuler", () => { delete S.rev[h]; commit("rev"); refreshView(); }] });
}
function revised(h) {
  const prev = revDone(h), r = S.rev[h]; if (!prev) return; refreshView();
  toast(r.done ? "Dernière révision faite. Chapitre terminé." : `Révision notée. ${nextMsg(r, CH[h].course, `La suivante\u00a0: ${stepName(r.step)},`)}`, { ic:r.done ? "award" : "check", act:["Annuler", () => { S.rev[h] = prev; commit("rev"); refreshView(); }] });
}
const revMenu = (b, h) => openMenu(b, [...(S.rev[h].done ? [] : [{ t:"J’ai révisé aujourd’hui", ic:"check", act:() => revised(h) }]), { t:"Recommencer à J0 aujourd’hui", ic:"reset", act:() => studied(h) }, { t:"Voir le calendrier", ic:"cal", act:() => { K.next = S.rev[h].due && S.rev[h].due > dk() ? S.rev[h].due : dk(); nav("", "cal"); } }, { sep:true }, { t:"Ne plus suivre ce chapitre", ic:"trash", act:() => { const p = clone(S.rev[h]); delete S.rev[h]; commit("rev"); refreshView(); toast("Chapitre retiré du calendrier.", { act:["Annuler", () => { S.rev[h] = p; commit("rev"); refreshView(); }] }); } }], { end:true });
function pickDay(d, focus) { K.d = d; K.m = d.slice(0, 7); refreshView(); if (focus) $(`.cal-g [data-v="${d}"]`)?.focus({ preventScroll:true }); else if (innerWidth < 1000) $(".dayp").scrollIntoView({ block:"nearest", behavior:glide() }); }

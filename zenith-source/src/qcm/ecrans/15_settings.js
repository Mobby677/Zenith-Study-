/* ===== RÉGLAGES ===== Chaque changement s’applique tout de suite. */
const flipTheme = () => { S.theme = shell.dark() ? "light" : "dark"; applyTheme(); commit("theme"); };
const numIn = (k, a, b, t, u) => `<label class="srow2"><span>${t}</span><span class="ni2"><input type="number" data-set="${k}" min="${a}" max="${b}" value="${S.set[k]}" inputmode="numeric"><small>${u}</small></span></label>`;
const swRow = (k, t, d) => `<label class="srow2"><span>${t}${d ? `<small>${d}</small>` : ""}</span><span class="sw"><input type="checkbox" role="switch" data-set="${k}"${S.set[k] ? " checked" : ""}><i></i></span></label>`;
function openSettings(at) {
  if (S.exam) return toast(LOCKED, { ic:"lock" });
  const th = S.theme || "auto", bytes = (() => { try { return Math.max(1, Math.round((localStorage.getItem(KEY) || "").length / 1024)); } catch (e) { return 0; } })();
  const m = modal({ t:"Réglages", c:"set", h:`
  <section><h3>Apparence</h3><div class="sgm full" role="radiogroup" aria-label="Thème">${[["auto", "Automatique", "tune"], ["light", "Clair", "sun"], ["dark", "Sombre", "moon"]].map(([k, t, i]) => `<button type="button" role="radio" data-th="${k}" aria-checked="${th === k}" aria-pressed="${th === k}">${ic(i)}<span>${t}</span></button>`).join("")}</div></section>
  <section id="setDates"><h3>Dates d’examen</h3><p class="note">Les révisions sont ramenées à la veille au plus tard. Une fois l’examen passé, la matière quitte ton programme.</p>${COURSES.map(c => `<label class="srow2"><span class="wi">${ic(c.id)}${c.name}</span><input type="date" data-date="${c.id}" value="${S.dates[c.id] || ""}"></label>`).join("")}</section>
  <section><h3>Pomodoro</h3>${numIn("work", 5, 120, "Bloc de travail", "min")}${numIn("rest", 1, 60, "Pause", "min")}${swRow("sound", "Son à la fin d’un bloc", "Trois notes douces")}${swRow("chain", "Enchaîner tout seul", "La pause puis le bloc suivant démarrent sans clic")}<p><button type="button" class="btn sm" data-bell>${ic("sound")}Écouter le son</button></p></section>
  <section><h3>Objectifs du jour</h3>${numIn("gq", 1, 60, "Questions par matière", "")}${numIn("gc", 1, 60, "Cartes mémo par matière", "")}${numIn("gb", 1, 12, "Blocs de travail", "")}</section>
  <section><h3>Cahier Rouge et méthode des J</h3>${swRow("auto", "Envoyer mes erreurs automatiquement", "Sinon, un bouton te le propose après chaque erreur")}<label class="srow2"><span>Intervalles de révision<small>Nombre de jours après l’erreur</small></span><select data-set="j">${Object.entries(JSETS).map(([k, j]) => `<option value="${k}"${S.set.j === k ? " selected" : ""}>${j.map(x => "J+" + x).join(", ")}</option>`).join("")}</select></label></section>
  <section><h3>Données</h3><p class="note">Tout reste dans ce navigateur${bytes ? ` (${bytes}\u00a0Ko)` : ""}. Exporte un fichier pour changer d’appareil ou garder une copie.</p><div class="row"><button type="button" class="btn sm" data-a="exp">${ic("down")}Exporter</button><button type="button" class="btn sm" data-a="imp">${ic("up")}Importer</button><button type="button" class="btn sm rse" data-a="rst">${ic("trash")}Tout effacer</button></div></section>` });
  m.onclick = ev => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.dataset.th) { S.theme = b.dataset.th === "auto" ? null : b.dataset.th; applyTheme(); commit("theme"); $$("[data-th]", m).forEach(x => { x.setAttribute("aria-checked", x === b); x.setAttribute("aria-pressed", x === b); }); }
    else if ("bell" in b.dataset) { audio(); chime(true, true); }
  };
  m.onchange = ev => { const t = ev.target; if (t.dataset.date) setDate(t.dataset.date, t); else if (t.dataset.set) setOpt(t.dataset.set, t); };
  m.onfocusout = ev => { const c = ev.target.dataset?.date; if (c && ev.target.value !== (S.dates[c] || "")) ev.target.value = S.dates[c] || ""; };
  if (at === "dates") { const s = $("#setDates"); $("input", s).focus({ preventScroll:true }); s.scrollIntoView({ block:"start" }); }
}
function setDate(c, el) {
  const v = el.value; if (v && +v.slice(0, 4) < 1900) return; // année en cours de frappe
  if (v && (!isDay(v) || diffD(dk(), v) > 730 || diffD(dk(), v) < -365)) { el.value = S.dates[c] || ""; return toast("Cette date est trop lointaine. Vérifie l’année.", { ic:"warn" }); }
  if (v) S.dates[c] = v; else delete S.dates[c]; const eve = v && addD(v, -1);
  if (v && eve > dk()) { nbKeys(c).forEach(k => { const e = S.nb[k]; if (!e.done && e.due > eve) e.due = eve; }); CO[c].chs.forEach(h => { const r = S.rev[h.id]; if (r?.due > eve) r.due = eve; }); }
  const d = S.day[dk()]; if (d && !d.own) d.m = autoPair(dk()); // le programme automatique tient compte des dates
  commit("dates"); refreshView();
}
function setOpt(k, el) {
  if (el.type === "checkbox") S.set[k] = el.checked; else if (k === "j") { S.set.j = el.value; clampSteps(S); } else { const v = int(el.value, +el.min, +el.max, S.set[k]); S.set[k] = v; el.value = v; }
  const p = S.pomo; if (/^(work|rest)$/.test(k) && p && !p.run && p.left === p.len) setPhase(p.ph, false); commit("set"); refreshView();
}

/* ===== SAUVEGARDE JSON ===== */
const cntOf = o => `${pl(Object.keys(o.res).length, "question faite", "questions faites")} et ${pl(Object.keys(o.nb).length, "fiche")} au Cahier Rouge`;
function openSave() {
  if (S.exam) return toast(LOCKED, { ic:"lock" });
  modal({ t:"Sauvegarde", h:`<p>Ta progression s’enregistre toute seule dans ce navigateur\u00a0: ${cntOf(S)}. Un fichier JSON te permet de la reprendre ailleurs ou de garder une copie. Le Carnet a sa propre sauvegarde, dans ses Réglages.</p><div class="saves"><button type="button" class="pcard" id="expBtn" data-a="exp"><span class="sq">${ic("down")}</span><span><b>Exporter</b><small>Télécharge un fichier avec tout ton travail</small></span></button><button type="button" class="pcard" id="impBtn" data-a="imp"><span class="sq">${ic("up")}</span><span><b>Importer</b><small>Fichier exporté d’ici ou de l’ancienne application de micro</small></span></button><button type="button" class="pcard red" id="rstBtn" data-a="rst"><span class="sq rd">${ic("trash")}</span><span><b>Tout effacer</b><small>Résultats, Cahier Rouge, notes et calendrier</small></span></button></div>` });
}
function exportJson() {
  const b = new Blob([JSON.stringify({ app:KEY, date:new Date().toISOString(), ...S, exam:null, pomo:null }, null, 1)], { type:"application/json" }), a = document.createElement("a");
  a.href = URL.createObjectURL(b); a.download = `revision-q1-sauvegarde-${dk()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast("Sauvegarde exportée.", { ic:"down" });
}
const resetViews = () => { T.st = {}; T.sc = null; T.list = []; C.order = null; N.sc = null; N.open.clear(); E.view = "setup"; hideSent(); applyTheme(); commit("import"); closeModal(); refreshView(); };
async function importJson(file) {
  let o; try { o = JSON.parse(await file.text()); } catch (e) { return toast("Ce fichier n’est pas un JSON lisible.", { ic:"warn" }); }
  if (!o || (o.app !== KEY && o.app !== OLD)) return shell.importCarnet(o) || toast("Ce fichier n’est pas une sauvegarde de cette application.", { ic:"warn" });
  const n = clean({ ...o, exam:null, pomo:null }), cnt = cntOf(n);
  if (o.app === OLD) return ask("Reprendre ta progression du chapitre 2 ?", `Cette sauvegarde vient de l’ancienne application de micro : ${cnt}. Elle s’ajoutera à ta progression actuelle.`, "Reprendre", () => { for (const k of ["res", "nb", "notes", "cards"]) S[k] = { ...n[k], ...S[k] }; resetViews(); toast("Progression du chapitre 2 reprise.", { ic:"check" }); });
  ask("Remplacer ta progression ?", `Le fichier contient ${cnt}. Il remplacera ce qui est enregistré dans ce navigateur.`, "Remplacer", () => { n.theme = S.theme || n.theme; n.pomo = S.pomo; S = n; resetViews(); toast("Sauvegarde importée.", { ic:"check" }); });
}
const wipe = () => ask("Tout effacer ?", "Tes résultats, ton Cahier Rouge, tes notes et ton calendrier seront supprimés de ce navigateur. Exporte d’abord une sauvegarde si tu veux pouvoir revenir en arrière. Les données du Carnet ne sont pas touchées.", "Tout effacer", () => { const t = S.theme, s = S.set; S = blank(); S.theme = t; S.set = s; try { localStorage.removeItem(KEY + "-avant-refonte"); } catch (e) { /* stockage indisponible */ } resetViews(); toast("Progression effacée."); }, true);

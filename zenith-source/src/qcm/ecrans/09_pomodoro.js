/* ===== POMODORO =====
   S.pomo = { ph:"work"|"rest", run, end, left, from, len, c, ext }
   Tout repose sur l’heure de fin : le chrono reste juste si l’onglet dort ou si la page est rechargée. */
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = s / 3600 | 0; return `${h ? h + ":" : ""}${p2((s % 3600) / 60 | 0)}:${p2(s % 60)}`; };
const phaseLen = ph => (ph === "work" ? S.set.work : S.set.rest) * 6e4;
function pomo() { // crée le chrono à la première utilisation
  if (!S.pomo) { const l = phaseLen("work"); S.pomo = { ph:"work", run:false, end:0, left:l, from:l, len:l, c:today().m[0] || "" }; }
  S.pomo.from ??= S.pomo.len; return S.pomo;
}
const pomoLeft = () => { const p = S.pomo; return !p ? phaseLen("work") : p.run ? Math.max(0, p.end - now()) : p.left; };
function credit(left, day) { // ajoute au journal le temps de travail écoulé depuis le dernier relevé
  const p = S.pomo; if (p.ph === "work") { const m = Math.max(0, (p.from ?? p.len) - left) / 6e4; if (m > .05) { const L = logOf(day); L.min[p.c || "libre"] = Math.round(((L.min[p.c || "libre"] || 0) + m) * 100) / 100; } }
  p.from = left;
}
function setPhase(ph, run, len) { const p = S.pomo; p.ph = ph; p.len = p.left = p.from = len || phaseLen(ph); p.run = run; p.end = run ? now() + p.left : 0; p.ext = len ? 1 : 0; }
function pomoToggle() {
  const p = pomo(); audio(); hideAlert();
  if (p.run) { const l = pomoLeft(); credit(l); p.left = l; p.run = false; } else { if (p.left <= 0) setPhase(p.ph, false); p.run = true; p.end = now() + p.left; }
  commit("pomo"); paintPomoCard();
}
function pomoSkip() { const p = pomo(), l = pomoLeft(); credit(l); hideAlert(); setPhase(p.ph === "work" ? "rest" : "work", p.run && p.ph === "work"); commit("pomo"); paintPomoCard(); }
function pomoReset() { const p = pomo(); credit(pomoLeft()); hideAlert(); setPhase(p.ph, false); commit("pomo"); paintPomoCard(); }
function pomoCourse(c) { const p = pomo(); credit(pomoLeft()); p.c = c; commit("pomo"); paintPomoCard(); }
function pomoEnd() {
  const p = S.pomo; if (!p?.run || now() < p.end || moved(o => o.pomo && (!o.pomo.run || o.pomo.end !== p.end))) return;
  const late = now() - p.end > 6e4, at = p.end, work = p.ph === "work", ext = p.ext, day = dk(at); credit(0, day); if (work && !ext) logOf(day).b++;
  setPhase(work ? "rest" : "work", S.set.chain && !late); commit("pomo"); if (!late) chime(work);
  showAlert(work, { late, at }); if (tab === "home") refreshView(); else paintPomoCard();
}

/* ----- alerte de fin de bloc : bandeau, titre de l’onglet et son ----- */
let flashT = 0;
function showAlert(work, o = {}) {
  const a = $("#alert"), L = peek(), run = S.pomo.run, hh = new Date(o.at || now()), h = `${hh.getHours()}\u00a0h\u00a0${p2(hh.getMinutes())}`;
  const t = work ? `Bloc de travail terminé` : "Pause terminée", d = o.late ? `Il s’est arrêté à ${h}, pendant ton absence.` : work ? `${L.b} sur ${S.set.gb} aujourd’hui. ${run ? "Ta pause est lancée." : `Lève-toi, bois un verre d’eau\u00a0: ${S.set.rest}\u00a0min.`}` : run ? "Le bloc suivant est lancé." : "Prêt pour le bloc suivant ?";
  a.className = `alert on ${work ? "g" : "i"}`; a.innerHTML = `<span class="a-ic">${ic(work ? "cup" : "focus")}</span><div><b>${t}</b><span>${d}</span></div><div class="row">${run ? "" : `<button type="button" class="btn pri" data-a="alertgo">${work ? `Lancer la pause` : "Reprendre le travail"}</button>`}${work && !run && !o.late ? `<button type="button" class="btn" data-a="alertmore">5 min de plus</button>` : ""}<button type="button" class="ibtn" data-a="hidealert" aria-label="Fermer">${ic("x")}</button></div>`;
  clearInterval(flashT); let on = true; const flash = () => { shell.flash(on ? `${t} !` : "", baseTitle); on = !on; }; flash(); flashT = setInterval(flash, 1100);
}
function hideAlert() { clearInterval(flashT); flashT = 0; $("#alert")?.classList.remove("on"); paintTitle(); }

/* le bloc s’est terminé dans un autre onglet : même bandeau ici, sans deuxième sonnerie */
let seenP = clone(S.pomo);
subs.add(why => { const p = S.pomo; if (why === "sync" && seenP?.run && p && p.ph !== seenP.ph && now() >= seenP.end - 1500) showAlert(seenP.ph === "work", { at:seenP.end }); seenP = clone(p); });

/* ----- son : trois notes douces, fabriquées par le navigateur ----- */
let actx = null;
function audio() { try { actx ||= new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === "suspended") actx.resume(); } catch (e) { actx = null; } return actx; }
function chime(work, force) {
  if (!S.set.sound && !force) return; const a = audio(); if (!a) return;
  (work ? [659.25, 830.61, 987.77, 1318.5] : [987.77, 830.61, 987.77]).forEach((f, i) => {
    const t = a.currentTime + .04 + i * .2, g = a.createGain(), o = a.createOscillator(), o2 = a.createOscillator(), g2 = a.createGain();
    o.type = "sine"; o.frequency.value = f; o2.type = "triangle"; o2.frequency.value = f * 2; g2.gain.value = .12; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.24, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + 1.3);
    o.connect(g); o2.connect(g2).connect(g); g.connect(a.destination); o.start(t); o2.start(t); o.stop(t + 1.4); o2.stop(t + 1.4);
  });
}
["pointerdown", "keydown"].forEach(e => addEventListener(e, () => { if (S.pomo?.run && S.set.sound) audio(); }, { once:true, capture:true })); // le navigateur n’autorise le son qu’après un geste

/* ----- battement : un petit fil à part, car les onglets cachés ralentissent leurs minuteries ----- */
let lastSec = "", lastDay = dk();
function tick() {
  tickExam(); if (S.pomo?.run && now() >= S.pomo.end) pomoEnd();
  const s = mmss(pomoLeft()); if (s !== lastSec) { lastSec = s; paintPomo(); }
  if (dk() !== lastDay) { lastDay = dk(); if (S.exam) return; if (tab === "home" || tab === "cal" || tab === "carnet") refreshView(); else drawShell(); }
}
function startTicker() {
  const plan = () => setInterval(tick, 500);
  try { const w = new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),500)"], { type:"text/javascript" }))); w.onmessage = tick; w.onerror = ev => { ev.preventDefault?.(); w.terminate(); plan(); }; } catch (e) { plan(); }
}

/* ----- affichage ----- */
function paintPomo() {
  const l = pomoLeft(), p = S.pomo, len = p?.len || phaseLen("work"), v = r1(l / len * 100); $$("[data-pt]").forEach(e => { e.textContent = mmss(l); });
  $$("[data-pr] .ring").forEach(e => { e.style.setProperty("--p", v); e.dataset.p = v; }); if (!flashT) paintTitle(); tellPomo();
}
const tellPomo = () => { const p = S.pomo; shell.pomo(p?.run ? { t:mmss(pomoLeft()), rest:p.ph === "rest" } : null); }; // pastille visible depuis le Carnet
function drawMini() {
  const m = $("#mpomo"); if (!m) return; const p = S.pomo, run = !!p?.run, l = pomoLeft(), len = p?.len || phaseLen("work");
  m.className = `mp${run ? " run" : ""}${p?.ph === "rest" ? " rest" : ""}`;
  m.innerHTML = `<a href="#/" data-pr aria-label="Pomodoro, ${p?.ph === "rest" ? "pause" : "travail"}" data-tip="${p?.ph === "rest" ? "Pause" : "Bloc de travail"}">${ring(l / len * 100, { w:14 })}<span class="num" data-pt>${mmss(l)}</span></a><button type="button" class="ibtn sm" data-a="pomo" aria-label="${run ? "Mettre le Pomodoro en pause" : "Démarrer le Pomodoro"}" data-tip="${run ? "Pause" : "Démarrer"}">${ic(run ? "pause" : "play", "f")}</button>`; tellPomo();
}
function weekBars() { // temps de travail des 7 derniers jours
  const t = dk(), D = [6, 5, 4, 3, 2, 1, 0].map(i => addD(t, -i)), V = D.map(d => sum(peek(d).min)), mx = Math.max(S.set.work, ...V), tot = V.reduce((a, b) => a + b, 0);
  return `<div class="wk"><p><b>${tot ? hm(tot) : "Aucun bloc"}</b> ${tot ? "de travail en 7 jours" : "ces 7 derniers jours"}</p><div class="wk-b" role="img" aria-label="${D.map((d, i) => `${JN[dOf(d).getDay()]} : ${V[i] ? hm(V[i]) : "rien"}`).join(", ")}">${D.map((d, i) => `<span class="${d === t ? "now" : ""}" data-tip="${cap(dMid(d))}\u00a0: ${V[i] ? hm(V[i]) : "rien"}"><i style="height:${V[i] ? Math.max(6, V[i] / mx * 100) : 0}%"></i><small>${JN[dOf(d).getDay()][0].toUpperCase()}</small></span>`).join("")}</div></div>`;
}
function pomoInner() {
  const p = S.pomo || { ph:"work", run:false, len:phaseLen("work"), c:today().m[0] || "" }, L = peek(), work = p.ph === "work", l = pomoLeft(), n = Math.max(S.set.gb, L.b);
  return `<div class="c-h"><h2 id="pH">Pomodoro</h2><button type="button" class="btn sm ghost" data-a="pomoc" aria-haspopup="menu" aria-label="Matière du bloc">${p.c ? ic(p.c) + CO[p.c].name : ic("lib") + "Sans matière"}${ic("cd", "s")}</button></div>
  <div class="dial" data-pr>${ring(l / p.len * 100, { w:5 })}<div><b class="num" data-pt>${mmss(l)}</b><span>${work ? p.ext ? "Encore un effort" : `Travail, bloc ${L.b + 1}` : "Pause"}</span></div></div>
  <div class="ctl"><button type="button" class="ibtn" data-a="pomoreset" aria-label="Réinitialiser" data-tip="Réinitialiser">${ic("reset")}</button><button type="button" class="btn pri lg" data-a="pomo">${ic(p.run ? "pause" : "play", "f")}${p.run ? "Mettre en pause" : l < p.len ? "Reprendre" : work ? "Démarrer" : "Lancer la pause"}</button><button type="button" class="ibtn" data-a="pomoskip" aria-label="${work ? "Passer à la pause" : "Passer au travail"}" data-tip="${work ? "Passer à la pause" : "Passer au travail"}">${ic("skip", "f")}</button></div>
  <p class="blk" aria-label="${L.b} blocs sur ${S.set.gb}">${Array.from({ length:n }, (_, i) => `<i class="${i < L.b ? "on" : i === L.b && work && l < p.len ? "cur" : ""}"></i>`).join("")}<span>${L.b} sur ${S.set.gb} blocs aujourd’hui</span></p>${weekBars()}`;
}
function paintPomoCard() { const c = $("#pomoC"); if (c) { const had = c.contains(root.activeElement) ? root.activeElement.dataset.a : null; c.className = pomoCls(); c.innerHTML = pomoInner(); if (had) $(`[data-a="${had}"]`, c)?.focus({ preventScroll:true }); } drawMini(); paintTitle(); }
const pomoCls = () => `card pomo a2${S.pomo?.run ? " run" : ""}${S.pomo?.ph === "rest" ? " rest" : ""}`;
const pickPomo = b => openMenu(b, [...COURSES.map(c => ({ t:c.name, ic:c.id, on:S.pomo?.c === c.id, act:() => pomoCourse(c.id) })), { sep:true }, { t:"Sans matière", ic:"lib", on:S.pomo ? !S.pomo.c : false, act:() => pomoCourse("") }], { end:true });

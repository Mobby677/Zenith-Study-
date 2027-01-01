/* ===== COMPOSANTS D’INTERFACE =====
   Chaque composant est une fonction qui rend du HTML. Les actions passent par data-a="nom" data-v="valeur". */

/* n’écrit dans la page que ce qui a changé : ni clignotement, ni travail inutile */
const put = (el, h) => { if (el._h === h && el.firstChild) return false; el._h = h; el.innerHTML = h; return true; };
const area = s => ({ set html(h) { put($(s), h); } });
/* rangée qui défile sur petit écran : amène l’élément choisi au milieu */
const near = (box, el) => { if (box && el && box.scrollWidth > box.clientWidth) box.scrollLeft = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2; };

/* ----- anneaux et barres : ils s’animent de l’ancienne valeur vers la nouvelle ----- */
const _seen = {};
function settle(r = root) {
  $$("[data-p]", r).forEach(e => {
    const k = e.dataset.k, v = +e.dataset.p, a = k ? _seen[k] ?? (k.startsWith("day") ? 0 : v) : v;
    if (a !== v) { e.style.setProperty("--p", a); getComputedStyle(e).getPropertyValue("--p"); e.getBoundingClientRect(); e.style.setProperty("--p", v); }
    if (k) _seen[k] = v;
  });
}
const r1 = v => Math.round(v * 10) / 10;
function ring(p, o = {}) {
  const w = o.w || 8, z = 100, r = z / 2 - w / 2 - 1; p = r1(p);
  return `<svg class="ring ${o.c || ""}" viewBox="0 0 ${z} ${z}" style="--p:${p};--w:${w}" data-p="${p}"${o.k ? ` data-k="${o.k}"` : ""} ${o.lab ? `role="img" aria-label="${esc(o.lab)}"` : 'aria-hidden="true"'}><circle class="tr" cx="50" cy="50" r="${r}"/><circle class="fl" cx="50" cy="50" r="${r}" pathLength="100"/></svg>`;
}
const bar = (n, of, o = {}) => { const p = r1(Math.min(100, of ? n / of * 100 : 0)); return `<span class="pbar ${p >= 100 ? "full" : ""} ${o.c || ""}" data-p="${p}"${o.k ? ` data-k="${o.k}"` : ""} style="--p:${p}" ${o.lab ? `role="img" aria-label="${esc(o.lab)}"` : 'aria-hidden="true"'}><i></i></span>`; };
/* réussies, ratées, pas encore faites */
const seg = (g, b, n, o = {}) => `<span class="seg ${o.c || ""}" role="img" aria-label="${g} réussies, ${b} à revoir, ${n - g - b} non faites">${g ? `<i class="g" style="flex-grow:${g}"></i>` : ""}${b ? `<i class="b" style="flex-grow:${b}"></i>` : ""}${n - g - b ? `<i style="flex-grow:${n - g - b}"></i>` : ""}</span>`;

/* redessiner sans perdre la place du clavier */
const selOf = a => !a ? "" : a.id ? "#" + a.id : a.dataset.a ? `[data-a="${a.dataset.a}"]${a.dataset.v != null ? `[data-v="${a.dataset.v}"]` : ""}` : a.dataset.nf ? `[data-nf="${a.dataset.nf}"]` : a.getAttribute("href") ? `a[href="${a.getAttribute("href")}"]` : "";
function keepFocus(f) {
  const a = root.activeElement, s = selOf(a), r = a?.closest?.("#tools,#tree,#crumb,#pane,#sent,#modal")?.id; f();
  if (s && !a.isConnected) ((r && $("#" + r) && $(s, $("#" + r))) || $(s))?.focus({ preventScroll:true });
}

/* ----- pastilles ----- */
const statPill = e => { const s = stOf(e), n = steps().length; return `<span class="pill ${STAT[s].c}">${s === "ok" ? ic("check") : s === "go" ? ring(Math.min(e.step, n) / n * 100, { w:18, c:"mini" }) : "<i></i>"}${STAT[s].t}</span>`; };
const causeTag = e => e.cause ? `<span class="meta">${ic(CAUSES[e.cause].ic)}${CAUSES[e.cause].t}</span>` : "";
const empty = (icon, t, d, act = "") => `<div class="empty"><span class="e-ic">${ic(icon)}</span><h3>${t}</h3><p>${d}</p>${act ? `<div class="row c">${act}</div>` : ""}</div>`;

/* ----- échéances d’une fiche ou d’un chapitre : J+1 — J+3 — J+7 — J+14 ----- */
function timeline(e, just = -1, c = "") {
  const J = steps(), t = dk();
  return `<ol class="tl" style="--n:${J.length}" aria-label="Échéances de la méthode des J">${J.map((j, i) => {
    const done = !!e.done || i < e.step, cur = !e.done && i === e.step, late = cur && e.due <= t && !(c && !live(c));
    return `<li class="${done ? "done" : cur ? late ? "cur due" : "cur" : ""}${i === just ? " just" : ""}"><span class="nd">${done ? ic("check") : ""}</span><b>J+${j}</b><small>${done ? `<span class="vh">réussie</span>` : cur ? c && !live(c) ? "examen passé" : c && !inTime(e, c) ? "après l’examen" : e.due < t ? "en retard" : dRel(e.due) : ""}</small></li>`;
  }).join("")}</ol>`;
}

/* ----- « Envoyé dans le Cahier Rouge » : cause en un clic, première échéance, annulation ----- */
/* début d’une question, sans tableau ni figure ; la feuille de style le coupe à deux lignes */
const flat = h => String(h || "").replace(/<(table|figure|svg|ul|ol)[\s\S]*?<\/\1>/g, " ").replace(/<\/?(p|div|br|li|h\d)\b[^>]*>/g, " ").trim();
const snip = q => { if (q.type === "card") return tx(flat(q.h)); let t = flat(q.q); if (plain(t).length < 26) t = `${t} ${flat(q.parts?.[0]?.q)}`.trim(); return tx(plain(t).length < 4 ? `${q.ref}. ${t}` : t); };
const causesHtml = (k, keys) => { const e = S.nb[k]; return `<div class="causes" data-k="${k}"${keys ? " data-keys" : ""} role="group" aria-label="Cause de l’erreur"><p>Pourquoi cette erreur ?</p>${Object.entries(CAUSES).map(([i, x], n) => `<button type="button" class="chip" data-a="cause" data-v="${k}|${i}" aria-pressed="${e.cause === i}">${ic(x.ic)}${x.t}${keys ? ` <kbd>${n + 1}</kbd>` : ""}</button>`).join("")}${e.cause ? `<p class="tip">${ic("bulb")}${CAUSES[e.cause].tip}</p>` : ""}</div>`; };
const sentTxt = q => q.type === "card" ? q.kd === "c" ? "La carte et sa réponse sont enregistrées." : "Le point et sa correction sont enregistrés." : q.type === "calc" ? "L’exercice, ta réponse et la correction sont enregistrés." : "La question, ta réponse et la correction sont enregistrées.";
function sentHtml(k, o = {}) {
  const e = S.nb[k], q = itemOf(k), c = QCH[k]; if (!e) return offerHtml(k);
  return `<section class="sent${o.in ? " in" : ""}" aria-label="Cahier Rouge">
    <div class="sent-h"><span class="sq rd">${ic("book")}</span><div><b>Envoyé dans le Cahier Rouge</b><span>${chTag(c)}. ${sentTxt(q)}</span></div>${o.undo === false ? "" : `<button type="button" class="btn sm ghost" data-a="unsend" data-v="${k}">Annuler</button>`}</div>
    ${causesHtml(k, o.keys)}
    ${q.type === "card" ? `<label class="fl-in">Ce que tu avais répondu (facultatif)<input type="text" data-wrong="${k}" value="${esc(e.wrong?.txt || "")}" autocomplete="off"></label>` : ""}
    ${timeline(e, -1, c.course)}
  </section>`;
}
const offerHtml = k => `<section class="sent offer in" aria-label="Cahier Rouge"><div class="sent-h"><span class="sq rd">${ic("book")}</span><div><b>À garder pour plus tard ?</b><span>La fiche reviendra à J+1, puis de plus en plus espacée.</span></div><button type="button" class="btn red" data-a="send" data-v="${k}">${ic("send")}Envoyer dans le Cahier Rouge</button></div></section>`;

/* bouton des listes de correction : cause à préciser, ou erreur à envoyer */
const errBtn = k => { const e = S.nb[k]; return !e ? `<button type="button" class="btn sm rse" data-a="sendx" data-v="${k}" aria-label="Envoyer dans le Cahier Rouge">${ic("send")}Envoyer</button>` : `<button type="button" class="btn sm${e.cause ? " ghost" : ""}" data-a="causemenu" data-v="${k}" aria-haspopup="menu">${e.cause ? ic(CAUSES[e.cause].ic) + CAUSES[e.cause].t : "Préciser la cause"}</button>`; };

/* ----- réussite d’une fiche du Cahier Rouge ----- */
function wonHtml(k, f) {
  const e = S.nb[k]; if (!e) return ""; const J = steps(), jd = x => `<b>${x}</b>`, c = QCH[k].course, on = live(c) && inTime(e, c);
  const m = f.already ? ["Toujours maîtrisée", "Tu l’avais déjà réussie à chaque échéance."]
    : f.mastered ? ["Maîtrisée", "Réussie à chaque échéance. Elle quitte ton calendrier et reste consultable dans le Cahier Rouge."]
    : f.early ? [f.was === "ko" ? "Réussie\u00a0: elle passe «\u00a0En cours\u00a0»" : "Réussie, en avance", on ? `${dot(`La révision ${stepName(e.step)} reste prévue ${jd(dRel(e.due))}`)} C’est l’attente entre deux essais qui fixe la mémoire.` : "Plus de révision prévue avant l’examen."]
    : [`Révision ${stepName(e.step - 1)} réussie`, on ? dot(`Prochaine révision ${stepName(e.step)}\u00a0: ${jd(dRel(e.due))}`) : "C’était la dernière avant l’examen."];
  return `<section class="won${f.mastered ? " max" : ""} in" aria-label="Progression au Cahier Rouge"><div class="sent-h"><span class="sq gn">${ic(f.mastered || f.already ? "award" : "check")}</span><div><b>${m[0]}</b><span>${m[1]}</span></div>${f.was === "ko" && !f.mastered ? `<span class="swap"><span class="pill rd"><i></i>${STAT.ko.t}</span>${ic("right")}${statPill(e)}</span>` : statPill(e)}</div>${timeline(e, f.mastered ? J.length - 1 : f.early || f.already ? -1 : e.step - 1, c)}${f.mastered ? `<span class="burst" aria-hidden="true">${"<i></i>".repeat(12)}</span>` : ""}</section>`;
}

/* ----- petit panneau en bas de l’écran, pour les erreurs hors entraînement (cartes, synthèse) ----- */
let sentT = 0;
function floatSent(k) {
  const p = $("#sent"); if (!p) return; const arm = () => { clearTimeout(sentT); sentT = setTimeout(hideSent, 12000); };
  p.innerHTML = (S.nb[k] ? sentHtml(k) : offerHtml(k)) + `<button type="button" class="ibtn sm cls" data-a="hidesent" aria-label="Fermer">${ic("x")}</button>`; p.dataset.k = k; p.classList.add("on"); p.onpointerenter = p.onfocusin = () => clearTimeout(sentT); p.onpointerleave = arm; arm();
}
function hideSent() { clearTimeout(sentT); $("#sent")?.classList.remove("on"); }

/* ----- messages brefs ----- */
function toast(m, o = {}) {
  const box = $("#toasts"); if (!box) return; while (box.children.length > 1) box.firstChild.remove();
  const t = document.createElement("div"); t.className = "toast"; t.innerHTML = (o.ic ? ic(o.ic) : "") + `<span></span>`; $("span", t).textContent = m;
  if (o.act) { const b = document.createElement("button"); b.type = "button"; b.textContent = o.act[0]; b.onclick = () => { t.remove(); o.act[1](); }; t.append(b); }
  box.append(t); setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 220); }, o.ms || (o.act ? 6500 : 4200));
}

/* ----- fenêtres ----- */
function ask(title, text, okLabel, cb, red) {
  const d = $("#dlg"); $("#dlgT").textContent = title; $("#dlgP").textContent = text; const b = $("#dlgOk"); b.textContent = okLabel; b.className = "btn " + (red ? "red" : "pri");
  b.onclick = ev => { ev.preventDefault(); d.close(); cb(); }; d.showModal();
}
function modal(o) {
  const m = $("#modal"); closeMenu(); m.className = "modal " + (o.c || ""); m.onclick = m.onchange = m.onfocusout = null;
  m.innerHTML = `<div class="m-h"><h2 id="mT" tabindex="-1" autofocus>${o.t}</h2><button type="button" class="ibtn" data-a="closemodal" aria-label="Fermer">${ic("x")}</button></div><div class="m-b">${o.h}</div>${o.foot ? `<div class="m-f">${o.foot}</div>` : ""}`;
  m.onclose = o.onclose || null; if (!m.open) m.showModal(); return m;
}
const closeModal = () => { const m = $("#modal"); if (m.open) m.close(); };

/* ----- menus déroulants ----- */
let menuFrom = null;
function closeMenu(back) { const p = $("#pop"); if (!p) return; p.remove(); menuFrom?.setAttribute("aria-expanded", "false"); if (back) menuFrom?.focus(); menuFrom = null; }
function openMenu(btn, items, o = {}) { // items : [{ t, d, ic, on, act, sep }]
  if (menuFrom === btn) return closeMenu(true); closeMenu();
  const p = document.createElement("div"); p.id = "pop"; p.className = "pop " + (o.c || ""); p.setAttribute("role", "menu");
  p.innerHTML = items.map((x, i) => x.sep ? `<div class="p-sep" role="separator">${x.sep === true ? "" : `<span>${esc(x.sep)}</span>`}</div>` : `<button type="button" role="menuitem${x.on == null ? "" : "radio"}"${x.on == null ? "" : ` aria-checked="${!!x.on}"`} data-i="${i}"${x.off ? " disabled" : ""}>${x.ic ? ic(x.ic) : ""}<span>${x.h || esc(x.t)}${x.d ? `<small>${esc(x.d)}</small>` : ""}</span>${x.on ? ic("check", "ok") : ""}</button>`).join("");
  (btn.closest("dialog") || root).append(p); menuFrom = btn; btn.setAttribute("aria-expanded", "true");
  const r = btn.getBoundingClientRect(), w = Math.max(p.offsetWidth, Math.min(r.width, 360)), h = p.offsetHeight, gap = 6;
  p.style.minWidth = Math.min(r.width, 360) + "px"; p.style.left = Math.max(8, Math.min(o.end ? r.right - w : r.left, innerWidth - w - 8)) + "px";
  const below = innerHeight - r.bottom - gap - 8, up = below < Math.min(h, 220) && r.top > below; p.style.maxHeight = Math.max(160, up ? r.top - gap - 8 : below) + "px";
  if (up) { p.style.bottom = innerHeight - r.top + gap + "px"; p.style.transformOrigin = "bottom left"; } else p.style.top = r.bottom + gap + "px";
  p.onclick = ev => { const b = ev.target.closest("button"); if (!b) return; const x = items[+b.dataset.i]; closeMenu(true); x.act(); };
  p.onkeydown = ev => { const L = $$("button:not(:disabled)", p), i = L.indexOf(root.activeElement), k = ev.key; if (k === "ArrowDown" || k === "ArrowUp") { ev.preventDefault(); L[(i + (k === "ArrowDown" ? 1 : -1) + L.length) % L.length]?.focus(); } else if (k === "Home" || k === "End") { ev.preventDefault(); L[k === "Home" ? 0 : L.length - 1]?.focus(); } else if (k === "Escape") { ev.preventDefault(); ev.stopPropagation(); closeMenu(true); } else if (k === "Tab") closeMenu(true); };
  ($('[aria-checked="true"]', p) || $("button:not(:disabled)", p))?.focus({ preventScroll:true }); $('[aria-checked="true"]', p)?.scrollIntoView({ block:"nearest" });
}

/* ----- info-bulles des boutons à icône ----- */
let tipT = 0;
function showTip(el) {
  const t = $("#tip"), s = el.dataset.tip; if (!s || !t) return; t.textContent = s; t.classList.add("on");
  const r = el.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight; t.style.left = Math.max(6, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 6)) + "px"; t.style.top = (r.bottom + h + 10 > innerHeight ? r.top - h - 7 : r.bottom + 7) + "px";
}
const hideTip = () => { clearTimeout(tipT); $("#tip")?.classList.remove("on"); };
root.addEventListener("pointerover", ev => { if (ev.pointerType === "touch") return; const e = ev.target.closest?.("[data-tip]"); if (!e) return hideTip(); clearTimeout(tipT); tipT = setTimeout(() => e.isConnected && showTip(e), $("#tip")?.classList.contains("on") ? 0 : 380); });
root.addEventListener("focusin", ev => { const e = ev.target.closest?.("[data-tip]"); if (e && e.matches(":focus-visible")) showTip(e); else hideTip(); });
root.addEventListener("pointerdown", hideTip, true); host.addEventListener("pointerleave", hideTip);

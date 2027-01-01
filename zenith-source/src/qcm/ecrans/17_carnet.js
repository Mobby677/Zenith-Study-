/* ===== PASSERELLE VERS LE CARNET =====
   Rien ne part tout seul : chaque envoi vient d’un clic. Sans elle, le QCM fonctionne exactement de la même façon.
   (déclarations « function » : le premier affichage a lieu avant la lecture de ce fichier) */
function answerOf(k) { // la réponse donnée, prise là où on se trouve
  if (tab === "exam") return S.past?.ans[k] || null;
  if (inRun() && curQ()?.id === k) return curSt();
  return S.nb[k]?.wrong || null;
}
function carnetBtn(k) {
  const on = shell.hasError(k), t = on ? "Dans le Carnet" : "Envoyer au Carnet";
  return `<button type="button" class="btn ghost car${on ? " on" : ""}" data-a="carnet" data-v="${k}" aria-label="${t}"${on ? ' data-tip="Ouvrir le Carnet"' : ""}>${ic("carnet")}<span class="d-only">${t}</span><span class="m-only">Carnet</span></button>`;
}
function paintCarnet() { keepFocus(() => $$(".car[data-v]").forEach(b => { b.outerHTML = carnetBtn(b.dataset.v); })); }
function toCarnet(k) { // question ratée → fiche d’erreur du Carnet ; déjà envoyée → on l’ouvre
  const q = itemOf(k), c = QCH[k]; if (shell.hasError(k)) return shell.openCarnet(c.course);
  const a = wrongOf(q, answerOf(k)), txt = q.type === "card" ? tx(q.h) : tx(q.q) + (q.parts?.[0]?.q ? tx(q.parts[0].q) : "");
  shell.sendError({ key:k, course:c.course, chapter:tx(c.t), ref:q.type === "card" ? SRC[q.src] : plain(label(q)), q:txt, mine:a ? wrongHtml(q, a) : "", right:rightHtml(q), reflex:q.reflex ? tx(q.reflex) : "", cause:S.nb[k]?.cause || "" });
  paintCarnet(); toast("Envoyée au Carnet (+15 XP).", { ic:"carnet", act:["Voir", () => shell.openCarnet(c.course)] });
}
const sayNote = () => toast("Note ajoutée aux post-it du Carnet.", { ic:"note", act:["Voir", () => shell.openCarnet(null, "lab")] });
function noteToCarnet(k) { // note écrite sous une fiche du Cahier Rouge → post-it du Carnet
  const n = (S.notes[k] || "").trim(); if (!n) { $(`[data-note="${k}"]`)?.focus(); return toast("Écris d’abord ta note."); }
  shell.sendNote(`${n} (${plain(chTag(QCH[k]))}, ${plain(label(itemOf(k)))})`); sayNote();
}
function openNote() { // note libre, depuis n’importe quel écran du QCM
  if (S.exam) return toast(LOCKED, { ic:"lock" }); const q = inRun() && !T.end ? curQ() : null, h = q ? QCH[q.id] : CH[sc], at = h ? chTag(h) : courseOf()?.name || "";
  modal({ t:"Note pour le Carnet", h:`<label class="fl-in">Ta note<textarea id="cnote" rows="4" aria-describedby="cnoteErr" placeholder="Ce que tu veux retrouver dans ton Carnet…"></textarea></label><p class="err" id="cnoteErr" role="alert"></p>${at ? `<label class="ck"><input type="checkbox" id="cnoteAt" checked> <span>Ajouter la référence «\u00a0${at}\u00a0»</span></label>` : ""}<p class="note">Elle devient un post-it, dans l’onglet Lab du Carnet.</p>`, foot:`<button type="button" class="btn pri" data-a="notesend" data-v="${esc(plain(at))}">${ic("send")}Envoyer au Carnet</button>` });
  $("#cnote").focus(); $("#cnote").addEventListener("input", () => noteErr(""));
}
function noteErr(t) { $("#cnoteErr").textContent = t; if (t) $("#cnote").setAttribute("aria-invalid", "true"); else $("#cnote").removeAttribute("aria-invalid"); }
ACTS.notesend = at => { const n = $("#cnote").value.trim(); if (!n) { noteErr("Écris d’abord ta note."); return $("#cnote").focus(); } shell.sendNote(at && $("#cnoteAt")?.checked ? `${n} (${at})` : n); closeModal(); sayNote(); };

/* fenêtre « Chapitres » : l’arbre des matières, qui était dans la barre latérale */
function openChaps() { if (S.exam) return toast(LOCKED, { ic:"lock" }); closeMenu(); hideTip(); const d = $("#chaps"); if (d.open) return; drawShell(); d.showModal(); $("#tree [aria-current]")?.scrollIntoView({ block:"center" }); }
function closeChaps() { const d = $("#chaps"); if (d.open) d.close(); }
/* touche Échap : ferme le panneau du Cahier Rouge, puis l’alerte du Pomodoro ; répond « vrai » si quelque chose s’est fermé */
function dismiss() { if ($("#sent").classList.contains("on")) { hideSent(); return true; } if ($("#alert").classList.contains("on")) { hideAlert(); return true; } return false; }

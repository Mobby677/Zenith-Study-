/* ===== CE QUE LA COQUE PEUT DEMANDER AU MODULE ===== */
const API = {
  root, hash:() => hashOf(),
  /* onglet de la barre du bas ; Entraînement, Synthèse, Notions et Professeur gardent le cours ou le chapitre consulté */
  open(t) { if (t === "save") return openSave(); if (t === "settings") return openSettings(); nav(["train", "syn", "form", "prof"].includes(t) ? sc || lastSc : "", t); },
  locked:() => !!S.exam, lockedToast:() => toast(LOCKED, { ic:"lock" }), // un examen blanc en cours ne se quitte pas par la navigation
  busy:() => !!$("dialog[open],#pop"), dismiss, openCmd,
  leave() { // on quitte le module : ses fenêtres et ses messages se ferment (sauf « Annuler »), son Pomodoro continue
    hideTip(); closeMenu(); hideSent(); $$("dialog[open]").forEach(d => d.close()); $$("#toasts .toast").forEach(t => { if (!/Annuler/.test(t.textContent)) t.remove(); });
  },
  shown() { near($(".tabs"), $(".tabs [aria-current]")); paintCarnet(); shell.enter($("#view")); }, // le module redevient visible
  theme(t) { if (S.theme !== t) { S.theme = t; save(); } drawShell(); },
  isBackup:o => !!o && (o.app === KEY || o.app === OLD), importFile:importJson
};

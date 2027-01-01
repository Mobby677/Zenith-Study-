/* ===== HÔTE DU MODULE QCM =====
   Toute la page du QCM vit dans un « Shadow DOM » : ses classes, ses identifiants et ses styles ne touchent pas Zénith, et inversement.
   Seules les variables de couleur et les polices de Zénith y entrent.
   shell : les services de la coque (thème, titre de l’onglet, module affiché, envoi vers le Carnet), fournis par App.jsx. */
const root = host.attachShadow({ mode:"open" });
const use = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
root.innerHTML = `<style>${QCM_CSS}</style>
<button type="button" class="btn pri skip" data-a="skip">Aller au contenu</button>
<div class="page" role="main">
<header class="tb"><button type="button" class="btn ghost" data-a="chaps" aria-haspopup="dialog">${use("menu")}<span>Chapitres</span></button><div id="crumb"></div><button type="button" class="sk" data-a="cmd">${use("search")}Rechercher <kbd>Ctrl K</kbd></button><div id="tools"></div></header>
<div id="main" tabindex="-1"><div id="view" class="wrap"></div></div>
</div>
<div id="alert" class="alert" role="alert"></div>
<div id="sent" role="region" aria-label="Envoyé dans le Cahier Rouge"></div>
<div id="toasts" role="status" aria-live="polite"></div>
<div id="tip" role="tooltip" aria-hidden="true"></div>
<dialog id="modal" class="modal" aria-labelledby="mT"></dialog>
<dialog id="cmd" class="cmd" aria-label="Rechercher"></dialog>
<dialog id="chaps" class="modal chaps" aria-labelledby="chT"><div class="m-h"><h2 id="chT" tabindex="-1" autofocus>Matières et chapitres</h2><button type="button" class="ibtn" data-a="closechaps" aria-label="Fermer">${use("x")}</button></div><div class="m-b"><nav id="tree" aria-label="Matières et chapitres"></nav></div></dialog>
<dialog id="dlg" aria-labelledby="dlgT"><form method="dialog"><h2 id="dlgT"></h2><p id="dlgP"></p><div class="acts"><button class="btn pri" value="ok" id="dlgOk"></button><button class="btn" value="no">Annuler</button></div></form></dialog>
<input type="file" id="impF" accept=".json,application/json" hidden>
<div id="print"></div>`;

/* le défilement appartient au module affiché : un QCM caché ne fait pas bouger le Carnet */
const scrollTo = (...a) => { if (shell.visible()) window.scrollTo(...a); }, scrollBy = (...a) => { if (shell.visible()) window.scrollBy(...a); };
/* l’adresse est récrite par la coque, qui sait s’en passer dans les aperçus où c’est interdit */
const history = { replaceState:(etat, titre, h) => shell.setUrl(h, "replaceState") };
/* halo des cartes de verre, comme dans Zénith */
root.addEventListener("pointermove", ev => { const c = ev.target.closest?.(".card"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", ev.clientX - r.left + "px"); c.style.setProperty("--my", ev.clientY - r.top + "px"); }, { passive:true });

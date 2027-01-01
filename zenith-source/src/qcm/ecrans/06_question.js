/* ===== UNE QUESTION : énoncé, champs de réponse, correction ===== */
const fieldsOf = q => q._f || (q._f = (q.parts || []).flatMap(p => p.f));
const score = (q, vals) => fieldsOf(q).filter((f, i) => okField(f, vals?.[i])).length;
const hasAns = (q, a) => !!a && (q.type === "qcm" ? a.sel != null : q.type === "calc" ? fieldsOf(q).some((f, i) => hasVal(f, a.vals?.[i])) : !!String(a.txt ?? "").trim());
const SRC = { A:"Annale", S:"Syllabus", P:"Type Prof", C:"Carte mémo", Y:"Synthèse" };
const srcTag = q => `<span class="tag s${q.src}">${SRC[q.src]}</span>`;
const label = q => q.type === "card" ? plain(q.h) : q.src === "P" ? q.ref : `${q.session}, ${q.ref}`;

function head(q, exam) { // origine, année, thème ; pendant l’examen, rien qui aide à répondre
  const c = QCH[q.id], P = q.src === "P", x = [];
  if (q.type === "card") { if (q.sec) x.push(tx(q.sec)); }
  else if (!exam) { x.push(`<b>${tx(P ? q.ref : q.session)}</b>`); if (!P) x.push(tx(q.ref)); }
  if (sc !== c.id || exam) x.push(chTag(c)); if (!exam && q.themes.length) x.push(q.themes.map(t => tx(c.themes[t])).join(", ")); if (q.minutes) x.push(`environ ${q.minutes}\u00a0min`);
  return `<p class="qmeta">${srcTag(q)}${x.map(t => `<span>${t}</span>`).join("")}</p>`;
}
function correction(q) {
  let h = `<div class="sol"><h4>Correction</h4>${tx(q.sol || "")}${figsHtml(q.graph)}${figsHtml(q.graphs)}`;
  if (q.type === "card") return `<div class="sol"><h4>Réponse</h4>${tx(q.sol)}${figsHtml(q.graph)}</div>`;
  if (q.type === "qcm") h += `<h4>Proposition par proposition</h4><ul class="why">${q.why.map((w, i) => `<li class="${i === q.ans ? "ok" : ""}"><b>${LET[i].toUpperCase()}</b><span>${tx(w)}</span></li>`).join("")}</ul>`;
  if (q.type === "calc" && !q.sol && !q.graph && !q.graphs) h = `<div class="sol">`;
  return h + `<div class="reflex">${ic("bulb")}<p><b>Le réflexe.</b> ${tx(q.reflex)}</p></div><p class="cor">Source de la correction\u00a0: ${tx(q.cor)}.</p></div>`;
}

/* ----- champs de réponse ----- */
const GREEK = /[αβγδλμθε]/g;
const greekOf = q => q._g || (q._g = [...new Set([...(plain(q.q + " " + q.parts.map(p => p.q).join(" ")).match(GREEK) || []), ...fieldsOf(q).flatMap(f => typeof f[1] === "string" ? f[1].match(GREEK) || [] : [])])].sort());
const symb = p => p.f.some(([, v]) => { const k = kind(v); return k === "expr" || k === "const" || (k === "set" && v.set.flat().some(x => typeof x === "string")) || (k === "mat" && v.flat().some(x => typeof x === "string")); });
const inp = (d, val, dis, aria, cls = "") => `<input type="text" class="${cls}" ${d} value="${esc(val ?? "")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(aria)}"${dis}>`;
function fieldHtml(f, i, val, done) {
  const [lab, v] = f, k = kind(v), ok = done && okField(f, val), D = done ? " disabled" : "", cls = done ? (ok ? " good" : " bad") : "", L = lab ? `<span class="lb">${tx(lab)}</span>` : "", al = plain(lab) || "Réponse";
  const res = done ? `<div class="rs">${ok ? `${ic("check")}<span>Juste</span>` : `${ic("x")}<span>Attendu\u00a0: ${showField(f)}</span>`}</div>` : "";
  if (k === "opt") return `<div class="fd${cls}">${L}<select data-f="${i}" aria-label="${esc(al)}"${D}><option value="">Choisis…</option>${v.opt.map((o, j) => `<option value="${j}"${val != null && val !== "" && +val === j ? " selected" : ""}>${esc(plain(o))}</option>`).join("")}</select>${res}</div>`;
  if (k === "mat") return `<div class="fd wide${cls}">${L}<div class="mxi" style="--c:${v[0].length}">${v.map((r, a) => r.map((_, b) => inp(`data-f="${i}" data-r="${a}" data-k="${b}"`, val?.[a]?.[b], D, `${al}, ligne ${a + 1}, colonne ${b + 1}`)).join("")).join("")}</div>${res}</div>`;
  if (k === "set") {
    const n = v.n, x = val || {}, R = x.r?.length ? x.r : [n.map(() => "")], one = n.length === 1;
    const rows = x.none ? `<p class="none">Aucune solution</p>` : R.map((row, a) => `<div class="srow">${one ? `<span>${n[0]} =</span>` : `<span>(${n.join(" ; ")}) = (</span>`}${n.map((m, b) => inp(`data-f="${i}" data-r="${a}" data-k="${b}"`, row?.[b], D, `${al}, ${m}, solution ${a + 1}`)).join("<span>;</span>")}${one ? "" : "<span>)</span>"}${R.length > 1 && !done ? `<button type="button" class="ibtn sm" data-a="delrow" data-v="${i},${a}" aria-label="Retirer la solution ${a + 1}">${ic("x")}</button>` : ""}</div>`).join("");
    return `<div class="fd wide${cls}">${L}${rows}${done ? "" : `<div class="row"><button type="button" class="btn sm" data-a="addrow" data-v="${i}"${x.none ? " disabled" : ""}>${ic("plus")}Ajouter une solution</button><button type="button" class="btn sm" data-a="none" data-v="${i}" aria-pressed="${!!x.none}">Aucune solution</button></div>`}${res}</div>`;
  }
  return `<div class="fd${cls}">${L}${inp(`data-f="${i}"`, val, D, al)}${res}</div>`;
}
const palette = q => `<div class="pal"><div class="palk" role="group" aria-label="Insérer un symbole">${greekOf(q).map(g => `<button type="button" data-ins="${g}">${g}</button>`).join("")}<button type="button" data-ins="^" aria-label="exposant">x<sup>n</sup></button><button type="button" data-ins="/" aria-label="barre de fraction">a/b</button><button type="button" data-ins="√(" aria-label="racine carrée">√</button><button type="button" data-ins="ln(">ln</button><button type="button" data-ins="e^(" aria-label="exponentielle">e<sup>x</sup></button><button type="button" data-ins="(">(</button><button type="button" data-ins=")">)</button></div><output class="pv" aria-live="polite"></output></div>`;

/* st : { sel, vals[], txt, done, ok, ck[], fx } ; exam : ni correction ni validation ; mid : ce qui s’insère avant la correction */
function renderQ(q, st, exam, mid = "") {
  let h = head(q, exam) + `<div class="enonce">${tx(q.q)}</div>${q.qfig ? figsHtml(q.qfig) : ""}`;
  if (q.type === "qcm") {
    h += `<div class="opts${q.optsHtml || q.optFigs ? " gopts" : ""}${st.done ? " done" : ""}" role="radiogroup" aria-label="Propositions">` + q.opts.map((o, i) => {
      let c = "opt", m = "", k = LET[i].toUpperCase(); const sel = st.sel === i;
      if (st.done) { if (i === q.ans) { c += " good"; k = ic("check"); m = sel ? "Bonne réponse, la tienne" : "Bonne réponse"; } else if (sel) { c += " bad"; k = ic("x"); m = "Ta réponse"; } }
      else if (sel) c += " sel";
      return `<button type="button" class="${c}" role="radio" aria-checked="${sel}" data-a="opt" data-v="${i}" ${st.done ? "disabled" : ""}><span class="kb">${k}</span><span class="ot"><span class="vh">${LET[i]})</span> ${tx(o)}${q.optFigs ? fig(q.optFigs[i]) : ""}${m ? `<em>${m}</em>` : ""}</span></button>`;
    }).join("") + `</div>`;
  } else if (q.type === "calc") {
    let k = 0;
    h += q.parts.map(p => { const pal = !st.done && symb(p); return `<div class="part">${p.q ? `<p>${tx(p.q)}</p>` : ""}<div class="fields">${p.f.map(f => { const i = k++; return fieldHtml(f, i, st.vals?.[i], st.done); }).join("")}</div>${pal ? palette(q) : ""}${st.done ? `<div class="psol">${tx(p.sol)}${figsHtml(p.figs)}</div>` : ""}</div>`; }).join("");
  } else if (q.type === "open") {
    h += st.done ? (st.txt ? `<div class="mine"><h4>Ta réponse</h4><p>${esc(st.txt).replace(/\n/g, "<br>")}</p></div>` : "") : `<label class="txt">Ta réponse, sur papier ou ici<textarea data-txt rows="5" placeholder="Plan, mots-clés, formules. L’application ne note pas ce texte : elle te donne la correction et les points à vérifier.">${esc(st.txt || "")}</textarea></label>`;
    if (st.done) h += `<div class="check"><h4>Ta réponse contient-elle ces éléments ?</h4><ul>${q.check.map((c, i) => `<li><label><input type="checkbox" data-ck="${i}"${st.ck?.[i] ? " checked" : ""}${st.lock ? " disabled" : ""}> <span>${tx(c)}</span></label></li>`).join("")}</ul></div>`;
  } else if (!st.done) h += `<p class="info">Réponds à voix haute ou sur ta feuille, puis vérifie.</p>`;
  if (!exam && q.type === "open" && st.done) return h + correction(q) + mid;
  h += mid; if (st.done && !exam) h += correction(q);
  return h;
}
function setVal(st, q, el) { // range une saisie au bon endroit
  const i = +el.dataset.f, v = fieldsOf(q)[i][1], k = kind(v); st.vals ||= [];
  if (k === "mat") { const m = (st.vals[i] ||= v.map(r => r.map(() => ""))); m[+el.dataset.r][+el.dataset.k] = el.value; }
  else if (k === "set") { const x = (st.vals[i] ||= {}); x.r ||= [v.n.map(() => "")]; (x.r[+el.dataset.r] ||= [])[+el.dataset.k] = el.value; }
  else st.vals[i] = el.value;
}
const unreadOf = (q, vals) => fieldsOf(q).flatMap((f, i) => unread(f, vals?.[i]).map(t => ({ i, t })));

/* ----- ce qui part dans le Cahier Rouge : la réponse donnée, telle quelle ----- */
const wrongOf = (q, a) => !a ? null : q.type === "qcm" ? (a.sel == null ? null : { sel:a.sel }) : q.type === "calc" ? { vals:clone(a.vals || []) } : { txt:String(a.txt || ""), ck:clone(a.ck || []) };
const kv = (f, x) => `<span>${f[0] ? tx(f[0]) + (/[=:?]\s*$/.test(plain(f[0])) ? " " : "\u00a0: ") : ""}<b>${x}</b></span>`;
function givenVal(f, x) { // une valeur tapée, mise en forme si elle est lisible
  const v = f[1], k = kind(v), one = s => { const t = String(s ?? "").trim(); return t ? (/^[-−+]?[\d.,\s]+$/.test(t) ? esc(t) : showX(t) || esc(t)) : "vide"; };
  if (k === "opt") return x == null || x === "" ? "vide" : tx(v.opt[+x] ?? "vide");
  if (k === "mat") return Array.isArray(x) ? `<table class="mx">${v.map((r, i) => `<tr>${r.map((_, j) => `<td>${one(x[i]?.[j])}</td>`).join("")}</tr>`).join("")}</table>` : "vide";
  if (k === "set") return !x ? "vide" : x.none ? "aucune solution" : rowsOf(x).map(r => v.n.length === 1 ? `${v.n[0]} = ${one(r[0])}` : `(${r.map(one).join(" ; ")})`).join("<br>") || "vide";
  return one(x);
}
/* exercice à plusieurs parties : quand deux champs portent le même nom, les réponses sont rangées par partie */
const partTag = (p, n) => plain(p.q || "").match(/^\s*(\d+(?:\.\d+)*[a-z]?|[a-z](?=\)))(?=[.)])/i)?.[1] || `Partie ${n + 1}`;
function perPart(q, val) {
  const F = fieldsOf(q), dup = q.parts.length > 1 && new Set(F.map(f => plain(f[0]))).size < F.length; let i = 0;
  const L = q.parts.map((p, n) => { const s = p.f.map(f => val(f, i++)).join(""); return s && dup ? `<p class="exp"><span class="ptn">${partTag(p, n)}</span>${s}</p>` : s; });
  return dup ? L.join("") : `<p class="exp">${L.join("")}</p>`;
}
function wrongHtml(q, w) {
  if (q.type === "qcm") return w?.sel == null || !q.opts[w.sel] ? `<p class="info">Pas de réponse enregistrée.</p>` : `<p><b>${LET[w.sel].toUpperCase()}.</b> ${tx(q.opts[w.sel])}</p>${q.optFigs ? fig(q.optFigs[w.sel]) : ""}`;
  if (q.type === "calc") return w?.vals ? perPart(q, (f, i) => okField(f, w.vals[i]) ? "" : kv(f, givenVal(f, w.vals[i]))) : `<p class="info">Pas de réponse enregistrée.</p>`;
  const miss = q.type === "open" && w?.ck?.length ? q.check.filter((_, i) => !w.ck[i]) : [];
  return `${w?.txt ? `<p>${esc(w.txt).replace(/\n/g, "<br>")}</p>` : `<p class="info">${q.type === "card" ? "Réponse non trouvée." : "Réponse écrite sur papier."}</p>`}${miss.length && miss.length < q.check.length ? `<p class="info">Éléments oubliés\u00a0:</p><ul class="dots">${miss.map(c => `<li>${tx(c)}</li>`).join("")}</ul>` : ""}`;
}
function rightHtml(q) {
  if (q.type === "qcm") return `<p><b>${LET[q.ans].toUpperCase()}.</b> ${tx(q.opts[q.ans])}</p>${q.optFigs ? fig(q.optFigs[q.ans]) : ""}`;
  if (q.type === "calc") return perPart(q, f => kv(f, showField(f)));
  if (q.type === "open") return `<ul class="dots">${q.check.map(c => `<li>${tx(c)}</li>`).join("")}</ul>`;
  return tx(q.sol) + figsHtml(q.graph);
}

/* énoncé + corrigé complets, pour le Cahier Rouge et l’impression */
const fullQ = (q, mid = "") => `${head(q)}<div class="enonce">${tx(q.q)}</div>${figsHtml(q.qfig)}${q.type === "qcm" ? `<ol class="polist" type="A">${q.opts.map((o, i) => `<li class="${i === q.ans ? "ok" : ""}">${tx(o)}${i === q.ans ? ` ${ic("check", "ok")}<span class="vh">bonne réponse</span>` : ""}${q.optFigs ? fig(q.optFigs[i]) : ""}</li>`).join("")}</ol>` : ""}${q.type === "calc" ? q.parts.map(p => `<div class="part">${p.q ? `<p>${tx(p.q)}</p>` : ""}<p class="exp">${p.f.map(f => kv(f, showField(f))).join("")}</p><div class="psol">${tx(p.sol)}${figsHtml(p.figs)}</div></div>`).join("") : ""}${q.type === "open" ? `<div class="check"><h4>Éléments attendus</h4><ul class="dots">${q.check.map(c => `<li>${tx(c)}</li>`).join("")}</ul></div>` : ""}${mid}${correction(q)}`;

/* bouton présent sur chaque question, réussie ou non */
const pinBtn = k => { const e = S.nb[k], on = !!e?.man, t = on ? "Épinglée au Cahier Rouge" : e ? "Au Cahier Rouge" : "Ajouter au Cahier Rouge"; return `<button type="button" class="btn ghost pin${on ? " on" : ""}" data-a="pin" data-v="${k}" aria-pressed="${on}" aria-label="${t}">${ic(e ? "book" : "pin")}<span class="d-only">${t}</span><span class="m-only">${on ? "Épinglée" : e ? "Au Cahier" : "Épingler"}</span><kbd>F</kbd></button>`; };

// ============================================================
// PONT ENTRE LES DEUX MODULES
// QCM : clé « umons-revision-q1 » · Carnet : clé « aura_bento_os_v1 »
// La coque n'ajoute que « app_zenith_shell » : dernier module ouvert, thème automatique.
// Chaque module garde ses données. Une question ratée ou une note ne passe
// du QCM au Carnet que sur un clic.
// ============================================================
import { ERROR_TYPES, todayISO, uid } from './data.js';

// ---------- Les deux modules et leurs onglets ----------
export const SHELL_KEY = 'app_zenith_shell';
export const readShell = () => { try { return JSON.parse(localStorage.getItem(SHELL_KEY)) || {}; } catch { return {}; } };
export const writeShell = v => { try { localStorage.setItem(SHELL_KEY, JSON.stringify(v)); } catch { /* stockage indisponible : le module s'ouvrira sur l'accueil */ } };

export const MODULES = [
  { id: 'qcm', label: 'QCM', emoji: '🧩' },
  { id: 'carnet', label: 'Carnet', emoji: '📓' },
];
export const QCM_TABS = [
  { id: 'home', label: 'Focus', emoji: '🎯' },
  { id: 'mat', label: 'Matières', emoji: '📚' },
  { id: 'train', label: 'Entraînement', emoji: '✏️' },
  { id: 'exam', label: 'Examen blanc', emoji: '⏱️' },
  { id: 'carnet', label: 'Cahier Rouge', emoji: '📕' },
  { id: 'cal', label: 'Calendrier', emoji: '📅' },
  { id: 'syn', label: 'Synthèse', emoji: '🧠' },
  { id: 'form', label: 'Notions', emoji: '📐' },
  { id: 'prof', label: 'Professeur', emoji: '👩‍🏫' },
  { id: 'save', label: 'Sauvegarde', emoji: '💾' },
  { id: 'settings', label: 'Réglages', emoji: '⚙️' },
];
// Écran du QCM → onglet à allumer dans la barre
export const qcmTab = q => (q.tab === 'plan' ? 'mat' : q.tab === 'session' ? (q.kind === 'nb' ? 'carnet' : 'train') : q.tab);

// Adresses : « #/… » pour le QCM (inchangées), « #carnet/… » pour le Carnet
export const CARNET = '#carnet/';
// Certains aperçus interdisent de récrire l'adresse : on la change alors comme le ferait un lien
export const setUrl = (h, how = 'pushState') => {
  if (window.location.hash === h) return;
  try { window.history[how](null, '', h); } catch { window.location.hash = h; }
};

// ---------- Pomodoro du QCM, visible depuis le Carnet ----------
// Un petit magasin à part : toute l'application n'est pas redessinée chaque seconde.
let left = null;
const listeners = new Set();
export const qcmPomo = {
  set: v => { if (v?.t === left?.t && v?.rest === left?.rest) return; left = v; listeners.forEach(f => f()); },
  get: () => left,
  sub: f => { listeners.add(f); return () => listeners.delete(f); },
};

// ---------- Du HTML de cours vers du texte simple (formules comprises) ----------
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '−': '⁻', '-': '⁻', n: 'ⁿ', '*': '*', '∗': '*' };
const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉', '+': '₊', '−': '₋', '-': '₋' };
const small = (s, map, sign) => { const t = s.trim(); return t && [...t].every(c => map[c]) ? [...t].map(c => map[c]).join('') : `${sign}${t.length > 1 ? `(${t})` : t}`; };
const group = s => { const t = s.trim(); return /^[\p{L}\d.,′″₀-₉⁰-⁹²³¹]+$/u.test(t) || /^\([^()]*\)$/.test(t) ? t : `(${t})`; };
const BLOCK = /^(p|div|li|ul|ol|tr|table|h\d|section|figcaption)$/;
function lire(n) {
  if (n.nodeType === 3) return n.nodeValue.replace(/\s+/g, ' ');
  if (n.nodeType !== 1) return '';
  const t = n.localName, k = [...n.childNodes], all = () => k.map(lire).join(''), at = i => lire(k[i]);
  if (/^(figure|svg|script|style|button)$/.test(t)) return '';
  if (t === 'br') return '\n';
  if (n.classList.contains('ptn')) return `\n(${all()}) \u0001`; // numéro de partie, collé à ce qui suit
  if (t === 'msup') { const e = small(at(1), SUP, '^'); return at(0) + (/^\^[^(]$/.test(e) && /^[\p{L}\d(]/u.test(n.nextSibling?.textContent.trim() || '') ? `^(${e[1]})` : e); } // 2^(β)x, pas 2^βx
  if (t === 'sup') return small(all(), SUP, '^');
  if (t === 'sub' || t === 'msub') return t === 'sub' ? small(all(), SUB, '_') : at(0) + small(at(1), SUB, '_');
  if (t === 'msubsup') return at(0) + small(at(1), SUB, '_') + small(at(2), SUP, '^');
  if (t === 'mfrac') return `${group(at(0))}/${group(at(1))}`;
  if (t === 'msqrt') return `√${group(all())}`;
  if (t === 'mroot') return `${small(at(1), SUP, '^')}√${group(at(0))}`;
  if (t === 'mover') { const s = at(0).trim(), o = at(1).trim(); return o === '¯' || o === '^' ? s + (s.length === 1 ? (o === '¯' ? '\u0304' : '\u0302') : o === '¯' ? ' (moyenne)' : ' (estimé)') : `${s}${small(o, SUP, '^')}`; }
  if (t === 'munder') return `${at(0)} (${at(1).trim()}) `;
  if (t === 'munderover') return `${at(0)}${small(at(1), SUB, '_')}${small(at(2), SUP, '^')} `;
  if (t === 'mtable') return k.map(r => [...r.childNodes].map(c => lire(c).trim()).join(' ; ')).join(' | ');
  if (t === 'mo') { const o = all(); return /^[=≠<>≤≥⇒⇔→±]$/.test(o) || (/^[+−·]$/.test(o) && n.getAttribute('form') !== 'prefix') ? ` ${o} ` : o; }
  if (t === 'td' || t === 'th') return `${all().trim()}, `;
  if (BLOCK.test(t) || (t === 'span' && n.parentElement?.classList.contains('exp'))) return `\n${all()}\n`;
  return all();
}
// Une seule ligne : les paragraphes et les puces sont séparés par une ponctuation
export function texte(html) {
  const box = new DOMParser().parseFromString(html, 'text/html').body; // document inerte : rien ne s'y charge ni ne s'y lance
  return lire(box).replace(/\u0001\n*/g, '').split('\n').map(s => s.replace(/\s+/g, ' ').replace(/,\s*$/, '').trim()).filter(Boolean)
    .reduce((a, s) => (a ? `${a}${/[.:;,!?…]$/.test(a) ? ' ' : ' ; '}${s}` : s), '');
}
export const couper = (s, n) => { if (s.length <= n) return s; const c = s.slice(0, n), i = c.lastIndexOf(' '); return `${c.slice(0, i > n * 0.6 ? i : n).replace(/[\s,;:.(]+$/, '')}…`; };
const phrase = s => (/[.!?…]$/.test(s) ? s : `${s}.`);

// ---------- Question ratée → fiche du Carnet Rouge ----------
const SUBJECT = { micro: 'micro', math: 'math', stat: 'stats', droit: 'droit' };
const TYPE = { methode: ERROR_TYPES[0], concept: ERROR_TYPES[1], calc: ERROR_TYPES[2], inatt: ERROR_TYPES[2] };
export const subjectOf = course => SUBJECT[course] || 'micro';
export const errorId = key => `qcm-${key}`;
export const errorFromQcm = d => ({
  id: errorId(d.key), sub: subjectOf(d.course), type: TYPE[d.cause] || ERROR_TYPES[0], severity: 3,
  chapter: `${texte(d.chapter)} (${d.ref})`,
  cause: `${phrase(couper(texte(d.q), 420))} Ma réponse : ${d.mine ? phrase(couper(texte(d.mine).replace(/^Réponse (?=non trouvée|écrite)/, ''), 220)) : 'aucune.'}`,
  rule: `${d.reflex ? `${phrase(couper(texte(d.reflex), 360))} ` : ''}Bonne réponse : ${phrase(couper(texte(d.right), 360))}`,
  stage: 0, createdAt: todayISO(), image: null,
});
// ---------- Note → post-it du Lab ----------
const NOTE_COLORS = ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981', '#f43f5e'];
export const noteFromQcm = (text, n) => ({ id: uid('n'), text, color: NOTE_COLORS[n % 5] });

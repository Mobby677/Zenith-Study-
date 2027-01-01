// ============================================================
// DONNÉES, RÈGLES MÉTIER, PERSISTANCE ET MIGRATION
// ============================================================
export const STORAGE_KEY = 'aura_bento_os_v1';
export const LEGACY_AURA = 'aura_os_3d_liquid_glass_v2'; // Site 1
export const LEGACY_BENTO = 'bentolab_liquid_glass_v1'; // Site 2
const APP_ID = 'aura-bento-os';

const subject = (id, name, short, rgb, ects) => ({
  id, name, short, ects,
  color: `rgb(${rgb})`,
  text: `var(--s-${id})`,
  glow: `rgba(${rgb}, 0.35)`,
  bg: `rgba(${rgb}, 0.16)`,
});

export const SUBJECTS = [
  subject('micro', 'Microéconomie', 'Micro', '6, 182, 212', 6),
  subject('stats', 'Statistique descriptive', 'Stats', '139, 92, 246', 5),
  subject('math', 'Math 1', 'Math 1', '59, 130, 246', 6),
  subject('compta', 'Comptabilité', 'Compta', '16, 185, 129', 5),
  subject('droit', 'Droit civil', 'Droit', '245, 158, 11', 5),
  subject('esp', 'Espagnol', 'Espagnol', '244, 63, 94', 3),
];
export const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));
const ID_BY_NAME = Object.fromEntries(SUBJECTS.map(s => [s.name, s.id]));

export const J_STEPS = [0, 1, 3, 7, 14, 30];
export const ERROR_TYPES = ['Méthode', 'Concept flou', 'Calcul/Étourderie', 'Gestion du temps'];
export const HEAL_STAGES = ['Critique', 'Fragile', 'En consolidation', 'Guérie'];
export const CHAPTER_STATUS = ['À faire', 'En cours', 'À revoir', 'Maîtrisé'];
export const PRIORITIES = ['Haute', 'Moyenne', 'Basse'];
export const DAILY_GOAL = 6;
export const XP_PER_LEVEL = 500;

export const WALLPAPERS = [
  { id: 'aura', name: 'Focus Aura Mesh', desc: 'Orbes fluides et trame légère' },
  { id: 'nebula', name: 'Nebula Vortex', desc: 'Violet profond et magenta' },
  { id: 'synthwave', name: 'Synthwave Grid', desc: 'Grille 3D néon rétro-futuriste' },
  { id: 'ocean', name: 'Deep Ocean Caustics', desc: 'Lueurs abyssales cyan' },
  { id: 'golden', name: 'Golden Hour', desc: 'Ambre chaud et crépuscule' },
];

export const QUOTES = [
  'La discipline bat le talent quand le talent ne travaille pas.',
  "Chaque erreur guérie dans le Carnet Rouge est un point gagné à l'examen.",
  'Un bloc de 50 minutes sans distraction vaut 3 heures de lecture passive.',
  "L'excellence est une habitude, pas un acte isolé.",
];

export const ENERGY_LEVELS = [
  { id: 'tired', label: 'Fatigué', emoji: '😴', mode: '25/5', work: 1500, rest: 300, border: 'rgba(251, 191, 36, 0.35)', glow: 'rgba(251, 191, 36, 0.2)', desc: 'Mode doux recommandé : 25/5' },
  { id: 'medium', label: 'Moyen', emoji: '🙂', mode: '45/10', work: 2700, rest: 600, border: 'rgba(56, 189, 248, 0.35)', glow: 'rgba(56, 189, 248, 0.2)', desc: 'Rythme équilibré : 45/10' },
  { id: 'focus', label: 'Focus', emoji: '⚡', mode: '50/10', work: 3000, rest: 600, border: 'rgba(99, 102, 241, 0.42)', glow: 'rgba(99, 102, 241, 0.25)', desc: 'Deep Work classique : 50/10' },
  { id: 'god', label: 'God Mode', emoji: '🔥', mode: '90/20', work: 5400, rest: 1200, border: 'rgba(236, 72, 153, 0.48)', glow: 'rgba(236, 72, 153, 0.3)', desc: 'Immersion totale : 90/20' },
];
export const energyOf = id => ENERGY_LEVELS.find(e => e.id === id) || ENERGY_LEVELS[2];

export const STUDY_TYPES = [
  { id: 'lecture', label: 'Lecture', target: 20, color: '#3b82f6' },
  { id: 'recall', label: 'Active Recall', target: 40, color: '#8b5cf6' },
  { id: 'exams', label: 'Examens', target: 40, color: '#10b981' },
];

export const MICRO_CHECKS = [
  { id: 'mc1', label: '30 min de Maths' },
  { id: 'mc2', label: '1 session Active Recall' },
  { id: 'mc3', label: 'Relecture Carnet Rouge' },
];

// ---------- Dates (heure locale, pas UTC : évite un décalage d'un jour après minuit) ----------
const isoOf = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const todayISO = () => isoOf(new Date());
export const addDays = (iso, n) => {
  const d = new Date(iso + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return isoOf(d);
};
export const daysUntil = iso => Math.max(0, Math.round((new Date(iso + 'T12:00:00') - new Date(todayISO() + 'T12:00:00')) / 86400000));
export const dayLabel = iso => new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { weekday: 'short', day: 'numeric' });
export const shortDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'short' });
export const formatTime = sec => {
  const h = Math.floor(sec / 3600);
  const mm = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return h > 0 ? `${String(h).padStart(2, '0')}:${mm}:${ss}` : `${mm}:${ss}`;
};
let counter = 0;
export const uid = p => `${p}${Date.now().toString(36)}${(counter++).toString(36)}`;

// ---------- Méthode des J : une seule vérité, la date due ----------
export const jDue = j => addDays(j.start, J_STEPS[Math.min(j.stage, 5)]);
export const jConsolidated = j => j.done || j.stage >= 4;
export const jIsDue = j => !j.done && jDue(j) <= todayISO();
export const jIsLate = j => !j.done && jDue(j) < todayISO();
export const jRetention = j => Math.min(99, 42 + j.stage * 11);
export const planOn = (j, date) => ({ ...j, start: addDays(date, -J_STEPS[Math.min(j.stage, 5)]) });

// Règle des 2 matières par jour, avec exception pour Microéconomie
export const canAddSubject = (list, sub, max = 2) => list.includes(sub) || sub === 'micro' || list.length < max;
export const heavySubjectsOn = (sessions, date, exceptId) =>
  [...new Set(sessions.filter(j => !j.done && j.heavy && j.id !== exceptId && jDue(j) === date).map(j => j.sub))];

export function spreadLate(sessions, max) {
  let list = sessions;
  let n = 0;
  sessions.filter(jIsLate).sort((a, b) => jDue(a).localeCompare(jDue(b))).forEach(j => {
    const days = [0, 1, 2, 3, 4].map(k => addDays(todayISO(), (n + k) % 5));
    const ok = d => !j.heavy || canAddSubject(heavySubjectsOn(list, d, j.id), j.sub, max);
    const target = days.find(ok) || days[0];
    list = list.map(x => (x.id === j.id ? planOn(x, target) : x));
    n++;
  });
  return list;
}
export const pullLateToToday = sessions => sessions.map(j => (jIsLate(j) ? planOn(j, todayISO()) : j));

// ---------- Moyenne ECTS ----------
export const mentionOf = g => (g >= 18 ? 'La Plus Grande Distinction' : g >= 16 ? 'Grande Distinction' : g >= 14 ? 'Distinction' : g >= 12 ? 'Satisfaction' : 'À consolider');
export function computeGpa(syllabus, target) {
  let sum = 0, graded = 0, left = 0;
  const curve = [];
  [...syllabus].sort((a, b) => a.examDate.localeCompare(b.examDate)).forEach(s => {
    const { ects, short } = SUBJECT_MAP[s.id];
    const g = parseFloat(s.grade);
    if (Number.isFinite(g)) {
      sum += g * ects;
      graded += ects;
      curve.push({ label: short, avg: sum / graded });
    } else left += ects;
  });
  const avg = graded ? sum / graded : 0;
  return { avg, graded, left, curve, mention: graded ? mentionOf(avg) : 'Aucune note', needed: left ? (target * (graded + left) - sum) / left : null };
}

// ---------- Données d'exemple ----------
const blankDay = date => ({ date, hours: 0, focus: 0, blocks: [] });
function seedHeatmap() {
  const t = todayISO();
  return Array.from({ length: 90 }, (_, k) => {
    const i = 89 - k;
    const date = addDays(t, -i);
    const sunday = new Date(date + 'T12:00:00').getDay() === 0;
    const base = Math.random() * (sunday ? 2.5 : 5.2) * (i < 24 ? 1.5 : 0.75);
    const hours = Math.round((i < 8 ? 3.8 + Math.random() * 2.4 : base) * 10) / 10;
    if (!hours) return blankDay(date);
    const count = Math.max(1, Math.min(4, Math.round(hours / 1.5)));
    const blocks = Array.from({ length: count }, (_, b) => ({
      sub: SUBJECTS[(i + b * 2) % SUBJECTS.length].id,
      duration: Math.round((hours / count) * 60),
      mode: ['Lecture', 'Active Recall'][b] || 'Examens',
    }));
    return { date, hours, focus: Math.round(68 + Math.random() * 28), blocks };
  });
}
const course = (id, done, total, prevPct, prio, examDate, hoursLeft, grade, chapters) => ({
  id, done, total, prevPct, prio, examDate, hoursLeft, grade,
  chapters: chapters.map(([title, status], i) => ({ id: `${id}-${i}`, title, status })),
});
const blankDaily = () => ({ date: todayISO(), pomo: 0, water: 0, checks: [] });

export function createDefaultState() {
  const t = todayISO();
  const ago = n => addDays(t, -n);
  return {
    app: APP_ID,
    theme: 'dark',
    perfMode: false,
    motion: 'full',
    dockPinned: false,
    energy: 'focus',
    dailyMaxHeavy: 2,
    xp: 860,
    pomoCompleted: 4,
    bossWins: 1,
    targetGpa: 16,
    daily: { ...blankDaily(), pomo: 1, water: 4 },
    wallpaper: { mode: 'preset', preset: 'aura', blur: 14, darkness: 0.3, glassOpacity: 0.46 },
    ratio: { lecture: 22, recall: 43, exams: 35 },
    dailySubjects: ['micro', 'math'],
    syllabus: [
      course('micro', 64, 91, 58, 'Haute', '2027-01-11', 18, 15.5, [['Théorie du consommateur & TMS', 'Maîtrisé'], ['Élasticités & Effet Slutsky', 'En cours'], ['Monopole & Oligopole de Cournot', 'À revoir']]),
      course('stats', 20, 48, 48, 'Haute', '2027-01-14', 14, 14, [['Indicateurs de tendance centrale', 'Maîtrisé'], ['Dispersion & Boxplot', 'En cours'], ['Covariance & Régression linéaire', 'À faire']]),
      course('math', 33, 60, 46, 'Haute', '2027-01-18', 20, '', [['Dérivées partielles & Gradient', 'Maîtrisé'], ['Optimisation de Lagrange', 'En cours'], ['Matrices & Hessien bordé', 'À revoir']]),
      course('compta', 45, 80, 52, 'Haute', '2027-01-25', 15, 16, [['Bilan & Compte de résultat', 'Maîtrisé'], ['Amortissements & Dépréciations', 'En cours'], ['Écritures d’inventaire', 'À faire']]),
      course('droit', 10, 55, 24, 'Moyenne', '2027-01-21', 12, '', [['Sources du droit & Personnalité', 'En cours'], ['Formation & Validité du contrat', 'À faire'], ['Responsabilité civile extracontractuelle', 'À faire']]),
      course('esp', 60, 62, 90, 'Basse', '2027-01-28', 4, 17.5, [['Vocabulaire économique & commercial', 'Maîtrisé'], ['Subjonctif & Concordance', 'Maîtrisé']]),
    ],
    jSessions: [
      { id: 'j1', sub: 'micro', title: 'Élasticités & TMS', start: ago(4), stage: 1, done: false, heavy: true },
      { id: 'j2', sub: 'math', title: 'Optimisation de Lagrange', start: ago(8), stage: 2, done: false, heavy: true },
      { id: 'j3', sub: 'compta', title: 'Amortissements linéaires', start: t, stage: 0, done: false, heavy: true },
      { id: 'j4', sub: 'micro', title: 'Monopole discriminant', start: ago(1), stage: 1, done: false, heavy: true },
      { id: 'j5', sub: 'stats', title: 'Covariance & R²', start: addDays(t, 2), stage: 0, done: false, heavy: true },
      { id: 'j6', sub: 'droit', title: 'Conditions de validité contrat', start: addDays(t, 3), stage: 0, done: false, heavy: true },
      { id: 'j7', sub: 'esp', title: 'Vocabulaire macro & presse', start: ago(14), stage: 4, done: true, heavy: false },
      { id: 'j8', sub: 'math', title: 'Hessien bordé : exos types', start: addDays(t, 2), stage: 2, done: false, heavy: true },
    ],
    errors: [
      { id: 'e1', sub: 'micro', type: 'Méthode', severity: 5, chapter: 'Monopole', cause: 'Confusion entre prix P et recette marginale Rm à l’optimum.', rule: 'Toujours résoudre Rm = Cm pour Q*, puis réinjecter Q* dans P(Q) (demande).', stage: 0, createdAt: ago(2), image: null },
      { id: 'e2', sub: 'math', type: 'Calcul/Étourderie', severity: 4, chapter: 'Hessien bordé', cause: 'Erreur de signe sur le mineur principal d’ordre 3.', rule: 'Pour un maximum sous contrainte, vérifier que |H₃| > 0 en isolant -g_x².', stage: 1, createdAt: ago(4), image: null },
      { id: 'e3', sub: 'stats', type: 'Concept flou', severity: 3, chapter: 'Régression linéaire', cause: 'Mauvaise interprétation du R² proche de 0,7.', rule: 'R² = 0,70 signifie que 70% de la variance de Y est expliquée par la droite.', stage: 2, createdAt: ago(6), image: null },
      { id: 'e4', sub: 'compta', type: 'Calcul/Étourderie', severity: 3, chapter: 'Amortissements', cause: 'Oubli du prorata temporis en mois lors de l’achat en cours d’année.', rule: 'Compter les mois à partir du mois de mise en service (inclus).', stage: 3, createdAt: ago(10), image: null },
      { id: 'e5', sub: 'droit', type: 'Gestion du temps', severity: 4, chapter: 'Cas pratique contrat', cause: 'Trop de temps passé sur les faits au détriment du syllogisme juridique.', rule: 'Max 5 min pour les faits, puis Majeure → Mineure → Conclusion.', stage: 0, createdAt: ago(1), image: null },
    ],
    flashcards: [
      { id: 'f1', sub: 'micro', q: 'Condition d’équilibre du consommateur ?', a: 'TMS = Px / Py (avec Px·X + Py·Y = R)', next: 'J+1', mastered: false },
      { id: 'f2', sub: 'stats', q: 'Que mesure le coefficient de détermination R² ?', a: 'La part de la variance totale de Y expliquée par la droite de régression.', next: 'J+3', mastered: false },
      { id: 'f3', sub: 'compta', q: 'Équation fondamentale du bilan ?', a: 'Actif = Passif (Capitaux propres + Dettes)', next: 'J+7', mastered: true },
      { id: 'f4', sub: 'droit', q: 'Quelles sont les conditions de validité d’un contrat ?', a: 'Consentement libre et éclairé, capacité, objet licite et cause licite.', next: 'J+1', mastered: false },
      { id: 'f5', sub: 'math', q: 'Condition nécessaire d’extremum sous contrainte ?', a: 'Annulation du gradient du Lagrangien (∇L = 0).', next: 'J+3', mastered: false },
      { id: 'f6', sub: 'esp', q: 'Traduire "L’offre et la demande" en espagnol ?', a: 'La oferta y la demanda.', next: 'J+14', mastered: true },
    ],
    quickTasks: [
      { id: 'q1', text: 'Annale Microéconomie 2025', done: false },
      { id: 'q2', text: 'Refaire 3 exos Lagrange', done: true },
    ],
    plan: [
      { id: 'p1', time: '08:30 – 09:20', title: 'Microéconomie · Annales', done: true },
      { id: 'p2', time: '09:30 – 10:20', title: 'Microéconomie · Carnet Rouge', done: false },
      { id: 'p3', time: '10:35 – 11:25', title: 'Math 1 · Lagrange', done: false },
      { id: 'p4', time: '11:35 – 12:25', title: 'Math 1 · Exercices types', done: false },
    ],
    routines: [
      { id: 'r1', title: 'Sprint Maths 30 min', sub: 'math', duration: '30m', done: false },
      { id: 'r2', title: 'Anki Espagnol 15 min', sub: 'esp', duration: '15m', done: true },
      { id: 'r3', title: 'Relecture Carnet Rouge', sub: 'micro', duration: '10m', done: false },
    ],
    notes: [
      { id: 'n1', text: 'Refaire l’annale Microéconomie 2025 avant vendredi.', color: '#06b6d4' },
      { id: 'n2', text: 'Vérifier les mineurs du Hessien bordé (Math 1).', color: '#8b5cf6' },
    ],
    heatmap: seedHeatmap(),
    distractions: [],
  };
}

// ---------- Normalisation : aucun fichier importé ne peut casser l'interface ----------
const num = (v, d, min = 0, max = 1e9) => (Number.isFinite(+v) && v !== '' && v !== null ? Math.min(max, Math.max(min, +v)) : d);
const str = v => (typeof v === 'string' ? v : v == null ? '' : String(v));
const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v));
const arr = v => (Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : []);
const oneOf = (v, list, d) => (list.includes(v) ? v : d);

export function normalize(raw) {
  const d = createDefaultState();
  const s = { ...d, ...raw };
  const today = todayISO();
  const seen = new Set();
  const withId = (x, p) => {
    let id = str(x.id);
    if (!id || seen.has(p + id)) id = uid(p);
    seen.add(p + id);
    return id;
  };
  const known = x => SUBJECT_MAP[x.sub];
  const w = s.wallpaper && typeof s.wallpaper === 'object' ? s.wallpaper : {};
  const r = s.ratio && typeof s.ratio === 'object' ? s.ratio : {};
  const daily = s.daily && typeof s.daily === 'object' ? s.daily : {};
  const sameDay = daily.date === today;
  const days = new Map(arr(s.heatmap).filter(x => isDate(x.date)).map(x => [x.date, x]));
  return {
    app: APP_ID,
    theme: oneOf(s.theme, ['dark', 'light'], 'dark'),
    perfMode: !!s.perfMode,
    motion: oneOf(s.motion, ['full', 'auto'], 'full'),
    dockPinned: !!s.dockPinned,
    energy: energyOf(s.energy).id,
    dailyMaxHeavy: num(s.dailyMaxHeavy, 2, 1, 6),
    xp: Math.round(num(s.xp, 0)),
    pomoCompleted: Math.round(num(s.pomoCompleted, 0)),
    bossWins: Math.round(num(s.bossWins, 0)),
    targetGpa: num(s.targetGpa, 16, 0, 20),
    daily: sameDay
      ? { date: today, pomo: num(daily.pomo, 0), water: num(daily.water, 0), checks: MICRO_CHECKS.map(m => m.id).filter(id => (daily.checks || []).includes(id)) }
      : blankDaily(),
    wallpaper: {
      mode: oneOf(w.mode, ['preset', 'image', 'video'], 'preset'),
      preset: oneOf(w.preset, WALLPAPERS.map(p => p.id), 'aura'),
      blur: num(w.blur, 14, 0, 40), darkness: num(w.darkness, 0.3, 0, 0.85), glassOpacity: num(w.glassOpacity, 0.46, 0.2, 0.85),
    },
    ratio: { lecture: num(r.lecture, 0), recall: num(r.recall, 0), exams: num(r.exams, 0) },
    dailySubjects: [...new Set(Array.isArray(s.dailySubjects) ? s.dailySubjects : [])].filter(x => SUBJECT_MAP[x]),
    syllabus: SUBJECTS.map(sub => {
      const base = d.syllabus.find(x => x.id === sub.id);
      const x = { ...base, ...arr(s.syllabus).find(y => y.id === sub.id) };
      const total = Math.round(num(x.total, base.total, 0, 9999));
      return {
        id: sub.id, total, done: Math.round(num(x.done, 0, 0, total)),
        prevPct: num(x.prevPct, 0, 0, 100), prio: oneOf(x.prio, PRIORITIES, 'Moyenne'),
        examDate: isDate(x.examDate) ? x.examDate : base.examDate,
        hoursLeft: num(x.hoursLeft, 0, 0, 999), grade: x.grade === '' ? '' : num(x.grade, '', 0, 20),
        chapters: arr(x.chapters).map(c => ({ id: withId(c, 'c'), title: str(c.title), status: oneOf(c.status, CHAPTER_STATUS, 'À faire') })),
      };
    }),
    jSessions: arr(s.jSessions).filter(known).map(j => ({ id: withId(j, 'j'), sub: j.sub, title: str(j.title), start: isDate(j.start) ? j.start : today, stage: Math.round(num(j.stage, 0, 0, 5)), done: !!j.done, heavy: j.heavy !== false })),
    errors: arr(s.errors).filter(known).map(e => ({ id: withId(e, 'e'), sub: e.sub, type: oneOf(e.type, ERROR_TYPES, 'Méthode'), severity: Math.round(num(e.severity, 3, 1, 5)), chapter: str(e.chapter), cause: str(e.cause), rule: str(e.rule), stage: Math.round(num(e.stage, 0, 0, 3)), createdAt: isDate(e.createdAt) ? e.createdAt : today, image: typeof e.image === 'string' && e.image.startsWith('data:image/') ? e.image : null })),
    flashcards: arr(s.flashcards).filter(known).map(f => ({ id: withId(f, 'f'), sub: f.sub, q: str(f.q), a: str(f.a), next: /^J\+\d+$/.test(f.next) ? f.next : 'J+1', mastered: !!f.mastered })),
    quickTasks: arr(s.quickTasks).map(q => ({ id: withId(q, 'q'), text: str(q.text), done: !!q.done })),
    plan: arr(s.plan).map(p => ({ id: withId(p, 'p'), time: str(p.time), title: str(p.title), done: sameDay && !!p.done })),
    routines: arr(s.routines).filter(known).map(x => ({ id: withId(x, 'r'), title: str(x.title), sub: x.sub, duration: str(x.duration), done: sameDay && !!x.done })),
    notes: arr(s.notes).map(n => ({ id: withId(n, 'n'), text: str(n.text), color: /^#[0-9a-f]{6}$/i.test(n.color) ? n.color : '#06b6d4' })),
    heatmap: Array.from({ length: 90 }, (_, k) => {
      const date = addDays(today, k - 89);
      const x = days.get(date);
      return x ? { date, hours: num(x.hours, 0, 0, 24), focus: num(x.focus, 0, 0, 100), blocks: arr(x.blocks).filter(known).map(b => ({ sub: b.sub, duration: num(b.duration, 0), mode: str(b.mode) })) } : blankDay(date);
    }),
    distractions: arr(s.distractions).map(x => ({ time: str(x.time), date: isDate(x.date) ? x.date : '' })).slice(-200),
  };
}

// ---------- Migration : les deux anciens sites sont additionnés, jamais écrasés ----------
const S2_TYPES = { Calcul: 'Calcul/Étourderie', 'Étourderie': 'Calcul/Étourderie', 'Théorie': 'Concept flou', 'Méthode': 'Méthode' };
// Cartes d'exemple du Site 2 déjà présentes, mieux formulées, dans le Site 1
const S2_TWIN_CARDS = ['Que mesure le coefficient R² ?', 'Conditions de validité d’un contrat ?', 'Traduire "L’offre et la demande" ?'];

const fromAura = s1 => ({
  ...s1,
  daily: { ...blankDaily(), water: num(s1.hydration, 0) },
  syllabus: arr(s1.syllabus).map(x => ({ ...x, prio: x.prio || (x.priority ? 'Haute' : undefined) })).map(x => (x.prio ? x : (({ prio, ...rest }) => rest)(x))),
});

const mergeList = (a, b, key) => {
  const keys = new Set(a.map(key));
  return [...a, ...b.filter(x => !keys.has(key(x)))];
};

export function mergeLegacy(s1, s2) {
  if (!s1 && !s2) return null;
  const base = s1 ? fromAura(s1) : { xp: 0, pomoCompleted: 0, bossWins: 0, jSessions: [], errors: [], heatmap: [], daily: blankDaily() };
  if (!s2) return normalize(base);
  const id = name => ID_BY_NAME[name];
  const d = createDefaultState();
  const out = { ...d, ...base };
  const low = v => str(v).trim().toLowerCase();

  out.xp = num(base.xp, 0) + num(s2.xp, 0);
  out.pomoCompleted = num(base.pomoCompleted, 0) + num(s2.pomoSessions, 0);
  out.daily = { ...out.daily, pomo: num(s2.pomoSessions, 0) };
  out.jSessions = mergeList(arr(out.jSessions), arr(s2.jItems).map(j => ({ id: `s2j${j.id}`, sub: id(j.sub), title: j.title, start: j.start, stage: j.stage, done: false, heavy: j.sub !== 'Espagnol' })), j => j.sub + low(j.title));
  out.errors = mergeList(arr(out.errors), arr(s2.errors).map(e => ({ id: `s2e${e.id}`, sub: id(e.sub), type: S2_TYPES[e.type], severity: 3, chapter: e.topic, cause: e.cause, rule: e.fix, stage: e.done ? 3 : 0 })), e => e.sub + low(e.chapter) + low(e.rule));
  out.flashcards = mergeList(arr(out.flashcards), arr(s2.cards).filter(c => !S2_TWIN_CARDS.includes(c.q)).map(c => ({ sub: id(c.sub), q: c.q, a: c.a })), c => c.sub + low(c.q));
  if (Array.isArray(s2.quickTasks)) out.quickTasks = s2.quickTasks;
  if (Array.isArray(s2.plan)) out.plan = s2.plan;
  if (Array.isArray(s2.dailySubjects)) out.dailySubjects = s2.dailySubjects.map(id);
  if (!s1 && s2.targetGpa) out.targetGpa = s2.targetGpa;
  out.syllabus = SUBJECTS.map(sub => {
    const x = { ...d.syllabus.find(y => y.id === sub.id), ...arr(out.syllabus).find(y => y.id === sub.id) };
    const c = arr(s2.courses).find(y => y.name === sub.name);
    const ex = arr(s2.exams).find(y => y.sub === sub.name);
    if (c && (!s1 || x.grade === '')) x.grade = c.grade;
    if (ex) { x.prio = ex.prio; if (!s1) x.examDate = ex.date; }
    return x;
  });
  // Le Site 2 ne datait pas ses cases : la dernière correspond à aujourd'hui
  if (Array.isArray(s2.heatmap)) {
    const map = new Map(arr(out.heatmap).map(x => [x.date, x]));
    s2.heatmap.forEach((h, i) => {
      const date = addDays(todayISO(), i - s2.heatmap.length + 1);
      const cur = map.get(date) || blankDay(date);
      map.set(date, { ...cur, hours: Math.max(cur.hours, num(h, 0)) });
    });
    out.heatmap = [...map.values()];
  }
  return normalize(out);
}

// Reconnaît une sauvegarde du nouveau site, du Site 1 ou du Site 2
export function readBackup(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (raw.app === APP_ID) return normalize(raw);
  if (Array.isArray(raw.jItems)) return mergeLegacy(null, raw);
  if (Array.isArray(raw.jSessions)) return mergeLegacy(raw, null);
  return null;
}

export function loadState(storage) {
  const read = k => {
    try { return JSON.parse(storage.getItem(k) || 'null'); } catch { return null; }
  };
  const own = read(STORAGE_KEY);
  if (own) return normalize(own);
  try {
    const merged = mergeLegacy(read(LEGACY_AURA), read(LEGACY_BENTO));
    if (merged) return merged;
  } catch { /* anciennes données illisibles : elles restent intactes dans leurs clés */ }
  return createDefaultState();
}

// ---------- Indicateurs dérivés ----------
export function computeStats(state) {
  const { syllabus, jSessions, errors, heatmap, targetGpa } = state;
  const pct = (a, b, d) => (b ? (a / b) * 100 : d);
  const sum = f => syllabus.reduce((n, s) => n + f(s), 0);
  const healed = errors.filter(e => e.stage === 3).length;
  const jDone = jSessions.filter(jConsolidated).length;
  const mastery = Math.round(pct(sum(s => s.done), sum(s => s.total), 0) * 0.45 + pct(jDone, jSessions.length, 50) * 0.25 + pct(healed, errors.length, 100) * 0.3);

  let best = 0, run = 0;
  heatmap.forEach(d => { run = d.hours > 0 ? run + 1 : 0; best = Math.max(best, run); });
  // Une journée pas encore commencée ne casse pas la série
  let i = heatmap.length - 1, streak = 0;
  if (i >= 0 && !heatmap[i].hours) i--;
  for (; i >= 0 && heatmap[i].hours > 0; i--) streak++;

  const gpa = computeGpa(syllabus, targetGpa);
  const t = todayISO();
  const byDate = [...syllabus].sort((a, b) => a.examDate.localeCompare(b.examDate));
  const nextExam = byDate.find(s => s.examDate >= t) || null;
  const trophy = (id, name, desc, icon, tier, value, goal, unit = '') => ({ id, name, desc, icon, tier, unlocked: value >= goal, progress: `${Math.min(value, goal) % 1 ? value.toFixed(1) : Math.min(value, goal)}/${goal}${unit}`, ratio: Math.min(1, value / goal) });
  return {
    mastery, streak, best, healed, jDone, gpa, nextExam,
    totalHours: Math.round(heatmap.reduce((n, d) => n + d.hours, 0)),
    activeDays: heatmap.filter(d => d.hours > 0).length,
    openErrors: errors.length - healed,
    due: jSessions.filter(jIsDue).length,
    late: jSessions.filter(jIsLate),
    courses: syllabus.map(s => {
      const cur = s.total ? Math.round((s.done / s.total) * 100) : 0;
      return { ...s, cur, delta: cur - s.prevPct };
    }).sort((a, b) => b.delta - a.delta),
    trophies: [
      trophy('t1', 'Premier bloc', 'Terminer 1 session de focus', '🔥', 'Bronze', state.pomoCompleted, 1),
      trophy('t2', 'Série de 7 jours', 'Étudier 7 jours d’affilée', '⚡', 'Argent', streak, 7, 'j'),
      trophy('t3', 'Sniper Carnet Rouge', 'Guérir 1 erreur définitivement', '🎯', 'Argent', healed, 1),
      trophy('t4', 'Boss Fight Vaincu', 'Terminer une simulation d’examen', '👑', 'Or', state.bossWins, 1),
      trophy('t5', 'Distinction 16+', 'Atteindre une moyenne ECTS de 16/20', '🎓', 'Or', gpa.avg, 16),
      trophy('t6', 'Major 18+', 'Atteindre une moyenne ECTS de 18/20', '💎', 'Platine', gpa.avg, 18),
      trophy('t7', 'Maître d’Ebbinghaus', 'Consolider 5 chapitres avec la Méthode des J', '🧠', 'Or', jDone, 5),
      trophy('t8', 'Architecte du Syllabus', 'Atteindre 60% de maîtrise globale', '🏛️', 'Platine', mastery, 60, '%'),
    ],
  };
}

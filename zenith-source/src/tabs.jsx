// ============================================================
// ONGLETS D'ÉTUDE : Focus, Erreurs, Flashcards, Feuille, Syllabus, ECTS, Lab, Boss
// ============================================================
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play, Pause, RotateCcw, Volume2, VolumeX, Plus, Check, ChevronLeft, ChevronRight, Trash2, Target, Brain, PenTool, Eraser, Calculator,
  StickyNote, Wind, GraduationCap, ShieldAlert, Search, Coffee, EyeOff,
} from 'lucide-react';
import {
  SUBJECT_MAP, J_STEPS, ERROR_TYPES, HEAL_STAGES, CHAPTER_STATUS, PRIORITIES, DAILY_GOAL, ENERGY_LEVELS, STUDY_TYPES, todayISO, daysUntil, formatTime, uid,
} from './data.js';
import { useStore, useCountdown, CHANNELS, Glass, Page, Head, Bar, SubChip, SubjectSelect, Empty, Ring, GpaCurve } from './ui.jsx';

export const without = (list, id) => list.filter(x => x.id !== id);
export const edit = (list, id, patch) => list.map(x => (x.id === id ? { ...x, ...(typeof patch === 'function' ? patch(x) : patch) } : x));

export function FocusControls() {
  const { focus, switchPhase } = useStore();
  return (
    <div className="w-full flex gap-2">
      <button className="btn btn-main flex-1" onClick={e => { e.currentTarget.blur(); focus.toggle(); }}>
        {focus.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{focus.running ? 'Pause' : focus.fresh ? 'Démarrer' : 'Reprendre'}
      </button>
      <button className="btn" onClick={() => switchPhase()} aria-label={focus.phase === 'work' ? 'Passer en pause' : 'Reprendre le travail'}>{focus.phase === 'work' ? <><Coffee className="w-3.5 h-3.5" /><span className="max-sm:hidden">Passer en pause</span></> : <><Brain className="w-3.5 h-3.5" /><span className="max-sm:hidden">Reprendre le travail</span></>}</button>
      <button className="btn btn-icon" onClick={() => focus.reset()} aria-label="Remettre à zéro"><RotateCcw className="w-3.5 h-3.5" /></button>
    </div>
  );
}
export const PhaseChip = () => {
  const { focus, mode } = useStore();
  return <span className={`chip ${focus.phase === 'work' ? 'bg-sky-500/20 text-cy' : 'bg-emerald-500/20 text-em'}`}>{focus.phase === 'work' ? `Travail · ${mode.work / 60}m` : `Pause · ${mode.rest / 60}m`}</span>;
};

// ============================================================
// FOCUS
// ============================================================
export function Focus() {
  const { state, setState, focus, mode, applyMode, volumes, setVolume, muteAll, zen, toggleZen, logDistraction } = useStore();
  const today = state.distractions.filter(d => d.date === todayISO());
  const playing = CHANNELS.some(c => volumes[c.id] > 0);
  return (
    <div className="space-y-5">
      <Page title="Cockpit Focus" text="Un bloc terminé donne 100 XP et compte dans ta heatmap">
        <button className={`btn ${zen ? 'btn-on' : ''}`} aria-pressed={zen} onClick={toggleZen}><EyeOff className="w-3.5 h-3.5" /> Mode Zen</button>
      </Page>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Glass className="lg:col-span-7 p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center"><PhaseChip /><span className="text-sm text-mute"><strong className="text-em">{state.daily.pomo}</strong> / {DAILY_GOAL} sessions</span></div>
          <Ring live={focus.running} progress={1 - focus.sec / focus.total} size="w-60 h-60 sm:w-72 sm:h-72"><span className="font-mono text-5xl sm:text-6xl font-bold">{formatTime(focus.sec)}</span><span className="text-sm text-mute mt-2">{focus.phase === 'work' ? SUBJECT_MAP[focus.sub].name : 'Respire, bois un verre d’eau'}</span></Ring>
          <FocusControls />
          <div className="zen-hide grid grid-cols-2 sm:grid-cols-4 gap-2">{ENERGY_LEVELS.map(l => <button key={l.id} className={`btn flex-col gap-1 py-2.5 ${state.energy === l.id ? 'btn-on' : ''}`} aria-pressed={state.energy === l.id} onClick={() => applyMode(l)}><span className="font-mono text-sm">{l.mode}</span><span className="font-medium text-mute">{l.label}</span></button>)}</div>
          <div className="zen-hide grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="text-xs text-mute space-y-1.5"><span>Matière travaillée</span><SubjectSelect value={focus.sub} onChange={e => focus.setSub(e.target.value)} /></label>
            <label className="text-xs text-mute space-y-1.5"><span>Type de bloc (ratio 20/40/40)</span><select className="field" value={focus.type} onChange={e => focus.setType(e.target.value)}>{STUDY_TYPES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
          </div>
        </Glass>
        <div className="zen-hide lg:col-span-5 space-y-5">
          <Glass className="p-6 space-y-4">
            <Head title="Ambiance sonore" icon={playing ? Volume2 : VolumeX}><button className="btn" onClick={muteAll} disabled={!playing}>Couper</button></Head>
            {CHANNELS.map(c => <label key={c.id} className="block text-sm"><span className="flex justify-between"><span>{c.label}</span><span className="font-mono text-xs text-mute">{Math.round(volumes[c.id] * 100)}%</span></span><input type="range" min="0" max="1" step="0.05" value={volumes[c.id]} onChange={e => setVolume(c.id, +e.target.value)} className="w-full h-6 accent-cyan-500" /></label>)}
            <p className="text-xs text-mute">Le son binaural demande un casque.</p>
          </Glass>
          <Glass className="p-6 space-y-3">
            <Head title="Micro-distractions" text="Pendant un bloc, appuie sur Espace pour en noter une"><span className="font-mono text-xl font-bold text-am">{today.length}</span></Head>
            <div className="flex gap-2"><button className="btn flex-1" onClick={logDistraction}><Plus className="w-3.5 h-3.5" /> Noter</button><button className="btn" disabled={!today.length} onClick={() => setState(s => ({ ...s, distractions: s.distractions.filter(d => d.date !== todayISO()) }))}>Effacer</button></div>
            <div className="flex flex-wrap gap-1.5">{today.slice(-12).map((d, i) => <span key={i} className="chip row">{d.time}</span>)}</div>
          </Glass>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CARNET ROUGE
// ============================================================
export function Errors() {
  const { state, setState, stats, errSub, setErrSub, newError, reward, toast } = useStore();
  const [q, setQ] = useState('');
  const [stage, setStage] = useState('all');
  const list = state.errors
    .filter(e => (errSub === 'all' || e.sub === errSub) && (stage === 'all' || e.stage === +stage) && `${e.chapter} ${e.cause} ${e.rule} ${e.type}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (a.stage === 3) - (b.stage === 3) || b.severity - a.severity);
  const heal = e => {
    setState(s => ({ ...s, errors: edit(s.errors, e.id, x => ({ stage: Math.min(3, x.stage + 1) })) }));
    reward(25, e.stage === 2 ? 'Erreur guérie ! +25 XP' : 'Erreur consolidée ! +25 XP', true);
  };
  return (
    <div className="space-y-5">
      <Page title="Carnet Rouge" text="Transforme chaque erreur en règle réflexe avant l'examen"><button className="btn btn-red" onClick={newError}><Plus className="w-3.5 h-3.5" /> Ajouter une erreur</button></Page>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-mute" /><input className="field pl-9" value={q} onChange={e => setQ(e.target.value)} placeholder="Rechercher" aria-label="Rechercher une erreur" /></div>
            <SubjectSelect all value={errSub} onChange={e => setErrSub(e.target.value)} />
            <select className="field" aria-label="Stade" value={stage} onChange={e => setStage(e.target.value)}><option value="all">Tous les stades</option>{HEAL_STAGES.map((h, i) => <option key={h} value={i}>{h}</option>)}</select>
          </div>
          {list.map(e => (
            <Glass key={e.id} className={`p-4 sm:p-5 space-y-3 ${e.stage === 3 ? 'opacity-75' : ''}`} halo={SUBJECT_MAP[e.sub].glow}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5"><SubChip id={e.sub} /><span className={`chip ${e.stage === 3 ? 'bg-emerald-500/20 text-em' : e.stage ? 'bg-amber-500/20 text-am' : 'bg-rose-500/20 text-ro'}`}>{HEAL_STAGES[e.stage]}</span><span className="chip row">{e.type}</span><span className="text-xs text-mute">Gravité {e.severity}/5</span></div>
                <div className="flex gap-1.5">{e.stage < 3 ? <button className="btn text-em" onClick={() => heal(e)}><Check className="w-3.5 h-3.5" /> Guérir (+25 XP)</button> : <button className="btn" onClick={() => setState(s => ({ ...s, errors: edit(s.errors, e.id, { stage: 0 }) }))}>Rouvrir</button>}<button className="btn btn-icon" aria-label={`Supprimer l'erreur ${e.chapter}`} onClick={() => { setState(s => ({ ...s, errors: without(s.errors, e.id) })); toast('Erreur supprimée'); }}><Trash2 className="w-3.5 h-3.5" /></button></div>
              </div>
              <div><h2 className="font-bold">{e.chapter}</h2>{e.cause && <p className="text-sm text-mute mt-1">{e.cause}</p>}</div>
              <p className="text-sm rounded-xl bg-emerald-500/12 text-em p-3"><strong>Règle :</strong> {e.rule}</p>
              {e.image && <img src={e.image} alt={`Copie liée à ${e.chapter}`} className="rounded-xl max-h-72 border border-line" />}
            </Glass>
          ))}
          {!list.length && <Empty>{state.errors.length ? 'Aucune erreur ne correspond à ces filtres.' : 'Ton carnet est vide. Ajoute ta première erreur.'}</Empty>}
        </div>
        <div className="lg:col-span-4 space-y-5">
          <Glass className="p-5 space-y-4">
            <Head title="Guérison" />
            <div className="grid grid-cols-2 gap-2 text-center"><div className="row p-3"><strong className="block text-2xl font-mono text-ro">{stats.openErrors}</strong><span className="text-xs text-mute">Ouvertes</span></div><div className="row p-3"><strong className="block text-2xl font-mono text-em">{stats.healed}</strong><span className="text-xs text-mute">Guéries</span></div></div>
            {HEAL_STAGES.map((h, i) => { const n = state.errors.filter(e => e.stage === i).length; return <div key={h} className="space-y-1 text-xs"><div className="flex justify-between"><span>{h}</span><span className="font-mono">{n}</span></div><Bar value={(n / Math.max(1, state.errors.length)) * 100} color={['#f43f5e', '#f97316', '#f59e0b', '#10b981'][i]} label={h} /></div>; })}
          </Glass>
          <Glass className="p-5 space-y-3">
            <Head title="Causes fréquentes" />
            {ERROR_TYPES.map(x => { const n = state.errors.filter(e => e.type === x).length; return <div key={x} className="flex justify-between text-sm"><span>{x}</span><strong className="font-mono">{n}</strong></div>; })}
          </Glass>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// FLASHCARDS
// ============================================================
export function Flashcards() {
  const { state, setState, reward, toast } = useStore();
  const [sub, setSub] = useState('all');
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(false);
  const [form, setForm] = useState({ sub: 'micro', q: '', a: '' });
  const deck = state.flashcards.filter(f => sub === 'all' || f.sub === sub);
  const i = deck.length ? idx % deck.length : 0;
  const c = deck[i];
  const go = n => { setFlip(false); setIdx((i + n + deck.length) % Math.max(1, deck.length)); };
  const master = () => {
    const step = J_STEPS[Math.min(5, J_STEPS.indexOf(+c.next.slice(2)) + 1)];
    setState(s => ({ ...s, flashcards: edit(s.flashcards, c.id, { mastered: true, next: `J+${step}` }) }));
    reward(25, `Carte maîtrisée ! Prochain rappel J+${step} (+25 XP)`, true);
    go(1);
  };
  const add = e => {
    e.preventDefault();
    if (!form.q.trim() || !form.a.trim()) return;
    setState(s => ({ ...s, flashcards: [...s.flashcards, { id: uid('f'), sub: form.sub, q: form.q.trim(), a: form.a.trim(), next: 'J+1', mastered: false }] }));
    setForm(f => ({ ...f, q: '', a: '' }));
    toast('Carte ajoutée');
  };
  return (
    <div className="space-y-5 max-w-3xl mx-auto">
    <Page title="Flashcards" text={`${state.flashcards.filter(f => f.mastered).length} maîtrisées sur ${state.flashcards.length}`} />
    <Glass className="p-6 space-y-4">
      <Head title="Réponds avant de retourner la carte"><span className="font-mono text-sm text-cy">{deck.length ? i + 1 : 0} / {deck.length}</span></Head>
      <SubjectSelect all value={sub} onChange={e => { setSub(e.target.value); setIdx(0); setFlip(false); }} />
      {c ? (
        <>
          <button className="fc-scene block w-full" onClick={() => setFlip(v => !v)} aria-label={flip ? `Réponse : ${c.a}` : `Question : ${c.q}. Afficher la réponse`}>
            <div key={c.id} className={`fc-inner fc-deal h-72 ${flip ? 'flipped' : ''}`}>
              <div className="fc-face fc-front"><SubChip id={c.sub}>{SUBJECT_MAP[c.sub].name}</SubChip><p className="font-bold text-lg">{c.q}</p><span className="text-xs text-mute">{c.mastered ? 'Déjà maîtrisée' : 'Clique pour retourner'}</span></div>
              <div className="fc-face fc-back"><span className="chip bg-white/20">Réponse · Prochain {c.next}</span><p className="font-medium text-lg">{c.a}</p></div>
            </div>
          </button>
          <div className="flex flex-wrap justify-between gap-2"><button className="btn btn-icon" onClick={() => go(-1)} aria-label="Carte précédente"><ChevronLeft className="w-4 h-4" /></button><button className="btn text-em flex-1" onClick={master}><Check className="w-3.5 h-3.5" /> Maîtrisée<span className="max-sm:hidden"> (+25 XP)</span></button><button className="btn btn-icon" aria-label="Supprimer la carte" onClick={() => { setFlip(false); setState(s => ({ ...s, flashcards: without(s.flashcards, c.id) })); toast('Carte supprimée'); }}><Trash2 className="w-3.5 h-3.5" /></button><button className="btn btn-icon" onClick={() => go(1)} aria-label="Carte suivante"><ChevronRight className="w-4 h-4" /></button></div>
        </>
      ) : <Empty>Aucune carte pour cette matière. Crée la première ci-dessous.</Empty>}
      <form onSubmit={add} className="grid gap-2 border-t border-line pt-4">
        <SubjectSelect value={form.sub} onChange={e => setForm(f => ({ ...f, sub: e.target.value }))} />
        <input className="field" placeholder="Question" aria-label="Question" value={form.q} onChange={e => setForm(f => ({ ...f, q: e.target.value }))} />
        <input className="field" placeholder="Réponse" aria-label="Réponse" value={form.a} onChange={e => setForm(f => ({ ...f, a: e.target.value }))} />
        <button className="btn"><Plus className="w-3.5 h-3.5" /> Créer la carte</button>
      </form>
    </Glass>
    </div>
  );
}

// ============================================================
// FEUILLE BLANCHE
// ============================================================
const CHECKLIST = ['Définitions exactes et hypothèses', 'Formules clés et conditions d’optimalité', 'Schémas et graphiques annotés'];
export function Blurting() {
  const { state, toast } = useStore();
  const [sub, setSub] = useState('micro');
  const [text, setText] = useState('');
  const [draw, setDraw] = useState(false);
  const [compare, setCompare] = useState(false);
  const [checks, setChecks] = useState([]);
  const timer = useCountdown(300, () => { setCompare(true); toast('Temps écoulé ! Compare avec ton cours'); });
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const s = state.syllabus.find(x => x.id === sub);
  return (
    <div className="space-y-5 max-w-3xl mx-auto">
    <Page title="Feuille blanche" text="Écris tout ce dont tu te souviens, sans notes" />
    <Glass className="p-6 space-y-4">
      <Head title="Chrono"><span className="font-mono text-2xl font-bold text-em">{formatTime(timer.sec)}</span></Head>
      <div className="flex flex-wrap gap-2">
        <SubjectSelect className="flex-1 min-w-40" value={sub} onChange={e => setSub(e.target.value)} />
        {[5, 10].map(m => <button key={m} className={`btn ${timer.total === m * 60 ? 'btn-on' : ''}`} onClick={() => timer.reset(m * 60)}>{m} min</button>)}
        <button className="btn btn-main" onClick={timer.toggle}>{timer.running ? 'Pause' : timer.fresh ? 'Lancer' : 'Reprendre'}</button>
      </div>
      <div className="flex gap-2"><button className={`btn flex-1 ${draw ? '' : 'btn-on'}`} aria-pressed={!draw} onClick={() => setDraw(false)}>Texte</button><button className={`btn flex-1 ${draw ? 'btn-on' : ''}`} aria-pressed={draw} onClick={() => setDraw(true)}>Dessin</button></div>
      <div className={draw ? 'hidden' : ''}><textarea className="field resize-y" rows={9} value={text} onChange={e => setText(e.target.value)} aria-label="Feuille blanche" placeholder="Formules, définitions, graphiques…" /></div>
      <div className={draw ? '' : 'hidden'}><Sketch visible={draw} /></div>
      <div className="flex justify-between items-center"><span className="text-sm text-mute"><strong className="font-mono text-ink">{words}</strong> mots</span><button className="btn" aria-expanded={compare} onClick={() => setCompare(v => !v)}>{compare ? 'Masquer la comparaison' : 'Comparer avec le cours'}</button></div>
      {compare && (
        <div className="row p-4 space-y-4 text-sm">
          <div className="space-y-2">{CHECKLIST.map((c, i) => <label key={c} className="flex items-center gap-2"><input type="checkbox" className="w-4 h-4 accent-emerald-500" checked={checks.includes(i)} onChange={() => setChecks(l => (l.includes(i) ? l.filter(x => x !== i) : [...l, i]))} />{c}</label>)}</div>
          <div><strong>Chapitres à couvrir</strong><ul className="mt-1 list-disc pl-5 text-mute">{s.chapters.map(c => <li key={c.id}>{c.title}</li>)}</ul></div>
          <div><strong>Points clés de tes cartes</strong><ul className="mt-1 list-disc pl-5 text-mute">{state.flashcards.filter(f => f.sub === sub).map(f => <li key={f.id}>{f.q} <span className="text-em">{f.a}</span></li>)}</ul></div>
        </div>
      )}
    </Glass>
    </div>
  );
}

function Sketch({ visible }) {
  const ref = useRef(null);
  const last = useRef(null);
  const [eraser, setEraser] = useState(false);
  useEffect(() => {
    const c = ref.current;
    if (!visible || c.width === Math.round(c.clientWidth * devicePixelRatio)) return;
    const copy = document.createElement('canvas');
    copy.width = c.width; copy.height = c.height;
    copy.getContext('2d').drawImage(c, 0, 0);
    const first = !c.dataset.ready;
    c.width = Math.round(c.clientWidth * devicePixelRatio);
    c.height = Math.round(c.clientHeight * devicePixelRatio);
    if (!first) c.getContext('2d').drawImage(copy, 0, 0, c.width, c.height);
    c.dataset.ready = '1';
  }, [visible]);
  const at = e => { const r = ref.current.getBoundingClientRect(); return [(e.clientX - r.left) * (ref.current.width / r.width), (e.clientY - r.top) * (ref.current.height / r.height)]; };
  const line = e => {
    if (!last.current) return;
    const g = ref.current.getContext('2d');
    const p = at(e);
    g.globalCompositeOperation = eraser ? 'destination-out' : 'source-over';
    g.strokeStyle = '#0f172a';
    g.lineWidth = (eraser ? 24 : 2.5) * devicePixelRatio;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(...last.current); g.lineTo(...p); g.stroke();
    last.current = p;
  };
  return (
    <div className="space-y-2">
      <canvas ref={ref} aria-label="Zone de dessin" className="w-full h-64 rounded-xl bg-slate-50 touch-none cursor-crosshair border border-line"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); line(e); }} onPointerMove={line} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }} />
      <div className="flex gap-2"><button className={`btn ${eraser ? '' : 'btn-on'}`} onClick={() => setEraser(false)}><PenTool className="w-3.5 h-3.5" /> Stylo</button><button className={`btn ${eraser ? 'btn-on' : ''}`} onClick={() => setEraser(true)}><Eraser className="w-3.5 h-3.5" /> Gomme</button><button className="btn ml-auto" onClick={() => ref.current.getContext('2d').clearRect(0, 0, ref.current.width, ref.current.height)}>Effacer</button></div>
    </div>
  );
}

// ============================================================
// SYLLABUS ET NOTES ECTS
// ============================================================
export function Syllabus() {
  const { setState, stats } = useStore();
  const set = (id, patch) => setState(s => ({ ...s, syllabus: edit(s.syllabus, id, patch) }));
  return (
    <div className="space-y-5">
      <Page title="Syllabus" text="Pages, chapitres et dates d'examen de chaque cours" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">{stats.courses.slice().sort((a, b) => a.examDate.localeCompare(b.examDate)).map(c => <CourseCard key={c.id} c={c} set={set} />)}</div>
    </div>
  );
}

export function Ects() {
  const { state, setState, stats } = useStore();
  const { gpa } = stats;
  const set = (id, patch) => setState(s => ({ ...s, syllabus: edit(s.syllabus, id, patch) }));
  const grade = v => (v === '' ? '' : +v >= 0 && +v <= 20 ? v : Math.min(20, Math.max(0, +v || 0)));
  return (
    <div className="space-y-5">
      <Page title="ECTS" text="Tes notes et la moyenne à viser" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Glass className="lg:col-span-7 p-6 space-y-4">
          <Head title="Notes ECTS" text="Laisse une note vide pour la simuler" icon={GraduationCap}><div className="text-right"><strong className="font-mono text-2xl text-em">{gpa.graded ? gpa.avg.toFixed(2) : '--'} / 20</strong><div className="text-xs font-semibold text-cy">{gpa.mention}</div></div></Head>
          <div className="space-y-2">{state.syllabus.map(s => <label key={s.id} className="row px-4 py-2.5 flex items-center justify-between gap-3 text-sm font-semibold"><span>{SUBJECT_MAP[s.id].name}</span><span className="flex items-center gap-3 font-mono text-xs text-mute">{SUBJECT_MAP[s.id].ects} ECTS<input className="field field-num" type="number" min="0" max="20" step="0.5" placeholder="--" value={s.grade} onChange={e => set(s.id, { grade: grade(e.target.value) })} aria-label={`Note de ${SUBJECT_MAP[s.id].name}`} /></span></label>)}</div>
        </Glass>
        <Glass className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
          <Head title="Simulateur d'objectif" icon={Target} />
          <div className="flex gap-2">{[16, 18, 20].map(n => <button key={n} className={`btn flex-1 ${state.targetGpa === n ? 'btn-on' : ''}`} aria-pressed={state.targetGpa === n} onClick={() => setState(s => ({ ...s, targetGpa: n }))}>{n}/20</button>)}</div>
          <p className="row p-4 text-sm leading-relaxed">
            {gpa.needed === null ? (gpa.avg >= state.targetGpa ? 'Toutes tes notes sont encodées et l’objectif est atteint.' : `Toutes tes notes sont encodées. Il manque ${(state.targetGpa - gpa.avg).toFixed(2)} point(s) pour atteindre l’objectif.`)
              : gpa.needed <= 0 ? 'Objectif déjà assuré, quelles que soient les notes restantes.'
                : gpa.needed > 20 ? `Objectif hors d’atteinte : il faudrait ${gpa.needed.toFixed(2)}/20 sur les ${gpa.left} ECTS restants.`
                  : <>Vise <strong className="text-am">{gpa.needed.toFixed(2)}/20</strong> en moyenne sur les {gpa.left} ECTS restants pour atteindre {state.targetGpa}/20.</>}
          </p>
          <div><span className="text-xs text-mute">Moyenne cumulée, dans l'ordre des examens</span><GpaCurve curve={gpa.curve} target={state.targetGpa} /></div>
        </Glass>
      </div>
    </div>
  );
}

function CourseCard({ c, set }) {
  const [title, setTitle] = useState('');
  const sub = SUBJECT_MAP[c.id];
  const n = (v, max) => Math.min(max, Math.max(0, Math.round(+v || 0)));
  const addChapter = e => {
    e.preventDefault();
    if (!title.trim()) return;
    set(c.id, x => ({ chapters: [...x.chapters, { id: uid('c'), title: title.trim(), status: 'À faire' }] }));
    setTitle('');
  };
  const cycle = id => set(c.id, x => ({ chapters: edit(x.chapters, id, k => ({ status: CHAPTER_STATUS[(CHAPTER_STATUS.indexOf(k.status) + 1) % 4] })) }));
  const tone = { 'Maîtrisé': 'bg-emerald-500/20 text-em', 'En cours': 'bg-sky-500/20 text-cy', 'À revoir': 'bg-amber-500/20 text-am', 'À faire': 'bg-fill2 text-mute' };
  return (
    <Glass className="p-5 space-y-4" halo={sub.glow}>
      <div className="flex justify-between items-start gap-2"><div><h2 className="font-bold" style={{ color: sub.text }}>{sub.name}</h2><span className="text-xs text-mute">{sub.ects} ECTS · J-{daysUntil(c.examDate)}</span></div><strong className="font-mono text-2xl">{c.cur}%</strong></div>
      <Bar value={c.cur} color={sub.color} label={sub.name} />
      <div className="flex items-center gap-2 text-sm"><input className="field field-num" type="number" min="0" max={c.total} value={c.done} onChange={e => set(c.id, { done: n(e.target.value, c.total) })} aria-label={`Pages lues, ${sub.name}`} /> / <input className="field field-num" type="number" min="0" value={c.total} onChange={e => { const total = n(e.target.value, 9999); set(c.id, x => ({ total, done: Math.min(x.done, total) })); }} aria-label={`Pages totales, ${sub.name}`} /><span className="text-mute">pages</span><button className="btn ml-auto" disabled={c.done >= c.total} onClick={() => set(c.id, x => ({ done: Math.min(x.total, x.done + 5) }))}>+5</button></div>
      <div className="grid grid-cols-2 gap-2 text-xs text-mute">
        <label className="space-y-1 col-span-2"><span>Examen</span><input className="field" type="date" value={c.examDate} onChange={e => e.target.value && set(c.id, { examDate: e.target.value })} /></label>
        <label className="space-y-1"><span>Heures restantes</span><input className="field" type="number" min="0" value={c.hoursLeft} onChange={e => set(c.id, { hoursLeft: n(e.target.value, 999) })} /></label>
        <label className="space-y-1"><span>Priorité</span><select className="field" value={c.prio} onChange={e => set(c.id, { prio: e.target.value })}>{PRIORITIES.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      <div className="space-y-1.5">
        {c.chapters.map(k => <div key={k.id} className="row pl-3 pr-1 py-1 flex items-center gap-2 text-sm"><span className="flex-1 min-w-0 break-words">{k.title}</span><button className={`chip py-1.5 ${tone[k.status]}`} onClick={() => cycle(k.id)} title="Changer le statut">{k.status}</button><button className="btn btn-icon w-8 h-8 min-h-8 border-0 bg-transparent" aria-label={`Supprimer ${k.title}`} onClick={() => set(c.id, x => ({ chapters: without(x.chapters, k.id) }))}><Trash2 className="w-3 h-3" /></button></div>)}
        <form onSubmit={addChapter} className="flex gap-2 pt-1"><input className="field" placeholder="Nouveau chapitre" aria-label={`Nouveau chapitre, ${sub.name}`} value={title} onChange={e => setTitle(e.target.value)} /><button className="btn btn-icon" aria-label="Ajouter le chapitre"><Plus className="w-4 h-4" /></button></form>
      </div>
    </Glass>
  );
}

// ============================================================
// LAB
// ============================================================
const BREATH = [['Inspire', 4], ['Retiens', 7], ['Expire', 8]];
export function Lab() {
  const { state, setState } = useStore();
  const [breath, setBreath] = useState(-1);
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('');
  const [note, setNote] = useState('');
  useEffect(() => {
    if (breath < 0) return;
    const id = setTimeout(() => setBreath((breath + 1) % 3), BREATH[breath][1] * 1000);
    return () => clearTimeout(id);
  }, [breath]);
  const calc = () => {
    try {
      const src = expr.replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/');
      if (!src.trim() || /[^0-9+\-*/().^\s]/.test(src)) throw new Error('caractère');
      // Seuls chiffres et opérateurs passent le filtre ci-dessus
      const v = Function(`"use strict"; return (${src.replace(/\^/g, '**')})`)();
      setResult(Number.isFinite(v) ? String(Math.round(v * 10000) / 10000) : 'Calcul impossible');
    } catch { setResult('Expression invalide'); }
  };
  const addNote = e => {
    e.preventDefault();
    if (!note.trim()) return;
    const colors = ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981', '#f43f5e'];
    setState(s => ({ ...s, notes: [{ id: uid('n'), text: note.trim(), color: colors[s.notes.length % 5] }, ...s.notes] }));
    setNote('');
  };
  return (
    <div className="space-y-5">
      <Page title="Lab & outils" text="Les petits outils utiles entre deux blocs" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Glass className="p-6 flex flex-col justify-between gap-6">
          <Head title="Respiration 4-7-8" text="Trois cycles suffisent pour redescendre" icon={Wind} />
          <div className="h-44 flex items-center justify-center"><div className="w-32 h-32 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-600 text-white flex flex-col items-center justify-center" style={{ transform: `scale(${breath === 0 || breath === 1 ? 1.25 : 0.85})`, transition: `transform ${breath < 0 ? 0.4 : BREATH[breath][1]}s ease-in-out` }} aria-live="polite"><strong>{breath < 0 ? 'Prêt' : BREATH[breath][0]}</strong>{breath >= 0 && <span className="font-mono text-xs">{BREATH[breath][1]} s</span>}</div></div>
          <button className="btn btn-main" onClick={() => setBreath(b => (b < 0 ? 0 : -1))}>{breath < 0 ? 'Démarrer' : 'Arrêter'}</button>
        </Glass>
        <Glass className="p-6 space-y-4">
          <Head title="Calculatrice" text="+  -  *  /  ^ et parenthèses" icon={Calculator} />
          <form onSubmit={e => { e.preventDefault(); calc(); }} className="flex gap-2"><input className="field font-mono" value={expr} onChange={e => setExpr(e.target.value)} placeholder="(15*6+14*5)/11" aria-label="Expression" /><button className="btn btn-main btn-icon" aria-label="Calculer">=</button></form>
          <div className="row p-4 text-right font-mono text-2xl font-bold min-h-16 break-all" aria-live="polite">{result || '0'}</div>
        </Glass>
        <Glass className="p-6 space-y-4">
          <Head title="Post-it" icon={StickyNote} />
          <form onSubmit={addNote} className="flex gap-2"><input className="field" value={note} onChange={e => setNote(e.target.value)} placeholder="Nouvelle note" aria-label="Nouvelle note" /><button className="btn btn-main btn-icon" aria-label="Ajouter la note"><Plus className="w-4 h-4" /></button></form>
          <div className="space-y-2 max-h-64 overflow-y-auto">{state.notes.map(n => <div key={n.id} className="row p-3 flex justify-between items-start gap-2 text-sm" style={{ background: `${n.color}2e` }}><span className="min-w-0 break-words">{n.text}</span><button className="shrink-0 p-1" aria-label="Supprimer la note" onClick={() => setState(s => ({ ...s, notes: without(s.notes, n.id) }))}><Trash2 className="w-3.5 h-3.5" /></button></div>)}{!state.notes.length && <Empty>Aucune note.</Empty>}</div>
        </Glass>
      </div>
    </div>
  );
}

// ============================================================
// BOSS FIGHT
// ============================================================
export function Boss() {
  const { boss, finishBoss, go } = useStore();
  return (
    <div className="max-w-xl mx-auto sm:pt-6">
      <Glass className="p-6 sm:p-8 text-center space-y-6" halo="rgba(244,63,94,.35)">
        <h1 className="text-xl font-extrabold flex items-center justify-center gap-2 text-ro"><ShieldAlert className="w-5 h-5" /> Boss Fight · Examen blanc</h1>
        <div className="flex flex-wrap justify-center gap-2"><SubjectSelect className="max-w-60" value={boss.sub} onChange={e => boss.setSub(e.target.value)} />{[7200, 10800].map(s => <button key={s} className={`btn ${boss.total === s ? 'btn-on' : ''}`} aria-pressed={boss.total === s} onClick={() => { boss.reset(s); boss.setParts(0); }}>{s / 3600}h</button>)}</div>
        <div className="font-mono text-5xl sm:text-7xl font-bold">{formatTime(boss.sec)}</div>
        <div className="space-y-2"><div className="flex gap-2">{[1, 2, 3, 4, 5].map(i => <button key={i} onClick={() => boss.setParts(boss.parts === i ? i - 1 : i)} aria-label={`Partie ${i}`} aria-pressed={i <= boss.parts} className="flex-1 py-3"><span className={`block h-3 rounded-full ${i <= boss.parts ? 'bg-rose-500' : 'bg-fill2 border border-line'}`} /></button>)}</div><p className="text-xs text-mute">{boss.parts} partie(s) sur 5 terminée(s)</p></div>
        <div className="flex flex-wrap justify-center gap-3"><button className="btn btn-red px-7 min-h-11" onClick={boss.toggle}>{boss.running ? 'Pause' : boss.fresh ? "Lancer l'examen" : 'Reprendre'}</button><button className="btn min-h-11" disabled={boss.fresh} onClick={finishBoss}>Terminer (+150 XP)</button><button className="btn min-h-11" onClick={() => go('hq')}>Quitter</button></div>
      </Glass>
    </div>
  );
}

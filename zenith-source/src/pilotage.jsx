// ============================================================
// ONGLETS DE PILOTAGE : un seul sujet par onglet
// QG, Journée, Tâches, Méthode J, Mémoire, Planning, Examens,
// Heatmap, Stats, Trophées, Réglages
// ============================================================
import React, { useMemo, useState } from 'react';
import { Play, RotateCcw, Sparkles, Plus, Check, ChevronLeft, ChevronRight, Download, Upload, Trash2, Zap, TrendingUp, TrendingDown, Droplets, Lock, Bookmark, Sliders } from 'lucide-react';
import {
  SUBJECTS, SUBJECT_MAP, J_STEPS, DAILY_GOAL, XP_PER_LEVEL, QUOTES, ENERGY_LEVELS, MICRO_CHECKS, todayISO, addDays, daysUntil, dayLabel,
  shortDate, formatTime, uid, jDue, jConsolidated, jIsDue, jIsLate, jRetention, planOn, canAddSubject, heavySubjectsOn, spreadLate, pullLateToToday,
} from './data.js';
import { useStore, Num, Glass, Page, Head, Bar, SubChip, SubjectSelect, Empty, CheckRow, Ring, Radar, RatioRing, Heatmap, Ebbinghaus } from './ui.jsx';
import { FocusControls, PhaseChip, without, edit } from './tabs.jsx';
import { SpinCoin } from './brand.jsx';

// ---------- ⚡ QG : l'essentiel, rien d'autre ----------
export function Hq() {
  const { state, setState, stats, focus, mode, go, openErrors, openDebrief, level, xpPct } = useStore();
  const goal = Math.min(100, Math.round((state.daily.pomo / DAILY_GOAL) * 100));
  const next = useMemo(() => {
    const late = [...stats.late].sort((a, b) => jDue(a).localeCompare(jDue(b)))[0];
    if (late) return { type: 'Méthode des J', title: late.title, meta: `${SUBJECT_MAP[late.sub].short} · En retard (J+${J_STEPS[late.stage]})`, color: SUBJECT_MAP[late.sub].text, run: () => go('jmethod') };
    const err = state.errors.filter(e => e.stage === 0).sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
    if (err) return { type: 'Erreur critique', title: err.chapter, meta: `${SUBJECT_MAP[err.sub].short} · ${err.type}`, color: 'var(--ro)', run: () => openErrors(err.sub) };
    return { type: 'Deep Work', title: `Lancer un bloc Focus ${mode.mode}`, meta: 'Toutes tes priorités sont à jour', color: 'var(--em)', run: () => { go('focus'); focus.start(); } };
  }, [stats, state.errors, mode]); // eslint-disable-line react-hooks/exhaustive-deps
  const tile = 'p-5 flex flex-col justify-between gap-3';
  return (
    <div className="space-y-5">
      <Page title="QG" text={QUOTES[new Date().getDate() % QUOTES.length]}>
        <button className="btn" onClick={() => setState(s => ({ ...s, daily: { ...s.daily, water: s.daily.water + 1 } }))} title="Ajouter un verre d'eau"><Droplets className="w-3.5 h-3.5 text-cy" /> Eau : <span key={state.daily.water} className="bump">{state.daily.water}</span></button>
        <button className="btn" onClick={openDebrief}><Sparkles className="w-3.5 h-3.5 text-vi" /> Débriefing</button>
      </Page>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Glass className="lg:col-span-5 p-6 flex flex-col gap-4 justify-between">
          <Head title="Pomodoro" text={`Cycle ${mode.mode} · ${mode.label}`}><PhaseChip /></Head>
          <Ring progress={1 - focus.sec / focus.total} size="w-52 h-52" live={focus.running}><span className="font-mono text-5xl font-bold">{formatTime(focus.sec)}</span><span className="text-xs text-mute mt-1"><strong className="text-em">{state.daily.pomo}</strong> {state.daily.pomo > 1 ? 'sessions' : 'session'} aujourd'hui</span></Ring>
          <FocusControls />
        </Glass>
        <div className="zen-hide lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Glass tilt className="sm:col-span-2 p-6 flex flex-col justify-between gap-4">
            <div><span className="chip bg-cyan-500/20 text-cy">{next.type}</span><h2 className="font-bold text-xl mt-2">{next.title}</h2><p className="text-sm mt-0.5" style={{ color: next.color }}>{next.meta}</p></div>
            <button className="btn btn-main w-full" onClick={next.run}><Play className="w-3.5 h-3.5" /> Lancer maintenant</button>
          </Glass>
          <Glass tilt className={tile}>
            <span className="text-sm font-semibold">Objectif du jour</span>
            <div className="flex items-end justify-between font-mono"><strong className="text-3xl">{state.daily.pomo}/{DAILY_GOAL}</strong><span className="text-cy"><Num v={goal} />%</span></div>
            <Bar value={goal} color="linear-gradient(90deg,#38bdf8,#34d399)" label="Objectif quotidien" />
          </Glass>
          <Glass className={tile}>
            <div className="flex items-center justify-between gap-2"><div><span className="text-sm font-semibold">Niveau {level}</span><strong className="block font-mono text-3xl text-am"><Num v={state.xp} /></strong><span className="text-xs text-mute">XP</span></div><SpinCoin trigger={state.xp} /></div>
            <div className="space-y-1.5"><Bar value={xpPct} color="linear-gradient(90deg,#f59e0b,#fde68a)" label="Progression du niveau" /><span className="text-xs text-mute">{XP_PER_LEVEL - (state.xp % XP_PER_LEVEL)} XP avant le niveau {level + 1}</span></div>
          </Glass>
        </div>
      </div>
    </div>
  );
}

// ---------- ☀️ Journée ----------
export function Day() {
  const { state, setState, mode, applyMode, reward, toast } = useStore();
  const max = state.dailyMaxHeavy;
  const toggleCheck = id => {
    const on = !state.daily.checks.includes(id);
    setState(s => ({ ...s, xp: Math.max(0, s.xp + (on ? 10 : -10)), daily: { ...s.daily, checks: on ? [...s.daily.checks, id] : s.daily.checks.filter(x => x !== id) } }));
    if (on) reward(0, 'Objectif validé ! +10 XP');
  };
  const toggleDaily = id => {
    const on = state.dailySubjects.includes(id);
    if (!on && !canAddSubject(state.dailySubjects, id, max)) { toast(`Maximum ${max} matières par jour (sauf Microéconomie)`); return; }
    setState(s => ({ ...s, dailySubjects: on ? s.dailySubjects.filter(x => x !== id) : [...s.dailySubjects, id] }));
  };
  return (
    <div className="space-y-5">
      <Page title="Ma journée" text="Ton énergie, tes matières et tes trois réflexes du jour" />
      <Glass className="p-6 space-y-4" halo={mode.glow}>
        <Head title="Comment tu te sens ?" text={mode.desc} />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ENERGY_LEVELS.map(l => <button key={l.id} onClick={() => applyMode(l)} aria-pressed={state.energy === l.id} className={`btn flex-col gap-2 py-4 ${state.energy === l.id ? 'btn-on' : ''}`}><span className="emoji text-3xl leading-none">{l.emoji}</span><span>{l.label}</span><span className="font-mono text-cy">{l.mode}</span></button>)}
        </div>
      </Glass>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Glass className="p-6 space-y-4">
          <Head title="Matières du jour" text={`${max} au maximum, Microéconomie en plus`}><span className="font-mono text-sm text-cy">{state.dailySubjects.length} / {max}</span></Head>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">{SUBJECTS.map(s => { const on = state.dailySubjects.includes(s.id); return <button key={s.id} aria-pressed={on} onClick={() => toggleDaily(s.id)} className={`btn py-3 whitespace-normal leading-tight ${on ? 'btn-on' : ''}`}>{on && <Check className="w-3.5 h-3.5 shrink-0" />}{s.name}</button>; })}</div>
        </Glass>
        <Glass className="p-6 space-y-3" halo="rgba(16,185,129,.24)">
          <Head title="Micro-checks"><span className="font-mono text-sm text-em">{state.daily.checks.length}/{MICRO_CHECKS.length}</span></Head>
          {MICRO_CHECKS.map(m => <CheckRow key={m.id} checked={state.daily.checks.includes(m.id)} onChange={() => toggleCheck(m.id)} end={<span className="font-mono text-xs text-em pr-2">+10 XP</span>}>{m.label}</CheckRow>)}
        </Glass>
      </div>
    </div>
  );
}

// ---------- ✅ Tâches ----------
export function Tasks() {
  const { state, setState, toast } = useStore();
  const [task, setTask] = useState('');
  const [slot, setSlot] = useState({ time: '', title: '' });
  const addTask = e => {
    e.preventDefault();
    if (!task.trim()) return;
    setState(s => ({ ...s, quickTasks: [{ id: uid('q'), text: task.trim(), done: false }, ...s.quickTasks] }));
    setTask('');
  };
  const addSlot = e => {
    e.preventDefault();
    if (!slot.title.trim()) return;
    setState(s => ({ ...s, plan: [...s.plan, { id: uid('p'), time: slot.time.trim(), title: slot.title.trim(), done: false }] }));
    setSlot({ time: '', title: '' });
  };
  const flip = (key, id) => setState(s => ({ ...s, [key]: edit(s[key], id, x => ({ done: !x.done })) }));
  return (
    <div className="space-y-5">
      <Page title="Tâches" text="À faire, programme du jour et routines" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
        <Glass className="p-6 space-y-3">
          <Head title="À faire"><span className="font-mono text-sm text-cy">{state.quickTasks.filter(t => t.done).length}/{state.quickTasks.length}</span></Head>
          <form onSubmit={addTask} className="flex gap-2"><input className="field" value={task} onChange={e => setTask(e.target.value)} placeholder="Nouvelle tâche" aria-label="Nouvelle tâche" /><button className="btn btn-main btn-icon" aria-label="Ajouter la tâche"><Plus className="w-4 h-4" /></button></form>
          {state.quickTasks.map(t => <CheckRow key={t.id} checked={t.done} onChange={() => flip('quickTasks', t.id)} onDelete={() => { setState(s => ({ ...s, quickTasks: without(s.quickTasks, t.id) })); toast('Tâche supprimée'); }}>{t.text}</CheckRow>)}
          {!state.quickTasks.length && <Empty>Aucune tâche. Ajoute la première ci-dessus.</Empty>}
        </Glass>
        <Glass className="p-6 space-y-3">
          <Head title="Programme" />
          {state.plan.map(p => <CheckRow key={p.id} checked={p.done} onChange={() => flip('plan', p.id)} onDelete={() => setState(s => ({ ...s, plan: without(s.plan, p.id) }))}>{p.time && <span className="block font-mono text-xs text-cy">{p.time}</span>}{p.title}</CheckRow>)}
          <form onSubmit={addSlot} className="flex gap-2"><input className="field w-24 shrink-0" placeholder="14:00" aria-label="Horaire" value={slot.time} onChange={e => setSlot(x => ({ ...x, time: e.target.value }))} /><input className="field" placeholder="Nouveau bloc" aria-label="Bloc" value={slot.title} onChange={e => setSlot(x => ({ ...x, title: e.target.value }))} /><button className="btn btn-icon" aria-label="Ajouter le bloc"><Plus className="w-4 h-4" /></button></form>
        </Glass>
        <Glass className="p-6 space-y-3">
          <Head title="Routines" text="Remises à zéro chaque jour" />
          {state.routines.map(r => <CheckRow key={r.id} checked={r.done} onChange={() => flip('routines', r.id)} end={<SubChip id={r.sub}>{r.duration}</SubChip>}>{r.title}</CheckRow>)}
          {!state.routines.length && <Empty>Aucune routine.</Empty>}
        </Glass>
      </div>
    </div>
  );
}

// ---------- Actions communes à la Méthode des J ----------
function useJ() {
  const { state, setState, reward, toast } = useStore();
  const max = state.dailyMaxHeavy;
  const setJ = fn => setState(s => ({ ...s, jSessions: fn(s.jSessions) }));
  const move = (id, date) => {
    const j = state.jSessions.find(x => x.id === id);
    if (!j || jDue(j) === date) return;
    if (j.heavy && !canAddSubject(heavySubjectsOn(state.jSessions, date, id), j.sub, max)) { toast(`Maximum ${max} matières lourdes par jour (sauf Microéconomie)`); return; }
    setJ(l => edit(l, id, x => planOn(x, date)));
  };
  const validate = j => {
    setJ(l => edit(l, j.id, x => (x.stage >= 5 ? { done: true } : { stage: x.stage + 1 })));
    reward(30, j.stage >= 5 ? 'Cycle terminé ! +30 XP' : `Révisé ! Prochain rappel à J+${J_STEPS[j.stage + 1]} (+30 XP)`, j.stage >= 5);
  };
  return { setJ, move, validate, max };
}

// ---------- 📅 Méthode J ----------
export function JMethod() {
  const { state, toast } = useStore();
  const { setJ, move, validate } = useJ();
  const t = todayISO();
  const [form, setForm] = useState({ sub: 'micro', title: '', date: t, heavy: true });
  const [filter, setFilter] = useState({ sub: 'all', status: 'all' });
  const add = e => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) return;
    setJ(l => [{ id: uid('j'), sub: form.sub, title: form.title.trim(), start: form.date, stage: 0, done: false, heavy: form.heavy }, ...l]);
    setForm(f => ({ ...f, title: '' }));
    toast('Chapitre ajouté à la Méthode des J');
  };
  const list = state.jSessions
    .filter(j => (filter.sub === 'all' || j.sub === filter.sub) && (filter.status === 'all' || (filter.status === 'due' ? jIsDue(j) : jConsolidated(j))))
    .sort((a, b) => a.done - b.done || jDue(a).localeCompare(jDue(b)));
  return (
    <div className="space-y-5">
      <Page title="Méthode J" text="Ajoute un chapitre, les rappels J+1, J+3, J+7, J+14 et J+30 se placent seuls" />
      <Glass className="p-5">
        <form onSubmit={add} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
          <SubjectSelect className="sm:col-span-3" value={form.sub} onChange={e => setForm(f => ({ ...f, sub: e.target.value }))} />
          <input className="field sm:col-span-9 lg:col-span-4" required placeholder="Chapitre à suivre" aria-label="Chapitre" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          <input className="field sm:col-span-4 lg:col-span-2" type="date" required aria-label="Date de départ" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          <label className="sm:col-span-4 lg:col-span-1 flex items-center gap-2 text-sm"><input type="checkbox" className="w-4 h-4 accent-cyan-500" checked={form.heavy} onChange={e => setForm(f => ({ ...f, heavy: e.target.checked }))} /> Lourde</label>
          <button className="btn btn-main sm:col-span-4 lg:col-span-2"><Plus className="w-3.5 h-3.5" /> Ajouter</button>
        </form>
      </Glass>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-xl">
        <SubjectSelect all value={filter.sub} onChange={e => setFilter(f => ({ ...f, sub: e.target.value }))} />
        <select className="field" aria-label="Statut" value={filter.status} onChange={e => setFilter(f => ({ ...f, status: e.target.value }))}><option value="all">Tous les statuts</option><option value="due">À faire ou en retard</option><option value="done">Consolidés (J+14/30)</option></select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {list.map(j => (
          <Glass key={j.id} className="p-5 flex flex-col justify-between gap-4" halo={SUBJECT_MAP[j.sub].glow}>
            <div className="space-y-2"><div className="flex flex-wrap items-center gap-1.5"><SubChip id={j.sub} /><span className={`chip ${jIsDue(j) ? 'bg-amber-500/20 text-am' : 'bg-emerald-500/20 text-em'}`}>{j.done ? 'Terminé' : `J+${J_STEPS[j.stage]} · ${shortDate(jDue(j))}`}</span></div><h2 className="font-bold">{j.title}</h2></div>
            <div className="flex gap-1.5" role="img" aria-label={`Étape ${j.stage + 1} sur 6`}>{J_STEPS.map((s, i) => <i key={s} className={`h-1.5 flex-1 rounded-full ${i < j.stage || j.done ? 'bg-emerald-500' : i === j.stage ? 'bg-amber-400 pulse' : 'bg-fill2'}`} />)}</div>
            <div className="flex gap-1.5">{!j.done && <><button className="btn text-em flex-1" onClick={() => validate(j)}><Check className="w-3.5 h-3.5" /> Révisé</button><button className="btn" onClick={() => move(j.id, addDays(jIsLate(j) ? t : jDue(j), 1))}>+1j</button></>}<button className="btn btn-icon" aria-label={`Supprimer ${j.title}`} onClick={() => { setJ(l => without(l, j.id)); toast('Chapitre supprimé'); }}><Trash2 className="w-3.5 h-3.5" /></button></div>
          </Glass>
        ))}
      </div>
      {!list.length && <Empty>Aucun chapitre ne correspond.</Empty>}
    </div>
  );
}

// ---------- 🧠 Mémoire ----------
export function Memory() {
  const { state, stats } = useStore();
  const avg = state.jSessions.length ? Math.round(state.jSessions.reduce((n, j) => n + jRetention(j), 0) / state.jSessions.length) : 0;
  return (
    <div className="space-y-5">
      <Page title="Mémoire" text="Ce que les rappels changent à ce que tu retiens" />
      <div className="grid grid-cols-3 gap-3 sm:gap-5 text-center">{[[avg, '%', 'Rétention', 'text-em'], [stats.due, '', 'À réviser', 'text-am'], [stats.jDone, '', 'Consolidés', 'text-cy']].map(([v, u, l, c]) => <Glass key={l} tilt className="p-4 sm:p-6"><strong className={`block font-mono text-3xl sm:text-5xl ${c}`}><Num v={v} />{u}</strong><span className="text-xs sm:text-sm text-mute">{l}</span></Glass>)}</div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Glass className="p-6 space-y-4"><Head title="Courbe d'Ebbinghaus" text="Avec et sans rappels" /><Ebbinghaus /></Glass>
        <Glass className="p-6 space-y-4">
          <Head title="Rétention par chapitre" />
          {[...state.jSessions].sort((a, b) => jRetention(a) - jRetention(b)).map(j => <div key={j.id} className="space-y-1.5 text-sm"><div className="flex justify-between gap-3"><span className="min-w-0 break-words">{j.title}</span><strong className="font-mono">{jRetention(j)}%</strong></div><Bar value={jRetention(j)} color={SUBJECT_MAP[j.sub].color} label={j.title} /></div>)}
          {!state.jSessions.length && <Empty>Ajoute un chapitre dans Méthode J.</Empty>}
        </Glass>
      </div>
    </div>
  );
}

// ---------- 🗓️ Planning : la semaine, et seulement la semaine ----------
export function Planning() {
  const { state, setState, stats, toast } = useStore();
  const { setJ, move, validate, max } = useJ();
  const t = todayISO();
  const [drag, setDrag] = useState(null);
  const [over, setOver] = useState(null);
  const days = Array.from({ length: 7 }, (_, i) => addDays(t, i));
  const card = (j, date) => (
    <div key={j.id} draggable onDragStart={e => { setDrag(j.id); e.dataTransfer.setData('text/plain', j.id); e.dataTransfer.effectAllowed = 'move'; }} onDragEnd={() => { setDrag(null); setOver(null); }}
      className={`row lift p-2.5 space-y-2 cursor-grab border-l-4 ${drag === j.id ? 'opacity-40' : ''}`} style={{ borderLeftColor: SUBJECT_MAP[j.sub].color }}>
      <div className="text-sm font-semibold leading-snug break-words">{j.title}</div>
      <div className="flex flex-wrap items-center gap-1"><SubChip id={j.sub} /><span className="font-mono text-xs text-mute">J+{J_STEPS[j.stage]}</span></div>
      <div className="flex gap-1">
        <button className="btn btn-icon w-8 h-8 min-h-8" disabled={date <= t} onClick={() => move(j.id, addDays(date, -1))} aria-label={`Avancer ${j.title} d'un jour`}><ChevronLeft className="w-3.5 h-3.5" /></button>
        <button className="btn btn-icon w-8 h-8 min-h-8" onClick={() => move(j.id, date < t ? t : addDays(date, 1))} aria-label={date < t ? `Placer ${j.title} aujourd'hui` : `Reculer ${j.title} d'un jour`}><ChevronRight className="w-3.5 h-3.5" /></button>
        <button className="btn btn-icon w-8 h-8 min-h-8 text-em ml-auto" onClick={() => validate(j)} aria-label={`Marquer ${j.title} comme révisé`}><Check className="w-3.5 h-3.5" /></button>
      </div>
    </div>
  );
  return (
    <div className="space-y-5">
      <Page title="Planning" text="Glisse une révision vers un autre jour, ou utilise les flèches">
        <label className="flex items-center gap-2 text-xs text-mute">Matières lourdes par jour<select className="field w-16" value={max} onChange={e => setState(s => ({ ...s, dailyMaxHeavy: +e.target.value }))}>{[1, 2, 3, 4].map(n => <option key={n}>{n}</option>)}</select></label>
      </Page>
      {stats.late.length > 0 && (
        <Glass className="p-5 space-y-3" halo="rgba(245,158,11,.3)">
          <div className="flex flex-wrap items-center justify-between gap-2"><strong className="text-am">{stats.late.length} en retard</strong>
            <div className="flex flex-wrap gap-2">
              <button className="btn" onClick={() => { setJ(l => spreadLate(l, max)); toast('Retards étalés sur 5 jours'); }}><Zap className="w-3.5 h-3.5" /> Étaler sur 5 jours</button>
              <button className="btn" onClick={() => { setJ(pullLateToToday); toast('Retards ramenés à aujourd’hui'); }}>Tout aujourd'hui</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">{stats.late.map(j => card(j, jDue(j)))}</div>
        </Glass>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {days.map(d => {
          const items = state.jSessions.filter(j => !j.done && jDue(j) === d);
          const heavy = heavySubjectsOn(state.jSessions, d).length;
          return (
            <Glass key={d} data-day={d} onDragOver={e => { e.preventDefault(); setOver(d); }} onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(null); }} onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData('text/plain'), d); setOver(null); }}
              className={`p-2 space-y-2 lg:min-h-72 ${over === d ? 'drop-on' : ''}`}>
              <div className="flex justify-between items-center px-1 pt-1 text-xs"><strong className={d === t ? 'text-cy' : ''}>{d === t ? "Aujourd'hui" : dayLabel(d)}</strong><span className={`font-mono ${heavy > max ? 'text-ro' : 'text-mute'}`}>{heavy}/{max}</span></div>
              {items.map(j => card(j, d))}
              {!items.length && <p className="text-xs text-mute px-1 pb-1">Libre</p>}
            </Glass>
          );
        })}
      </div>
    </div>
  );
}

// ---------- ⏳ Examens ----------
export function Exams() {
  const { state, go, openErrors } = useStore();
  const t = todayISO();
  return (
    <div className="space-y-5">
      <Page title="Examens" text="Les jours qui restent et le rythme à tenir"><button className="btn" onClick={() => go('syllabus')}>Modifier les dates</button></Page>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...state.syllabus].sort((a, b) => a.examDate.localeCompare(b.examDate)).map(s => {
          const sub = SUBJECT_MAP[s.id], d = daysUntil(s.examDate), past = s.examDate < t;
          const invested = Math.round((s.done / Math.max(1, s.total)) * 30);
          return (
            <Glass key={s.id} tilt className="p-6 space-y-4" halo={sub.glow}>
              <div className="flex justify-between items-start gap-2"><div><h2 className="font-bold" style={{ color: sub.text }}>{sub.name}</h2><span className="text-xs text-mute">{shortDate(s.examDate)} · Priorité {s.prio.toLowerCase()}</span></div><strong className="font-mono text-4xl" style={{ color: sub.text }}>{past ? 'Passé' : <>J-<Num v={d} /></>}</strong></div>
              <div className="space-y-1.5"><div className="flex justify-between text-xs text-mute"><span>{invested}h investies</span><span>{s.hoursLeft}h restantes</span></div><Bar value={(invested / Math.max(1, invested + s.hoursLeft)) * 100} color={sub.color} label={`Préparation, ${sub.name}`} /></div>
              <div className="flex items-center justify-between gap-2"><span className="text-sm">{s.done}/{s.total} pages · <strong className="font-mono">{(d ? s.hoursLeft / d : s.hoursLeft).toFixed(1)}h/j</strong></span><button className="btn" onClick={() => openErrors(s.id)}>Erreurs ({state.errors.filter(e => e.sub === s.id && e.stage < 3).length})</button></div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}

// ---------- 🟩 Heatmap ----------
export function HeatmapTab() {
  return <div className="space-y-5"><Page title="Heatmap" text="Tes 90 derniers jours de travail" /><Heatmap /></div>;
}

// ---------- 📊 Stats ----------
export function Stats() {
  const { state, setState, stats, toast } = useStore();
  return (
    <div className="space-y-5">
      <Page title="Stats" text="Où tu en es, matière par matière" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Glass tilt className="p-6 flex flex-col justify-between gap-4" halo="rgba(6,182,212,.3)">
          <h2 className="font-bold">Score de maîtrise</h2>
          <div className="flex items-baseline gap-3"><strong className="font-mono text-6xl"><Num v={stats.mastery} />%</strong><span className="font-mono text-sm text-em">Série {stats.streak}j</span></div>
          <div className="space-y-3"><Bar value={stats.mastery} label="Maîtrise" /><p className="text-xs text-mute">45% syllabus · 25% Méthode des J · 30% erreurs guéries</p></div>
        </Glass>
        <Glass tilt className="p-6 flex flex-col gap-4" halo="rgba(139,92,246,.3)"><h2 className="font-bold">Ratio 20 / 40 / 40</h2><div className="flex-1 flex items-center *:w-full"><RatioRing ratio={state.ratio} /></div></Glass>
        <Glass tilt className="p-6" halo="rgba(16,185,129,.3)"><h2 className="font-bold">Radar des matières</h2><Radar syllabus={state.syllabus} errors={state.errors} /></Glass>
      </div>
      <Glass className="p-6 space-y-4">
        <Head title="Maîtrise par matière" text="Évolution depuis ton dernier repère"><button className="btn" onClick={() => { setState(s => ({ ...s, syllabus: s.syllabus.map(x => ({ ...x, prevPct: x.total ? Math.round((x.done / x.total) * 100) : 0 })) })); toast('Nouveau repère enregistré'); }}><Bookmark className="w-3.5 h-3.5" /> Nouveau repère</button></Head>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {stats.courses.map(c => <div key={c.id} className="space-y-1.5 text-sm"><div className="flex justify-between"><span>{SUBJECT_MAP[c.id].name}</span><span className="flex items-center gap-2 font-mono text-xs"><strong>{c.cur}%</strong><span className={`flex items-center gap-1 ${c.delta > 0 ? 'text-em' : c.delta < 0 ? 'text-ro' : 'text-mute'}`}>{c.delta > 0 ? <TrendingUp className="w-3 h-3" /> : c.delta < 0 ? <TrendingDown className="w-3 h-3" /> : null}{c.delta > 0 ? '+' : ''}{c.delta}</span></span></div><Bar value={c.cur} color={SUBJECT_MAP[c.id].color} label={SUBJECT_MAP[c.id].name} /></div>)}
        </div>
      </Glass>
    </div>
  );
}

// ---------- 🏆 Trophées ----------
export function Trophies() {
  const { stats, openTrophy } = useStore();
  return (
    <div className="space-y-5">
      <Page title="Trophées" text={`${stats.trophies.filter(t => t.unlocked).length} débloqués sur ${stats.trophies.length}`} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.trophies.map(t => (
          <Glass key={t.id} tilt halo={t.unlocked ? 'rgba(251,191,36,.35)' : undefined}>
            <button onClick={() => openTrophy(t)} className="w-full h-full p-4 sm:p-5 text-left space-y-3">
              <div className="flex justify-between items-start"><span className={`emoji text-4xl sm:text-5xl ${t.unlocked ? '' : 'grayscale opacity-60'}`}>{t.icon}</span>{t.unlocked ? <span className="chip bg-emerald-500/20 text-em"><Check className="w-3 h-3" /><span className="max-sm:sr-only">Débloqué</span></span> : <Lock className="w-4 h-4 text-mute" />}</div>
              <strong className="block text-sm">{t.name}</strong><div className="flex justify-between text-xs text-mute"><span>{t.tier}</span><span className="font-mono">{t.progress}</span></div><Bar value={t.ratio * 100} color={t.unlocked ? '#10b981' : '#f59e0b'} label={t.name} />
            </button>
          </Glass>
        ))}
      </div>
    </div>
  );
}

// ---------- ⚙️ Réglages ----------
export function Settings() {
  const { state, setState, exportJSON, importJSON, askReset, openLook, replay } = useStore();
  const opt = (key, on, title, text) => <label key={title} className="row p-4 flex items-center gap-3 cursor-pointer"><input type="checkbox" className="w-4 h-4 shrink-0 accent-cyan-500" checked={state[key] === on} onChange={e => setState(s => ({ ...s, [key]: e.target.checked ? on : (key === 'motion' ? 'auto' : false) }))} /><span><strong className="block text-sm">{title}</strong><span className="text-xs text-mute">{text}</span></span></label>;
  return (
    <div className="space-y-5">
      <Page title="Réglages" text="Apparence, animations et sauvegarde" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Glass className="p-6 space-y-3">
          <Head title="Affichage" />
          {opt('motion', 'full', 'Toujours animer', 'Décoché, le site suit le réglage d’animation de ton appareil')}
          {opt('dockPinned', true, 'Garder la barre du bas affichée', 'Décoché, elle se range et remonte quand tu en as besoin')}
          {opt('perfMode', true, 'Mode performance', 'Coupe le flou et une partie des animations sur un PC lent')}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><button className="btn" onClick={openLook}><Sliders className="w-3.5 h-3.5" /> Fond et transparence</button><button className="btn" onClick={replay}><Play className="w-3.5 h-3.5" /> Rejouer l'intro</button></div>
        </Glass>
        <Glass className="p-6 space-y-4 flex flex-col">
          <Head title="Sauvegarde" text="Tout est enregistré dans ce navigateur, automatiquement" />
          <p className="text-sm text-mute flex-1">L'import accepte une sauvegarde de Zénith ou de tes deux anciens sites. Il remplace les données affichées ici. Exporte une copie avant.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2"><button className="btn" onClick={exportJSON}><Download className="w-3.5 h-3.5" /> Exporter en JSON</button><label className="btn cursor-pointer focus-within:outline-2 focus-within:outline-cy"><Upload className="w-3.5 h-3.5" /> Importer un JSON<input type="file" accept="application/json,.json" className="sr-only" onChange={importJSON} /></label><button className="btn sm:col-span-2 text-ro" onClick={askReset}><RotateCcw className="w-3.5 h-3.5" /> Réinitialiser</button></div>
        </Glass>
      </div>
    </div>
  );
}

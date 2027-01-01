// ============================================================
// COMPOSANTS PARTAGÉS, MOTEUR AUDIO, MINUTEUR ET STOCKAGE MÉDIA
// ============================================================
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
import { SUBJECTS, SUBJECT_MAP, STUDY_TYPES, shortDate } from './data.js';

export const Store = createContext(null);
export const useStore = () => useContext(Store);
// Réglage du site (Réglages > Toujours animer), posé sur <html data-motion>
export const reducedMotion = () => document.documentElement.dataset.motion === 'reduce';

// Entrée des cartes : en cascade, puis au défilement (même animation dans les deux modules)
export function enterCards(root, selector) {
  if (reducedMotion()) return undefined;
  const play = (el, i) => el.animate(
    [{ opacity: 0, transform: 'perspective(1000px) translateY(48px) rotateX(-14deg) scale(.94)' }, { opacity: 1, transform: 'perspective(1000px) translateY(0) rotateX(0) scale(1)' }],
    { duration: 560, delay: Math.min(i, 9) * 60, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' });
  const io = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => { io.unobserve(e.target); play(e.target, i); }));
  let n = 0;
  root.querySelectorAll(selector).forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight) play(el, n++); else io.observe(el); });
  return () => io.disconnect();
}

// ---------- Hooks ----------
export function useCountUp(target, duration = 700, start = target) {
  const [val, setVal] = useState(start);
  const prev = useRef(start);
  useEffect(() => {
    const from = prev.current;
    prev.current = target;
    if (from === target || reducedMotion()) { setVal(target); return; }
    let raf;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, Math.max(0, (now - t0) / duration));
      setVal(Math.round(from + (target - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}
export const Num = ({ v }) => useCountUp(v, 900, 0);

// Minuteur calé sur l'horloge : reste juste même quand l'onglet est en arrière-plan
export function useCountdown(initial, onDone) {
  const [t, setT] = useState({ total: initial, sec: initial, running: false, run: 0 });
  const done = useRef(onDone);
  const now = useRef(t);
  done.current = onDone;
  now.current = t;
  useEffect(() => {
    if (!t.running) return;
    const end = Date.now() + now.current.sec * 1000;
    const id = setInterval(() => {
      const sec = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (sec > 0) {
        setT(p => (p.sec === sec ? p : { ...p, sec }));
        return;
      }
      clearInterval(id);
      setT(p => ({ ...p, sec: 0, running: false }));
      done.current();
    }, 250);
    return () => clearInterval(id);
  }, [t.running, t.run]);
  return {
    ...t,
    fresh: t.sec === t.total,
    start: () => setT(p => ({ ...p, sec: p.sec || p.total, running: true, run: p.run + 1 })),
    pause: () => setT(p => ({ ...p, running: false })),
    toggle: () => setT(p => ({ ...p, sec: p.sec || p.total, running: !p.running, run: p.run + 1 })),
    reset: total => setT(p => ({ total: total || p.total, sec: total || p.total, running: false, run: p.run + 1 })),
  };
}

// ---------- Moteur audio (bruits du Site 1 + pluie du Site 2) ----------
class AudioEngine {
  ctx = null;
  gains = {};
  noise(fill, cutoff) {
    const { ctx } = this;
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    fill(buf.getChannelData(0));
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = cutoff;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(f).connect(g).connect(ctx.destination);
    src.start();
    return g;
  }
  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return true;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    this.ctx = new Ctx();
    const white = () => Math.random() * 2 - 1;
    this.gains.brown = this.noise(d => {
      let last = 0;
      for (let i = 0; i < d.length; i++) { last = (last + 0.02 * white()) / 1.02; d[i] = last * 3.2; }
    }, 340);
    this.gains.pink = this.noise(d => {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < d.length; i++) {
        const w = white();
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759; b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856; b4 = 0.55 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.05;
        b6 = w * 0.115926;
      }
    }, 1100);
    this.gains.rain = this.noise(d => { for (let i = 0; i < d.length; i++) d[i] = white() * 0.25; }, 1100);
    const g = this.ctx.createGain();
    g.gain.value = 0;
    [[200, -0.8], [240, 0.8]].forEach(([freq, pan]) => {
      const o = this.ctx.createOscillator();
      o.frequency.value = freq;
      if (this.ctx.createStereoPanner) {
        const p = this.ctx.createStereoPanner();
        p.pan.value = pan;
        o.connect(p).connect(g);
      } else o.connect(g);
      o.start();
    });
    g.connect(this.ctx.destination);
    this.gains.binaural = g;
    return true;
  }
  set(channel, vol) {
    if (vol > 0 && !this.init()) return false;
    const g = this.gains[channel];
    if (g) g.gain.setTargetAtTime(vol * (channel === 'binaural' ? 0.08 : 0.28), this.ctx.currentTime, 0.08);
    return true;
  }
}
export const audio = new AudioEngine();
export const CHANNELS = [
  { id: 'rain', label: 'Pluie' },
  { id: 'brown', label: 'Bruit brun' },
  { id: 'pink', label: 'Bruit rose' },
  { id: 'binaural', label: 'Binaural 40 Hz' },
];

// ---------- Fond importé : conservé dans IndexedDB (trop lourd pour localStorage) ----------
const withMedia = (mode, fn) => new Promise((resolve, reject) => {
  const open = indexedDB.open('aura_bento_media', 1);
  open.onupgradeneeded = () => open.result.createObjectStore('files');
  open.onerror = () => reject(open.error);
  open.onsuccess = () => {
    const db = open.result;
    const tx = db.transaction('files', mode);
    const req = fn(tx.objectStore('files'));
    tx.oncomplete = () => { db.close(); resolve(req.result); };
    tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
  };
});
export const saveMedia = file => withMedia('readwrite', s => s.put(file, 'wallpaper'));
export const loadMedia = () => withMedia('readonly', s => s.get('wallpaper'));

export function shrinkImage(file, max = 900) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * k));
      c.height = Math.max(1, Math.round(img.height * k));
      const g = c.getContext('2d');
      g.fillStyle = '#fff';
      g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });
}

// ---------- Confettis (canvas du Site 2) ----------
export function fireConfetti() {
  const canvas = document.getElementById('confetti');
  if (!canvas || reducedMotion()) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#38bdf8', '#a855f7', '#34d399', '#fbbf24', '#f43f5e'];
  const parts = Array.from({ length: 70 }, (_, i) => ({ x: canvas.width / 2, y: canvas.height / 2, vx: (Math.random() - 0.5) * 14, vy: (Math.random() - 0.8) * 14, r: Math.random() * 5 + 3, c: colors[i % 5], life: 80 }));
  cancelAnimationFrame(fireConfetti.raf);
  const step = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    parts.forEach(p => {
      if (p.life <= 0) return;
      alive = true;
      p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.life--;
      ctx.globalAlpha = p.life / 80;
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (alive) fireConfetti.raf = requestAnimationFrame(step);
  };
  step();
}

// ---------- Carte de verre avec halo et inclinaison 3D ----------
export function Glass({ children, className = '', halo, tilt = false, style, ...rest }) {
  const ref = useRef(null);
  const move = e => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (tilt && e.pointerType === 'mouse' && !reducedMotion()) {
      el.style.transform = `perspective(1200px) rotateX(${((0.5 - y / r.height) * 7).toFixed(2)}deg) rotateY(${((x / r.width - 0.5) * 7).toFixed(2)}deg)`;
    }
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => { if (tilt) ref.current.style.transform = ''; }}
      className={`glass glass-card ${className}`} style={{ ...(halo && { '--halo': halo }), ...style }} {...rest}>
      {children}
    </div>
  );
}

export function Modal({ title, onClose, children, wide = false, top = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const before = document.activeElement;
    if (!ref.current.contains(document.activeElement)) ref.current.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; before?.focus?.({ preventScroll: true }); };
  }, []);
  const trap = e => {
    if (e.key !== 'Tab') return;
    const items = [...ref.current.querySelectorAll('button, input, select, textarea')].filter(x => !x.disabled && x.offsetParent);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };
  return (
    <div className={`fixed inset-0 z-60 bg-black/60 flex justify-center p-4 ${top ? 'items-start sm:pt-24' : 'items-center'}`} onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} onKeyDown={trap}
        className={`pop w-full ${wide ? 'max-w-lg' : 'max-w-md'} max-h-full overflow-y-auto rounded-3xl border border-line bg-panel p-5 sm:p-6 space-y-4 shadow-2xl outline-none`}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-bold text-lg">{title}</h2>
          <button className="btn btn-icon" onClick={onClose} aria-label="Fermer"><X className="w-4 h-4" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ---------- Petits éléments ----------
export const Page = ({ title, text, children }) => {
  const { emoji } = useStore();
  return (
  <div className="flex flex-wrap items-end justify-between gap-3">
    <div>
      <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3"><span className="emoji emoji-in" aria-hidden="true">{emoji}</span>{title}</h1>
      {text && <p className="text-sm text-mute mt-1">{text}</p>}
    </div>
    {children && <div className="flex flex-wrap gap-2">{children}</div>}
  </div>
  );
};
export const Head = ({ title, text, icon: Icon, children }) => (
  <div className="flex flex-wrap items-center justify-between gap-2">
    <div>
      <h2 className="font-bold text-base flex items-center gap-2">{Icon && <Icon className="w-4 h-4 text-cy" />}{title}</h2>
      {text && <p className="text-xs text-mute mt-0.5">{text}</p>}
    </div>
    {children}
  </div>
);
export const Bar = ({ value, color = 'linear-gradient(90deg, #22d3ee, #818cf8, #34d399)', label }) => (
  <div className="track" role="progressbar" aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
    <div style={{ width: `${Math.min(100, Math.max(0, value))}%`, background: color }} />
  </div>
);
export const SubChip = ({ id, children }) => {
  const s = SUBJECT_MAP[id];
  return <span className="chip" style={{ background: s.bg, color: s.text }}>{children || s.short}</span>;
};
export const SubjectSelect = ({ all, className = '', ...p }) => (
  <select className={`field ${className}`} aria-label="Matière" {...p}>
    {all && <option value="all">Toutes les matières</option>}
    {SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
  </select>
);
export const Empty = ({ children }) => <p className="row p-4 text-sm text-mute text-center">{children}</p>;
export const CheckRow = ({ checked, onChange, onDelete, children, end }) => (
  <div className={`row flex items-center gap-2 pr-2 ${checked ? 'opacity-65' : ''}`}>
    <label className="flex flex-1 min-w-0 items-center gap-3 p-3 text-sm cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} className="w-4 h-4 shrink-0 accent-emerald-500" />
      <span className={`min-w-0 break-words ${checked ? 'line-through' : ''}`}>{children}</span>
    </label>
    {end}
    {onDelete && <button className="btn btn-icon border-0 bg-transparent" onClick={onDelete} aria-label="Supprimer"><X className="w-3.5 h-3.5" /></button>}
  </div>
);

export function Ring({ progress, size = 'w-48 h-48', live, children }) {
  const c = 2 * Math.PI * 78;
  return (
    <div className={`relative ${size} mx-auto ${live ? 'ring-live' : ''}`}>
      <svg viewBox="0 0 180 180" className="w-full h-full -rotate-90" aria-hidden="true">
        <defs><linearGradient id="ringGrad"><stop stopColor="#38bdf8" /><stop offset="1" stopColor="#a855f7" /></linearGradient></defs>
        <circle cx="90" cy="90" r="78" fill="none" stroke="var(--line)" strokeWidth="10" />
        <circle cx="90" cy="90" r="78" fill="none" stroke="url(#ringGrad)" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * progress} className="ring-arc" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

// ---------- Graphiques ----------
export function Radar({ syllabus, errors }) {
  const scores = useMemo(() => SUBJECTS.map(sub => {
    const s = syllabus.find(x => x.id === sub.id);
    const errs = errors.filter(e => e.sub === sub.id);
    const heal = errs.length ? errs.filter(e => e.stage === 3).length / errs.length : 0.85;
    return { sub, score: Math.round(Math.min(100, Math.max(12, (s.total ? s.done / s.total : 0) * 72 + heal * 28))) };
  }), [syllabus, errors]);
  const pt = (i, r) => {
    const a = (Math.PI * 2 * i) / SUBJECTS.length - Math.PI / 2;
    return [140 + Math.cos(a) * 88 * r, 130 + Math.sin(a) * 88 * r];
  };
  const poly = f => SUBJECTS.map((_, i) => pt(i, f(i)).join(',')).join(' ');
  return (
    <svg viewBox="0 0 280 264" className="w-full max-w-[290px] mx-auto" role="img" aria-label={scores.map(s => `${s.sub.name} ${s.score}%`).join(', ')}>
      <defs><linearGradient id="radarGrad" x2="1" y2="1"><stop stopColor="rgba(6,182,212,.55)" /><stop offset=".5" stopColor="rgba(139,92,246,.45)" /><stop offset="1" stopColor="rgba(16,185,129,.55)" /></linearGradient></defs>
      {[0.25, 0.5, 0.75, 1].map(l => <polygon key={l} points={poly(() => l)} fill="none" stroke="var(--line)" />)}
      {SUBJECTS.map((s, i) => { const [x, y] = pt(i, 1); return <line key={s.id} x1="140" y1="130" x2={x} y2={y} stroke="var(--line)" />; })}
      <polygon points={poly(i => scores[i].score / 100)} className="radar-shape" fill="url(#radarGrad)" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
      {scores.map((s, i) => {
        const [x, y] = pt(i, s.score / 100);
        const [lx, ly] = pt(i, 1.25);
        return (
          <g key={s.sub.id} textAnchor="middle">
            <circle cx={x} cy={y} r="4" fill={s.sub.color} stroke="var(--panel)" strokeWidth="2" />
            <text x={lx} y={ly} fill="var(--ink)" fontSize="11" fontWeight="600">{s.sub.short}</text>
            <text x={lx} y={ly + 12} fill={s.sub.text} fontSize="10.5" fontFamily="var(--font-mono)">{s.score}%</text>
          </g>
        );
      })}
    </svg>
  );
}

export function RatioRing({ ratio }) {
  const total = Math.max(1, ratio.lecture + ratio.recall + ratio.exams);
  const pL = Math.round((ratio.lecture / total) * 100), pR = Math.round((ratio.recall / total) * 100);
  const vals = { lecture: pL, recall: pR, exams: Math.max(0, 100 - pL - pR) };
  const c = 2 * Math.PI * 54;
  let off = 0;
  return (
    <div className="flex flex-col sm:flex-row md:flex-col xl:flex-row items-center gap-4">
      <div className="relative w-32 h-32 shrink-0">
        <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90" aria-hidden="true">
          {STUDY_TYPES.map(t => {
            const len = (vals[t.id] / 100) * c;
            const el = <circle key={t.id} cx="66" cy="66" r="54" fill="none" stroke={t.color} strokeWidth="13" strokeDasharray={`${Math.max(0, len - 3)} ${c}`} strokeDashoffset={-off} />;
            off += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center font-mono"><span className="text-[11px] text-mute">20/40/40</span><strong className="text-xs">Équilibre</strong></div>
      </div>
      <div className="space-y-2.5 w-full text-xs">
        {STUDY_TYPES.map(t => (
          <div key={t.id} className="space-y-1">
            <div className="flex justify-between"><span className="flex items-center gap-1.5"><i className="w-2 h-2 rounded-full" style={{ background: t.color }} />{t.label}</span><span className="font-mono"><strong>{vals[t.id]}%</strong> <span className="text-mute">/{t.target}%</span></span></div>
            <Bar value={vals[t.id]} color={t.color} label={t.label} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Heatmap() {
  const { state, setState, stats } = useStore();
  const [date, setDate] = useState(null);
  const box = useRef(null);
  const day = state.heatmap.find(d => d.date === date);
  useEffect(() => { box.current.scrollLeft = box.current.scrollWidth; }, []);
  const add = n => setState(s => ({ ...s, heatmap: s.heatmap.map(d => (d.date === date ? { ...d, hours: Math.min(24, Math.max(0, Math.round((d.hours + n) * 10) / 10)) } : d)) }));
  const shade = h => (h === 0 ? 'var(--fill2)' : h < 2 ? 'rgba(8,145,178,.4)' : h < 4 ? 'rgba(8,145,178,.9)' : '#34d399');
  return (
    <Glass className="p-5 sm:p-6 space-y-4">
      <Head title="Heatmap de constance (90 jours)" text="Choisis une case pour voir le détail ou corriger les heures">
        <div className="flex flex-wrap gap-2"><span className="chip row text-em">{stats.totalHours}h cumulées</span><span className="chip row text-am">Série {stats.streak}j</span><span className="chip row">Record {stats.best}j</span></div>
      </Head>
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-5 items-center">
      <div ref={box} className="overflow-x-auto py-1">
        <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-max p-1">
          {state.heatmap.map((d, i) => (
            <button key={d.date} onClick={() => setDate(d.date)} title={`${shortDate(d.date)} : ${d.hours}h`} aria-label={`${shortDate(d.date)}, ${d.hours} heures`} aria-pressed={d.date === date}
              className={`cell w-4 h-4 sm:w-5 sm:h-5 rounded-[5px] border border-line ${d.date === date ? 'outline-2 outline-cy' : ''}`} style={{ background: shade(d.hours), animationDelay: `${Math.floor(i / 7) * 32 + (i % 7) * 14}ms` }} />
          ))}
        </div>
      </div>
      {day ? (
        <div className="row p-4 text-sm space-y-3">
          <span><strong>{shortDate(day.date)}</strong> · {day.hours}h{day.focus > 0 && ` · Focus ${day.focus}%`}</span>
          <div className="flex flex-wrap gap-1.5">{day.blocks.map((b, i) => <SubChip key={i} id={b.sub}>{SUBJECT_MAP[b.sub].short} {b.duration}m</SubChip>)}</div>
          <div className="flex gap-2"><button className="btn" onClick={() => add(-1)} disabled={!day.hours}><Minus className="w-3 h-3" /> 1h</button><button className="btn" onClick={() => add(1)}><Plus className="w-3 h-3" /> 1h</button></div>
        </div>
      ) : (
        <div className="space-y-3 text-sm text-mute">
          <p>{stats.activeDays} jours étudiés sur 90, soit {(stats.totalHours / Math.max(1, stats.activeDays)).toFixed(1)}h par jour actif.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">{[[0, "Repos"], [1, "Moins de 2h"], [3, "2 à 4h"], [5, "4h et plus"]].map(([h, l]) => <span key={l} className="flex items-center gap-1.5"><i className="w-3 h-3 rounded-[3px] border border-line" style={{ background: shade(h) }} />{l}</span>)}</div>
        </div>
      )}
      </div>
    </Glass>
  );
}

export function Ebbinghaus() {
  return (
    <svg viewBox="0 0 360 165" className="w-full" role="img" aria-label="Avec la Méthode des J, la rétention reste haute ; sans rappel, elle chute">
      <path d="M25 18V140H345" fill="none" stroke="var(--line)" />
      <path d="M25 22Q70 118 340 132" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M25 22Q45 55 65 26Q95 62 130 28Q175 56 225 30Q280 48 340 32" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" pathLength="1" className="draw" />
      <g fill="var(--mute)" fontSize="10" fontFamily="var(--font-mono)">{[[20, 'J0'], [56, 'J+1'], [120, 'J+3'], [215, 'J+7'], [270, 'J+14'], [320, 'J+30']].map(([x, l]) => <text key={l} x={x} y="156">{l}</text>)}</g>
      <text x="235" y="116" fill="var(--ro)" fontSize="10.5">Sans rappel</text>
      <text x="235" y="18" fill="var(--em)" fontSize="10.5">Méthode des J</text>
    </svg>
  );
}

export function GpaCurve({ curve, target }) {
  const lo = Math.max(0, Math.floor(Math.min(target, ...curve.map(c => c.avg)) - 2));
  const y = v => 92 - ((v - lo) / (20 - lo)) * 78;
  const x = i => (curve.length < 2 ? 180 : 40 + (i * 270) / (curve.length - 1));
  return (
    <svg viewBox="0 0 340 120" className="w-full" role="img" aria-label={`Moyenne cumulée : ${curve.map(c => `${c.label} ${c.avg.toFixed(1)}`).join(', ') || 'aucune note'}`}>
      <line x1="30" x2="320" y1={y(target)} y2={y(target)} stroke="#f59e0b" strokeDasharray="4 4" />
      <text x="26" y={y(target) + 4} textAnchor="end" fill="var(--am)" fontSize="10.5">{target}</text>
      <polyline points={curve.map((c, i) => `${x(i)},${y(c.avg)}`).join(' ')} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" pathLength="1" className="draw" />
      {curve.map((c, i) => (
        <g key={c.label} textAnchor="middle" fontSize="10.5"><circle cx={x(i)} cy={y(c.avg)} r="4" fill="#10b981" /><text x={x(i)} y={y(c.avg) - 9} fill="var(--ink)" fontFamily="var(--font-mono)">{c.avg.toFixed(1)}</text><text x={x(i)} y="113" fill="var(--mute)">{c.label}</text></g>
      ))}
    </svg>
  );
}

// ---------- Fond d'écran ----------
const ORBS = {
  aura: ['#6366f1', '#06b6d4', '#a855f7', '#f43f5e'],
  nebula: ['#7c3aed', '#c026d3', '#4c1d95', '#db2777'],
  synthwave: ['#db2777', '#7c3aed'],
  ocean: ['#0891b2', '#0369a1', '#0d9488', '#22d3ee'],
  golden: ['#d97706', '#ea580c', '#be185d', '#f59e0b'],
};
const ORB_POS = [{ top: '-14%', left: '-10%', width: '50vw', height: '50vw' }, { bottom: '-16%', right: '-8%', width: '46vw', height: '46vw', animationDelay: '-5s' }, { top: '28%', left: '32%', width: '38vw', height: '38vw', animationDelay: '-9s' }, { bottom: '12%', left: '8%', width: '32vw', height: '32vw', animationDelay: '-13s' }];
export function Wallpaper({ wp, url }) {
  const media = wp.mode !== 'preset' && url;
  const css = { filter: `blur(${wp.blur}px)`, transform: `scale(${1 + wp.blur / 200})` };
  const move = useRef(null);
  // Le fond suit doucement la souris
  useEffect(() => {
    const onMove = e => {
      if (e.pointerType !== 'mouse' || reducedMotion()) return;
      move.current.style.transform = `translate(${((0.5 - e.clientX / innerWidth) * 50).toFixed(1)}px, ${((0.5 - e.clientY / innerHeight) * 50).toFixed(1)}px)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);
  return (
    <div className="wall" aria-hidden="true">
      <div ref={move} className="wall-move">
        {media && wp.mode === 'image' && <img src={url} alt="" className="w-full h-full object-cover" style={css} />}
        {media && wp.mode === 'video' && <video src={url} autoPlay loop muted playsInline className="w-full h-full object-cover" style={css} />}
        {!media && ORBS[wp.preset].map((c, i) => <div key={wp.preset + i} className="orb" style={{ ...ORB_POS[i], background: `radial-gradient(circle, ${c}, transparent 68%)` }} />)}
        {!media && (wp.preset === 'synthwave' ? <div className="synth" /> : <div className="mesh" />)}
      </div>
      <div className="absolute inset-0" style={{ background: `rgba(var(--veil), ${wp.darkness})` }} />
    </div>
  );
}

// ============================================================
// APPLICATION : ÉTAT GLOBAL, EN-TÊTE, BARRE DU BAS ET FENÊTRES
// ============================================================
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { mountQcm } from 'virtual:qcm';
import {
  Flame, Play, Pause, Volume2, VolumeX, Command, Plus,
  Download, Image as ImageIcon, Video, Sliders, Rotate3d, ArrowUp, Sun, Moon, EyeOff,
  Zap, Gauge, X, Search, Timer, Coffee,
} from 'lucide-react';
import {
  STORAGE_KEY, SUBJECT_MAP, ERROR_TYPES, WALLPAPERS, XP_PER_LEVEL, STUDY_TYPES, energyOf, todayISO, formatTime, uid, loadState, normalize,
  readBackup, createDefaultState, computeStats, spreadLate,
} from './data.js';
import {
  Store, useCountdown, useCountUp, audio, CHANNELS, saveMedia, loadMedia, shrinkImage, fireConfetti, reducedMotion, enterCards,
  Modal, SubjectSelect, Wallpaper, Bar,
} from './ui.jsx';
import { Focus, Errors, Flashcards, Blurting, Syllabus, Ects, Lab, Boss } from './tabs.jsx';
import { Hq, Day, Tasks, JMethod, Memory, Planning, Exams, HeatmapTab, Stats, Trophies, Settings } from './pilotage.jsx';
import { BRAND, Logo, Boot, burstXP } from './brand.jsx';
import { Dock } from './dock.jsx';
import { MODULES, QCM_TABS, CARNET, setUrl, readShell, writeShell, qcmTab, qcmPomo, subjectOf, errorId, errorFromQcm, noteFromQcm } from './pont.js';

const TABS = [
  { id: 'hq', label: 'QG', emoji: '⚡', view: Hq },
  { id: 'jmethod', label: 'Méthode J', emoji: '📅', view: JMethod },
  { id: 'errors', label: 'Erreurs', emoji: '📕', view: Errors },
  { id: 'cards', label: 'Flashcards', emoji: '🃏', view: Flashcards },
  { id: 'planning', label: 'Planning', emoji: '🗓️', view: Planning },
  { id: 'ects', label: 'ECTS', emoji: '🎓', view: Ects },
  { id: 'heatmap', label: 'Heatmap', emoji: '🟩', view: HeatmapTab },
  { id: 'stats', label: 'Stats', emoji: '📊', view: Stats },
  { id: 'focus', label: 'Focus', emoji: '🔥', view: Focus },
  { id: 'day', label: 'Journée', emoji: '☀️', view: Day },
  { id: 'tasks', label: 'Tâches', emoji: '✅', view: Tasks },
  { id: 'syllabus', label: 'Syllabus', emoji: '📚', view: Syllabus },
  { id: 'exams', label: 'Examens', emoji: '⏳', view: Exams },
  { id: 'sheet', label: 'Feuille', emoji: '📝', view: Blurting },
  { id: 'memory', label: 'Mémoire', emoji: '🧠', view: Memory },
  { id: 'trophies', label: 'Trophées', emoji: '🏆', view: Trophies },
  { id: 'lab', label: 'Lab', emoji: '🧪', view: Lab },
  { id: 'boss', label: 'Boss', emoji: '🐲', view: Boss },
  { id: 'settings', label: 'Réglages', emoji: '⚙️', view: Settings },
];
const SILENCE = Object.fromEntries(CHANNELS.map(c => [c.id, 0]));
const EMPTY_ERROR = { sub: 'micro', type: ERROR_TYPES[0], severity: 3, chapter: '', cause: '', rule: '', image: null };
const systemTheme = () => (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

export default function App() {
  const [state, setState] = useState(() => loadState({ getItem: k => localStorage.getItem(k) })); // lecture à l'essai : si le navigateur bloque l'enregistrement, l'application s'ouvre quand même
  const [booting, setBooting] = useState(true); // true, puis 'open' quand la pièce ouvre le site, puis false
  const [dir, setDir] = useState(1);
  const main = useRef(null);
  const [tab, setTab] = useState('hq');
  const [mod, setMod] = useState('carnet'); // module affiché : qcm | carnet
  const [q, setQ] = useState({ tab: 'home', kind: '', exam: false, label: 'Focus', sub: '', badges: {} }); // ce que le QCM affiche
  const [auto, setAuto] = useState(() => readShell().auto === true); // thème de l'appareil (option « Automatique » du QCM)
  const [modal, setModal] = useState(null); // cmd | wallpaper | error | debrief | exam | trophy | reset | import | more
  const [toastMsg, setToastMsg] = useState(null);
  const [zen, setZen] = useState(false);
  const [errSub, setErrSub] = useState('all');
  const [volumes, setVolumes] = useState(SILENCE);
  const [clock, setClock] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mediaUrl, setMediaUrl] = useState('');
  const [trophy, setTrophy] = useState(null);
  const [pending, setPending] = useState(null);

  // ---------- Sauvegarde ----------
  const latest = useRef(state);
  const toastTimer = useRef(0);
  latest.current = state;
  const toast = useCallback(msg => {
    clearTimeout(toastTimer.current);
    setToastMsg(msg);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2800);
  }, []);
  const save = useCallback(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(latest.current)); }
    catch (e) { if (e.name !== 'SecurityError') toast('Stockage plein : exporte tes données et supprime des images'); } // enregistrement bloqué : le QCM a déjà prévenu
  }, [toast]);
  useEffect(() => {
    const id = setTimeout(save, 200);
    return () => clearTimeout(id);
  }, [state, save]);
  useEffect(() => {
    window.addEventListener('pagehide', save);
    return () => window.removeEventListener('pagehide', save);
  }, [save]);

  // Horloge, et passage au jour suivant si la page reste ouverte
  useEffect(() => {
    const tick = () => {
      setClock(new Date().toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' }));
      if (latest.current.daily.date !== todayISO()) setState(s => normalize(s));
    };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  // ---------- Thème et fond ----------
  const { wallpaper: wp, theme, motion } = state;
  useLayoutEffect(() => {
    const os = window.matchMedia('(prefers-reduced-motion: reduce)');
    const set = () => { document.documentElement.dataset.motion = qHost.current.dataset.motion = motion === 'auto' && os.matches ? 'reduce' : 'full'; };
    set();
    os.addEventListener('change', set);
    return () => os.removeEventListener('change', set);
  }, [motion]);
  const mode = energyOf(state.energy);
  useLayoutEffect(() => {
    const r = document.documentElement;
    r.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#04060d' : '#ede9fe';
    r.style.setProperty('--glass-alpha', wp.glassOpacity);
    r.style.setProperty('--energy-border', mode.border);
    r.style.setProperty('--energy-glow', mode.glow);
  }, [theme, wp.glassOpacity, mode]);
  useEffect(() => {
    if (state.wallpaper.mode === 'preset') return;
    loadMedia().then(f => f && setMediaUrl(URL.createObjectURL(f))).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const setWp = patch => setState(s => ({ ...s, wallpaper: { ...s.wallpaper, ...patch } }));
  const uploadWallpaper = async (e, kind) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith(`${kind}/`)) { toast('Ce format de fichier ne convient pas'); return; }
    if (mediaUrl) URL.revokeObjectURL(mediaUrl);
    setMediaUrl(URL.createObjectURL(file));
    setWp({ mode: kind });
    try { await saveMedia(file); toast('Fond enregistré'); }
    catch { toast('Fond affiché, mais trop lourd pour être conservé'); }
  };

  // ---------- Deux modules : ils restent montés tous les deux, un seul est affiché ----------
  const qHost = useRef(null), qcm = useRef(null), qTitle = useRef('Focus'), modAt = useRef(mod), scrollAt = useRef({}), dockH = useRef(0), live = useRef(null);
  live.current = { theme, auto, modal, booting };
  const paintTitle = () => { document.title = modAt.current === 'qcm' ? `${qTitle.current} | ${BRAND}` : BRAND; };
  const isScrolled = () => window.scrollY >= (modAt.current === 'qcm' ? 40 : 180); // l'en-tête se réduit plus tôt en QCM : la barre du module prend sa place
  // Chaque module retrouve sa position de défilement ; quiet : le QCM va lui-même dessiner un écran
  const show = useCallback((m, quiet = false) => {
    if (modAt.current === m) return;
    scrollAt.current[modAt.current] = window.scrollY;
    qcm.current.leave();
    modAt.current = m;
    flushSync(() => { setMod(m); setModal(null); });
    window.scrollTo(0, scrollAt.current[m] || 0);
    setScrolled(isScrolled());
    paintTitle();
    if (m === 'qcm' && !quiet) qcm.current.shown();
  }, []);
  const locked = () => { if (!qcm.current.locked()) return false; qcm.current.lockedToast(); return true; }; // examen blanc en cours
  const openModule = m => {
    if (m === modAt.current) { window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' }); return; }
    if (m === 'carnet' && locked()) return;
    show(m);
    setUrl(m === 'qcm' ? qcm.current.hash() : CARNET + at.current);
  };
  const openQcm = id => {
    flushSync(() => setModal(null));
    show('qcm', id !== 'save' && id !== 'settings');
    qcm.current.open(id);
    setUrl(qcm.current.hash());
  };

  // ---------- Navigation du Carnet ----------
  const at = useRef(tab);
  const go = useCallback(id => {
    if (locked()) return;
    show('carnet');
    const pos = x => TABS.findIndex(t => t.id === x);
    setDir(pos(id) >= pos(at.current) ? 1 : -1);
    at.current = id;
    setTab(id);
    setModal(null);
    setUrl(CARNET + id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const openErrors = sub => { setErrSub(sub); go('errors'); };

  // ---------- Mise en route du QCM et services que la coque lui rend ----------
  useLayoutEffect(() => {
    const host = qHost.current;
    if (host.shadowRoot) return;
    let seen = '', pos = 0, way = 1, stop = null;
    const shell = {
      setUrl,
      visible: () => modAt.current === 'qcm',
      keys: () => modAt.current === 'qcm' && !live.current.modal && !live.current.booting,
      changed: x => {
        const k = JSON.stringify(x);
        if (k === seen) return;
        seen = k;
        const p = QCM_TABS.findIndex(t => t.id === qcmTab(x));
        way = p >= pos ? 1 : -1;
        pos = p;
        setQ(x);
      },
      title: t => { qTitle.current = t; paintTitle(); },
      flash: (t, base) => { if (t) document.title = t; else { qTitle.current = base; paintTitle(); } },
      pomo: qcmPomo.set,
      enter: view => {
        stop?.();
        stop = null;
        if (modAt.current !== 'qcm' || live.current.booting === true || reducedMotion() || latest.current.perfMode) return;
        view.animate([{ opacity: 0, transform: `translateX(${way * 70}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
        stop = enterCards(view, '.card');
      },
      reducedMotion,
      dock: () => dockH.current,
      dark: () => live.current.theme === 'dark',
      getTheme: () => (live.current.auto ? null : live.current.theme),
      setTheme: t => {
        live.current.theme = t || systemTheme();
        live.current.auto = !t;
        setAuto(!t);
        setState(s => ({ ...s, theme: t || systemTheme() }));
      },
      carnetTabs: () => TABS,
      hasError: k => latest.current.errors.some(e => e.id === errorId(k)),
      sendError: d => { flushSync(() => setState(s => ({ ...s, xp: s.xp + 15, errors: [errorFromQcm(d), ...s.errors] }))); save(); },
      sendNote: text => { flushSync(() => setState(s => ({ ...s, notes: [noteFromQcm(text, s.notes.length), ...s.notes] }))); save(); },
      openCarnet: (course, id = 'errors') => { if (course) setErrSub(subjectOf(course)); go(id); },
      importCarnet: raw => {
        const data = readBackup(raw);
        if (!data) return false;
        qcm.current.leave();
        setPending(data);
        setModal('import');
        return true;
      },
    };
    // Boutons Précédent et Suivant du navigateur, d'un module à l'autre. Enregistré avant l'écouteur du QCM.
    window.addEventListener('hashchange', () => {
      const h = window.location.hash;
      if (h.startsWith('#/')) { show('qcm'); return; }
      const id = TABS.find(t => CARNET + t.id === h)?.id;
      if (!id || (id === at.current && modAt.current === 'carnet')) return;
      if (locked()) setUrl(qcm.current.hash(), 'replaceState');
      else go(id);
    });
    qcm.current = mountQcm({ host, shell });
    // Premier module : examen en cours, sinon adresse, sinon le dernier utilisé
    const h = window.location.hash;
    const id = TABS.find(t => CARNET + t.id === h)?.id;
    if (id) { at.current = id; setTab(id); }
    modAt.current = qcm.current.locked() || h.startsWith('#/') || (!id && readShell().mod === 'qcm') ? 'qcm' : 'carnet';
    setMod(modAt.current);
    setUrl(modAt.current === 'qcm' ? qcm.current.hash() : CARNET + at.current, 'replaceState');
    paintTitle();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { document.documentElement.dataset.mod = mod; writeShell({ mod, auto }); }, [mod, auto]);
  useLayoutEffect(() => {
    qcm.current.theme(auto ? null : theme);
    if (!auto) return;
    const os = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => { if (systemTheme() !== theme) setState(s => ({ ...s, theme: systemTheme() })); };
    follow();
    os.addEventListener('change', follow);
    return () => os.removeEventListener('change', follow);
  }, [auto, theme]);
  // Place réservée à la barre du bas : les boutons collants du QCM se posent juste au-dessus
  const lift = useCallback(h => { dockH.current = h * 16; qHost.current?.style.setProperty('--dock-h', `${h}rem`); }, []);

  // ---------- Entrée des cartes : en cascade, puis au défilement ----------
  useLayoutEffect(() => {
    if (booting === true || latest.current.perfMode) return;
    if (mod === 'carnet') return enterCards(main.current, '.glass-card');
  }, [tab, mod, booting === true]); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => { if (booting !== true && mod === 'qcm') qcm.current.shown(); }, [booting === true]); // eslint-disable-line react-hooks/exhaustive-deps

  const xpBefore = useRef(state.xp);
  useEffect(() => {
    const gain = state.xp - xpBefore.current;
    xpBefore.current = state.xp;
    if (gain > 0 && gain <= 200 && !state.perfMode) burstXP(gain);
  }, [state.xp]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- Récompenses et minuteurs ----------
  const reward = (xp, msg, party = xp === 0) => {
    if (xp) setState(s => ({ ...s, xp: s.xp + xp }));
    if (party && !state.perfMode) fireConfetti();
    toast(msg);
  };
  const [phase, setPhase] = useState('work');
  const [focusSub, setFocusSub] = useState('micro');
  const [focusType, setFocusType] = useState('recall');
  const slips = useRef(0);
  const timer = useCountdown(mode.work, () => {
    if (phase === 'work') {
      const minutes = Math.round(timer.total / 60);
      const quality = Math.max(40, 100 - slips.current * 6);
      setState(s => ({
        ...s,
        xp: s.xp + 100,
        pomoCompleted: s.pomoCompleted + 1,
        daily: { ...s.daily, pomo: s.daily.pomo + 1 },
        ratio: { ...s.ratio, [focusType]: s.ratio[focusType] + minutes / 25 },
        heatmap: s.heatmap.map(d => {
          if (d.date !== todayISO()) return d;
          const hours = Math.min(24, Math.round((d.hours + minutes / 60) * 10) / 10);
          return { ...d, hours, focus: d.focus ? Math.round((d.focus + quality) / 2) : quality, blocks: [...d.blocks, { sub: focusSub, duration: minutes, mode: STUDY_TYPES.find(x => x.id === focusType).label }] };
        }),
      }));
      reward(0, `Bloc ${mode.mode} validé ! +100 XP`);
    } else toast('Pause terminée, on reprend');
    switchPhase();
  });
  function switchPhase(to = phase === 'work' ? 'rest' : 'work', m = mode) {
    slips.current = 0;
    setPhase(to);
    timer.reset(m[to]);
  }
  const focus = { ...timer, phase, sub: focusSub, setSub: setFocusSub, type: focusType, setType: setFocusType };
  const applyMode = m => {
    setState(s => ({ ...s, energy: m.id }));
    switchPhase('work', m);
    toast(`Mode ${m.label} : ${m.mode}`);
  };
  const logDistraction = () => {
    slips.current += 1;
    const time = new Date().toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
    setState(s => ({ ...s, distractions: [...s.distractions, { time, date: todayISO() }].slice(-200) }));
    toast('Distraction notée, reviens à ton bloc');
  };

  const [bossSub, setBossSub] = useState('micro');
  const [bossParts, setBossParts] = useState(0);
  const winBoss = () => {
    setState(s => ({ ...s, bossWins: s.bossWins + 1 }));
    reward(150, 'Boss vaincu ! +150 XP', true);
    setModal('exam');
  };
  const bossTimer = useCountdown(7200, winBoss);
  const boss = { ...bossTimer, sub: bossSub, setSub: setBossSub, parts: bossParts, setParts: setBossParts };
  const finishBoss = () => { bossTimer.reset(); setBossParts(0); winBoss(); };

  // ---------- Audio ----------
  const setVolume = (id, v) => {
    if (!audio.set(id, v)) { toast('Audio non disponible dans ce navigateur'); return; }
    setVolumes(p => ({ ...p, [id]: v }));
  };
  const muteAll = () => { CHANNELS.forEach(c => audio.set(c.id, 0)); setVolumes(SILENCE); };
  const playing = CHANNELS.filter(c => volumes[c.id] > 0);
  const cycleAudio = () => {
    const next = !playing.length ? 'rain' : playing.length === 1 && playing[0].id === 'rain' ? 'brown' : null;
    muteAll();
    if (next) { setVolume(next, 0.5); toast(`Ambiance : ${CHANNELS.find(c => c.id === next).label}`); } else toast('Audio coupé');
  };

  // ---------- Import, export, remise à zéro ----------
  const exportJSON = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `zenith-${todayISO()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Sauvegarde exportée');
  };
  const importJSON = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const raw = JSON.parse(await file.text());
      if (qcm.current.isBackup(raw)) { qcm.current.importFile(file); return; } // sauvegarde du QCM : c'est lui qui s'en charge
      const data = readBackup(raw);
      if (!data) throw new Error('format');
      setPending(data);
      setModal('import');
    } catch { toast('Ce fichier n’est pas une sauvegarde reconnue'); }
  };

  const toggleZen = () => { setZen(!zen); toast(zen ? 'Mode Zen désactivé' : 'Mode Zen activé'); };
  const toggleTheme = () => { setAuto(false); setState(s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })); };
  const openSearch = () => { if (mod === 'qcm') { setModal(null); qcm.current.openCmd(); } else setModal(m => (m === 'cmd' ? null : 'cmd')); };
  const askError = () => { if (locked()) return; if (mod === 'qcm') qcm.current.leave(); setModal(m => (m === 'error' ? null : 'error')); };

  // ---------- Clavier, défilement, ondulation ----------
  const keys = useRef(null);
  keys.current = e => {
    const cmd = e.metaKey || e.ctrlKey;
    if (booting) return;
    if (cmd && e.key.toLowerCase() === 'k') { if (!e.defaultPrevented) { e.preventDefault(); openSearch(); } } // déjà traité : le QCM vient d'ouvrir sa recherche
    else if (cmd && e.key.toLowerCase() === 'e') { e.preventDefault(); askError(); }
    else if (e.key === 'Escape') { if (modal) setModal(null); else if (!e.defaultPrevented && !qcm.current.busy() && !qcm.current.dismiss() && zen) toggleZen(); }
    else if (mod === 'carnet' && e.code === 'Space' && !e.repeat && !modal && tab === 'focus' && focus.running && phase === 'work' && !['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(document.activeElement.tagName)) { e.preventDefault(); logDistraction(); }
  };
  useEffect(() => {
    const onKey = e => keys.current(e);
    const onScroll = () => setScrolled(isScrolled());
    const onClick = e => {
      const b = e.composedPath()[0].closest?.('.btn'); // y compris dans la bulle du QCM
      if (!b || b.disabled || !e.clientX || reducedMotion()) return;
      const r = b.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      b.appendChild(s);
      setTimeout(() => s.remove(), 600);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('scroll', onScroll); document.removeEventListener('click', onClick); };
  }, []);

  // ---------- Dérivés ----------
  const stats = useMemo(() => computeStats(state), [state]);
  const level = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  const xpPct = ((state.xp % XP_PER_LEVEL) / XP_PER_LEVEL) * 100;
  const xp = useCountUp(state.xp);
  const current = TABS.find(t => t.id === tab);
  const View = current.view;
  const inQcm = mod === 'qcm', exam = inQcm && q.exam, qTab = qcmTab(q);
  const openBoot = useCallback(() => setBooting('open'), []);
  const endBoot = useCallback(() => setBooting(false), []);
  const close = () => setModal(null);

  const commands = [
    ...TABS.map(t => ({ label: t.label, emoji: t.emoji, run: () => go(t.id) })),
    { label: focus.running ? 'Mettre le minuteur en pause' : `Lancer un bloc ${mode.mode}`, icon: focus.running ? Pause : Play, run: () => { go('focus'); timer.toggle(); } },
    { label: 'Ajouter une erreur', icon: Plus, run: () => setModal('error') },
    { label: 'Débriefing du soir', icon: Zap, run: () => setModal('debrief') },
    { label: theme === 'dark' ? 'Passer en verre clair' : 'Passer en verre sombre', icon: theme === 'dark' ? Sun : Moon, run: toggleTheme },
    { label: zen ? 'Quitter le mode Zen' : 'Activer le mode Zen', icon: EyeOff, run: toggleZen },
    { label: "Changer l'ambiance sonore", icon: Volume2, run: cycleAudio },
    { label: "Personnaliser le fond d'écran", icon: ImageIcon, run: () => setModal('wallpaper') },
    { label: "Rejouer l'animation d'ouverture", icon: Rotate3d, run: () => setBooting(true) },
    { label: 'Exporter une sauvegarde JSON', icon: Download, run: exportJSON },
    { label: 'QCM : chercher un chapitre, une notion ou une question', icon: Search, run: () => { openModule('qcm'); qcm.current.openCmd(); } },
    ...QCM_TABS.map(t => ({ label: `QCM : ${t.label}`, emoji: t.emoji, run: () => openQcm(t.id) })),
  ];

  const store = {
    emoji: current.emoji, openLook: () => setModal('wallpaper'), replay: () => setBooting(true),
    state, setState, stats, focus, mode, applyMode, switchPhase, boss, finishBoss, go, openErrors, errSub, setErrSub,
    newError: () => setModal('error'), openDebrief: () => setModal('debrief'), openTrophy: t => { setTrophy(t); setModal('trophy'); },
    askReset: () => setModal('reset'), exportJSON, importJSON, reward, toast, level, xpPct, volumes, setVolume, muteAll, zen, toggleZen, logDistraction,
  };

  const timerButton = (
    <button className="btn btn-pill btn-on font-mono" onClick={() => { go('focus'); if (!focus.running) timer.start(); }} aria-label={focus.running ? 'Ouvrir le minuteur' : 'Lancer le minuteur'}>
      {focus.running ? <Flame className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}{focus.running || !focus.fresh ? formatTime(focus.sec) : mode.mode}
    </button>
  );
  const errorButton = <button className="btn btn-pill text-ro" onClick={askError} aria-label="Ajouter une erreur"><Plus className="w-3.5 h-3.5" /><span className="hidden md:inline">Erreur</span></button>;

  const timerOn = (focus.running || !focus.fresh) && !(mod === 'carnet' && tab === 'focus');
  const qcmTimer = <QcmTimer onClick={() => openQcm('home')} />;

  return (
    <Store.Provider value={store}>
      <div className={`overflow-x-clip min-h-screen ${zen ? 'zen' : ''} ${state.perfMode ? 'perf' : ''}`}>
        <Wallpaper wp={wp} url={mediaUrl} />
        <canvas id="confetti" className="fixed inset-0 w-full h-full pointer-events-none z-80" aria-hidden="true" />
        {booting && <Boot onOpen={openBoot} onComplete={endBoot} />}

        {/* En-tête : îlot centré, puis deux capsules au défilement */}
        <header className="fixed top-3 inset-x-0 z-40 px-3 sm:px-5 pointer-events-none" hidden={exam}>
          <div className={`hud flex justify-center ${scrolled ? 'opacity-0 -translate-y-6' : ''}`} inert={scrolled}>
            <div className="glass pointer-events-auto rounded-full pl-3 pr-2 py-1.5 flex items-center gap-1.5 max-w-full">
              <button onClick={() => setBooting(true)} className="flex items-center gap-2 pr-2" title="Rejouer l'intro 3D">
                <Logo className="w-7 h-7 logo-hover" />
                <span className="font-display font-extrabold text-sm hidden sm:inline">{BRAND}</span><span className="font-mono text-xs text-cy">{clock}</span>
              </button>
              <span className="mods" role="group" aria-label="Module">{MODULES.map(m => <button key={m.id} aria-pressed={mod === m.id} onClick={() => openModule(m.id)}><span aria-hidden="true">{m.emoji}</span>{m.label}</button>)}</span>
              {timerOn && timerButton}{!inQcm && qcmTimer}
              <button className="btn btn-pill max-md:hidden" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Passer en verre clair' : 'Passer en verre sombre'}>{theme === 'dark' ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}</button>
              <button className={`btn btn-pill max-md:hidden ${zen ? 'btn-on' : ''}`} onClick={toggleZen} aria-pressed={zen}><EyeOff className="w-3.5 h-3.5" /> Zen</button>
              <button className="btn btn-pill max-md:hidden" onClick={() => setModal('wallpaper')}><ImageIcon className="w-3.5 h-3.5" /> Fond</button>
              <button className={`btn btn-pill ${playing.length ? 'btn-on' : ''}`} onClick={cycleAudio} aria-label="Changer l'ambiance sonore">{playing.length ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}<span className="hidden lg:inline">{playing.length > 1 ? 'Mixage' : playing[0]?.label || 'Audio'}</span></button>
              {errorButton}
              <button className="btn btn-pill font-mono" onClick={openSearch} aria-label={inQcm ? 'Rechercher dans le QCM' : 'Palette de commandes'}><Command className="w-3.5 h-3.5" /> K</button>
              <span className="xp-goal hidden sm:inline font-mono text-xs px-2"><strong className="text-am">LVL {level}</strong> <span className="text-em">{xp} XP</span></span>
            </div>
          </div>
          <div className="absolute inset-x-3 sm:inset-x-5 top-0 flex items-center justify-between gap-2">
            <div className={`hud glass rounded-full px-3.5 py-2 min-h-11 flex items-center gap-2.5 text-xs ${scrolled ? 'pointer-events-auto' : 'opacity-0 -translate-x-10'}`} inert={!scrolled}>{inQcm
              ? <><span className="text-base leading-none">{QCM_TABS.find(t => t.id === qTab).emoji}</span><strong className="font-display">{q.label}</strong>{q.sub && <span className="font-mono text-cy whitespace-nowrap">{q.sub}</span>}</>
              : <><span className="text-base leading-none">{current.emoji}</span><strong className="font-display">{current.label}</strong><span className="font-mono text-cy">{stats.mastery}%</span><span className="font-mono text-em hidden md:inline">Série {stats.streak}j</span></>}</div>
            <div className={`hud glass rounded-full px-2 py-1.5 flex items-center gap-1.5 ${scrolled ? 'pointer-events-auto' : 'opacity-0 translate-x-10'}`} inert={!scrolled}>{(!inQcm || timerOn) && timerButton}{qcmTimer}{errorButton}<span className="xp-goal hidden lg:inline font-mono text-xs text-am px-1">LVL {level}</span><button className="btn btn-pill" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })} aria-label="Haut de page"><ArrowUp className="w-3.5 h-3.5" /></button></div>
          </div>
        </header>

        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-36" ref={main} hidden={inQcm}><div key={tab} className="tab-enter" style={{ '--dir': dir }}><View /></div></main>
        {/* Le QCM entier vit dans ce bloc (Shadow DOM) : ses styles et ses identifiants ne croisent jamais ceux du Carnet */}
        <section ref={qHost} aria-label="QCM" data-theme={theme} data-off={inQcm ? undefined : ''} data-perf={state.perfMode ? '' : undefined} data-zen={zen ? '' : undefined} />

        {!exam && (inQcm || tab !== 'boss') && (
          <Dock ready={!booting} modules={MODULES} mod={mod} openModule={openModule} tabs={inQcm ? QCM_TABS : TABS} pinned={state.dockPinned} tab={inQcm ? qTab : tab} go={inQcm ? openQcm : go} lift={lift}
            more={modal === 'more'} openMore={() => setModal(m => (m === 'more' ? null : 'more'))} badges={inQcm ? q.badges : { jmethod: stats.due, errors: stats.openErrors }} />
        )}

        {modal === 'more' && (
          <Modal title="Tous les onglets" onClose={close} wide>
            {[[MODULES[0], QCM_TABS, qTab, openQcm], [MODULES[1], TABS, tab, go]].map(([m, list, cur, open]) => (
              <section key={m.id} className="space-y-2" aria-label={m.label}>
                <h3 className="font-bold text-sm flex items-center gap-2"><span aria-hidden="true">{m.emoji}</span>{m.label}</h3>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">{list.map((t, i) => <button key={t.id} className={`btn row-in flex-col gap-2 py-3.5 px-1 ${mod === m.id && cur === t.id ? 'btn-on' : ''}`} style={{ animationDelay: `${i * 18}ms` }} onClick={() => open(t.id)}><span className="emoji text-2xl leading-none">{t.emoji}</span>{t.label}</button>)}</div>
              </section>
            ))}
            <div className="grid grid-cols-3 gap-2 border-t border-line pt-4">
              <button className="btn flex-col gap-2 py-3" onClick={toggleTheme}>{theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}{theme === 'dark' ? 'Clair' : 'Sombre'}</button>
              <button className={`btn flex-col gap-2 py-3 ${zen ? 'btn-on' : ''}`} onClick={() => { toggleZen(); close(); }}><EyeOff className="w-4 h-4" /> Zen</button>
              <button className="btn flex-col gap-2 py-3" onClick={() => setModal('wallpaper')}><ImageIcon className="w-4 h-4" /> Fond</button>
            </div>
          </Modal>
        )}
        {modal === 'cmd' && <Palette commands={commands} onClose={close} />}
        {modal === 'error' && <ErrorForm onClose={close} />}
        {modal === 'exam' && <ExamForm onClose={close} />}
        {modal === 'debrief' && <Debrief onClose={close} />}
        {modal === 'trophy' && trophy && (
          <Modal title={trophy.name} onClose={close}><div className="text-center space-y-3"><div className={`emoji emoji-in text-7xl ${trophy.unlocked ? '' : 'grayscale'}`}>{trophy.icon}</div><p className="text-sm text-mute">{trophy.desc}</p><Bar value={trophy.ratio * 100} color={trophy.unlocked ? '#10b981' : '#f59e0b'} label={trophy.name} /><p className="font-mono text-sm text-am">{trophy.tier} · {trophy.unlocked ? 'Débloqué' : 'En cours'} · {trophy.progress}</p></div></Modal>
        )}
        {modal === 'wallpaper' && (
          <Modal title="Apparence" onClose={close} wide>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{WALLPAPERS.map(p => <button key={p.id} className={`btn flex-col items-start gap-1.5 py-3 whitespace-normal text-left ${wp.mode === 'preset' && wp.preset === p.id ? 'btn-on' : ''}`} aria-pressed={wp.mode === 'preset' && wp.preset === p.id} onClick={() => setWp({ mode: 'preset', preset: p.id })}>{p.name}<span className="font-normal text-mute leading-snug">{p.desc}</span></button>)}</div>
            <div className="grid grid-cols-2 gap-2">{[['image', 'Mon image', ImageIcon], ['video', 'Ma vidéo', Video]].map(([k, l, I]) => <label key={k} className={`btn cursor-pointer focus-within:outline-2 focus-within:outline-cy ${wp.mode === k ? 'btn-on' : ''}`}><I className="w-3.5 h-3.5" /> {l}<input type="file" accept={`${k}/*`} className="sr-only" onChange={e => uploadWallpaper(e, k)} /></label>)}</div>
            <div className="space-y-3 text-sm">
              {[['blur', 'Flou (image ou vidéo)', 0, 40, 1, v => `${v}px`], ['darkness', theme === 'dark' ? 'Assombrissement' : 'Voile clair', 0, 0.85, 0.05, v => `${Math.round(v * 100)}%`], ['glassOpacity', 'Opacité du verre', 0.2, 0.85, 0.05, v => `${Math.round(v * 100)}%`]].map(([k, l, min, max, step, f]) => <label key={k} className="block"><span className="flex justify-between"><span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-cy" />{l}</span><span className="font-mono text-xs">{f(wp[k])}</span></span><input type="range" min={min} max={max} step={step} value={wp[k]} onChange={e => setWp({ [k]: +e.target.value })} className="w-full h-6 accent-cyan-500" /></label>)}
              <label className="row p-3 flex items-center gap-3 cursor-pointer"><input type="checkbox" className="w-4 h-4 accent-cyan-500" checked={state.perfMode} onChange={e => setState(s => ({ ...s, perfMode: e.target.checked }))} /><span><strong className="flex items-center gap-1.5"><Gauge className="w-3.5 h-3.5" /> Mode performance</strong><span className="text-xs text-mute">Coupe le flou et les animations sur un PC lent</span></span></label>
            </div>
          </Modal>
        )}
        {modal === 'reset' && (
          <Modal title="Tout réinitialiser ?" onClose={close}><p className="text-sm text-mute">Tes données actuelles seront remplacées par les données d'exemple. Cette action est définitive. Elle concerne seulement le Carnet : tes résultats de QCM ne changent pas.</p><div className="flex flex-wrap justify-end gap-2"><button className="btn" onClick={exportJSON}>Exporter d'abord</button><button className="btn" onClick={close}>Annuler</button><button className="btn btn-red" onClick={() => { setState(createDefaultState()); go('hq'); toast('Données réinitialisées'); }}>Réinitialiser</button></div></Modal>
        )}
        {modal === 'import' && pending && (
          <Modal title="Remplacer tes données ?" onClose={close}><p className="text-sm text-mute">La sauvegarde contient {pending.xp} XP, {pending.errors.length} erreurs, {pending.jSessions.length} chapitres et {pending.flashcards.length} cartes. Elle remplacera les données actuelles du Carnet.</p><div className="flex flex-wrap justify-end gap-2"><button className="btn" onClick={exportJSON}>Exporter d'abord</button><button className="btn" onClick={close}>Annuler</button><button className="btn btn-main" onClick={() => { setState(pending); go('hq'); toast('Sauvegarde importée'); }}>Importer</button></div></Modal>
        )}
        <div role="status" aria-live="polite" className="fixed top-18 inset-x-4 sm:left-auto z-70 flex justify-end pointer-events-none">{toastMsg && <div key={toastMsg} className="toast-in rounded-xl border border-line bg-panel px-4 py-3 text-sm font-semibold shadow-2xl">{toastMsg}</div>}</div>
      </div>
    </Store.Provider>
  );
}

// ---------- Pomodoro du QCM, rappelé dans l'en-tête quand il tourne ----------
function QcmTimer({ onClick }) {
  const p = useSyncExternalStore(qcmPomo.sub, qcmPomo.get);
  if (!p) return null;
  return <button className="btn btn-pill btn-on font-mono" onClick={onClick} aria-label={`Pomodoro du QCM, ${p.rest ? 'pause' : 'travail'}`} title="Pomodoro du QCM">{p.rest ? <Coffee className="w-3.5 h-3.5" /> : <Timer className="w-3.5 h-3.5" />}{p.t}</button>;
}

// ---------- Fenêtres ----------
function Palette({ commands, onClose }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const list = commands.filter(c => plain(c.label).includes(plain(q)));
  const run = c => { onClose(); c.run(); };
  const onKey = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.length) setSel(i => (i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length); }
    if (e.key === 'Enter' && list[sel]) { e.preventDefault(); run(list[sel]); }
  };
  return (
    <Modal title="Commandes" onClose={onClose} top>
      <input autoFocus className="field" value={q} onChange={e => { setQ(e.target.value); setSel(0); }} onKeyDown={onKey} placeholder="Onglet ou action" aria-label="Rechercher une commande" />
      <div className="max-h-72 overflow-y-auto space-y-1">
        {list.map((c, i) => <button key={c.label} ref={el => { if (i === sel) el?.scrollIntoView({ block: 'nearest' }); }} onClick={() => run(c)} onMouseMove={() => setSel(i)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left ${i === sel ? 'bg-fill2' : ''}`}>{c.emoji ? <span className="w-4 text-center">{c.emoji}</span> : <c.icon className="w-4 h-4 text-cy shrink-0" />}{c.label}</button>)}
        {!list.length && <p className="text-sm text-mute p-3">Aucune commande trouvée.</p>}
      </div>
    </Modal>
  );
}

function ErrorForm({ onClose }) {
  const { setState, toast, errSub } = React.useContext(Store);
  const [f, setF] = useState({ ...EMPTY_ERROR, sub: SUBJECT_MAP[errSub] ? errSub : 'micro' });
  const set = k => e => { const v = e.target.value; setF(x => ({ ...x, [k]: v })); };
  const pick = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try { const image = await shrinkImage(file); setF(x => ({ ...x, image })); } catch { toast('Image illisible'); }
  };
  const submit = e => {
    e.preventDefault();
    if (!f.chapter.trim() || !f.rule.trim()) return;
    setState(s => ({ ...s, xp: s.xp + 15, errors: [{ ...f, id: uid('e'), severity: +f.severity, chapter: f.chapter.trim(), cause: f.cause.trim(), rule: f.rule.trim(), stage: 0, createdAt: todayISO() }, ...s.errors] }));
    toast('Erreur ajoutée au Carnet Rouge (+15 XP)');
    onClose();
  };
  return (
    <Modal title="Nouvelle erreur" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-2 gap-2"><SubjectSelect value={f.sub} onChange={set('sub')} /><select className="field" aria-label="Type d'erreur" value={f.type} onChange={set('type')}>{ERROR_TYPES.map(t => <option key={t}>{t}</option>)}</select></div>
        <input className="field" required autoFocus placeholder="Chapitre" aria-label="Chapitre" value={f.chapter} onChange={set('chapter')} />
        <input className="field" placeholder="Cause de l'erreur" aria-label="Cause" value={f.cause} onChange={set('cause')} />
        <textarea className="field resize-none" required rows={3} placeholder="Règle à retenir" aria-label="Règle" value={f.rule} onChange={set('rule')} />
        <label className="block text-sm"><span className="flex justify-between"><span>Gravité</span><span className="font-mono">{f.severity}/5</span></span><input type="range" min="1" max="5" value={f.severity} onChange={set('severity')} className="w-full h-6 accent-rose-500" /></label>
        {f.image ? <div className="relative"><img src={f.image} alt="Aperçu" className="rounded-xl max-h-40 border border-line" /><button type="button" className="btn btn-icon absolute top-2 left-2 bg-panel" aria-label="Retirer l'image" onClick={() => setF(x => ({ ...x, image: null }))}><X className="w-4 h-4" /></button></div>
          : <label className="btn w-full cursor-pointer focus-within:outline-2 focus-within:outline-cy"><ImageIcon className="w-3.5 h-3.5" /> Joindre une photo de la copie<input type="file" accept="image/*" className="sr-only" onChange={pick} /></label>}
        <button className="btn btn-red w-full">Enregistrer (+15 XP)</button>
      </form>
    </Modal>
  );
}

function ExamForm({ onClose }) {
  const { boss, setState, openErrors, toast } = React.useContext(Store);
  const [lost, setLost] = useState('');
  const [rule, setRule] = useState('');
  const submit = e => {
    e.preventDefault();
    if (!rule.trim()) return;
    setState(s => ({ ...s, errors: [{ id: uid('e'), sub: boss.sub, type: 'Méthode', severity: 4, chapter: 'Boss Fight', cause: lost.trim() || 'Examen blanc', rule: rule.trim(), stage: 0, createdAt: todayISO(), image: null }, ...s.errors] }));
    openErrors(boss.sub);
    toast('Fiche créée dans le Carnet Rouge');
  };
  return (
    <Modal title="Après l'examen" onClose={onClose}>
      <form onSubmit={submit} className="space-y-3"><p className="text-sm text-mute">Où as-tu perdu des points en {SUBJECT_MAP[boss.sub].name} ?</p><input className="field" autoFocus placeholder="Points perdus" aria-label="Points perdus" value={lost} onChange={e => setLost(e.target.value)} /><textarea className="field resize-none" rows={3} required placeholder="Règle à retenir pour la prochaine fois" aria-label="Règle" value={rule} onChange={e => setRule(e.target.value)} /><div className="flex gap-2"><button type="button" className="btn" onClick={onClose}>Passer</button><button className="btn btn-red flex-1">Créer la fiche</button></div></form>
    </Modal>
  );
}

function Debrief({ onClose }) {
  const { state, setState, stats, toast } = React.useContext(Store);
  const [step, setStep] = useState(1);
  const late = stats.late.length;
  const next = () => {
    if (step === 3) return onClose();
    if (step === 2 && late) { setState(s => ({ ...s, jSessions: spreadLate(s.jSessions, s.dailyMaxHeavy) })); toast('Retards étalés sur 5 jours'); }
    setStep(step + 1);
  };
  const text = step === 1 ? `Aujourd'hui : ${state.daily.pomo} session(s) de focus, ${state.daily.checks.length} micro-check(s) et ${state.daily.water} verre(s) d'eau. Tu es à ${state.xp} XP.`
    : step === 2 ? (late ? `${late} chapitre(s) en retard. Ils seront étalés sur les 5 prochains jours.` : 'Aucun retard dans tes rappels. Rien à déplacer.')
      : 'Ton planning est à jour. Repose-toi, on reprend demain.';
  return <Modal title={`Débriefing du soir · ${step}/3`} onClose={onClose}><p className="text-sm text-mute">{text}</p><button className="btn btn-main w-full" onClick={next}>{step === 3 ? 'Terminer' : step === 2 && late ? 'Étaler et continuer' : 'Suivant'}</button></Modal>;
}

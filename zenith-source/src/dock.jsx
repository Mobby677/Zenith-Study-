// ============================================================
// BARRE DU BAS COULISSANTE
// Rangée par défaut, elle remonte quand on défile vers le bas, quand la
// souris s'approche du bord, au clavier, ou en touchant la languette.
// À gauche : le choix du module (QCM ou Carnet). Ensuite : les onglets du module affiché.
// ============================================================
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronUp } from 'lucide-react';
import { reducedMotion } from './ui.jsx';

export function Dock({ modules, mod, openModule, tabs, tab, go, more, openMore, badges, pinned, ready, lift }) {
  const nav = useRef(null), strip = useRef(null);
  const timer = useRef(0), inside = useRef(false), changed = useRef(0), drag = useRef(null);
  const [up, setUp] = useState(true);
  const [pill, setPill] = useState(null);
  const current = tabs.find(t => t.id === tab);

  const show = useCallback((ms = 2600) => {
    setUp(true);
    clearTimeout(timer.current);
    if (pinned || !ready) return;
    const hide = () => {
      if (inside.current || nav.current?.querySelector(':focus-visible')) timer.current = setTimeout(hide, 900);
      else setUp(false);
    };
    timer.current = setTimeout(hide, ms);
  }, [pinned, ready]);

  useEffect(() => { if (ready) show(4500); return () => clearTimeout(timer.current); }, [show, ready]);
  // Place réservée en bas de l'écran, en rem. Elle ne change pas quand la barre se range : un bouton visé ne glisse jamais sous la souris ou le doigt
  useLayoutEffect(() => { lift(5.6); return () => lift(0); }, [lift]);
  useEffect(() => {
    let y = window.scrollY;
    const onScroll = () => {
      const d = window.scrollY - y;
      y = window.scrollY;
      if (performance.now() - changed.current < 500) return;
      if (d > 3) show();
      else if (d < -3 && !pinned && !inside.current) { clearTimeout(timer.current); setUp(false); }
    };
    const onMove = e => { if (e.pointerType === 'mouse' && e.clientY > window.innerHeight - 64) show(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove); };
  }, [show, pinned]);

  // La molette fait glisser les onglets sur le côté
  useEffect(() => {
    const el = strip.current;
    const onWheel = e => { if (el.scrollWidth > el.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); el.scrollLeft += e.deltaY; } };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  useLayoutEffect(() => {
    changed.current = performance.now();
    const place = smooth => {
      const el = strip.current.querySelector('[data-active="true"]');
      if (!el) return;
      setPill({ x: el.offsetLeft, w: el.offsetWidth });
      strip.current.scrollTo({ left: el.offsetLeft - (strip.current.clientWidth - el.offsetWidth) / 2, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' });
    };
    place(true);
    show(4500);
    const onResize = () => place(false);
    window.addEventListener('resize', onResize);
    document.fonts.addEventListener('loadingdone', onResize); // la largeur des onglets dépend de la police
    return () => { window.removeEventListener('resize', onResize); document.fonts.removeEventListener('loadingdone', onResize); };
  }, [tab, mod]); // eslint-disable-line react-hooks/exhaustive-deps

  // Les icônes proches de la souris grossissent
  const magnify = x => {
    const box = strip.current;
    const left = box.getBoundingClientRect().left - box.scrollLeft;
    box.querySelectorAll('[data-tab]').forEach(b => {
      const k = x === null || reducedMotion() ? 0 : Math.max(0, 1 - Math.abs(left + b.offsetLeft + b.offsetWidth / 2 - x) / 120);
      b.firstChild.style.transform = k ? `translateY(${(-14 * k).toFixed(1)}px) scale(${(1 + 0.6 * k).toFixed(3)})` : '';
    });
  };
  const onMove = e => {
    if (e.pointerType !== 'mouse') return;
    const d = drag.current;
    if (d && Math.abs(e.clientX - d.x) > 5) d.moved = true;
    if (d?.moved) strip.current.scrollLeft = d.left - (e.clientX - d.x);
    magnify(e.clientX);
  };

  return (
    <>
      <button className={`dock-tongue glass ${up ? 'is-off' : ''}`} inert={up} onClick={() => show(3500)} onPointerEnter={() => show()} aria-label="Afficher la barre des onglets">
        <span className="text-base leading-none">{current.emoji}</span>{current.label}<ChevronUp className="w-3.5 h-3.5 nudge" />
      </button>
      <nav ref={nav} aria-label="Navigation principale" data-up={up} className="dock" onFocus={() => show()} onTouchStart={() => show(3500)}
        onPointerEnter={e => { if (e.pointerType === 'mouse') { inside.current = true; show(); } }}
        onPointerLeave={() => { inside.current = false; drag.current = null; magnify(null); show(1400); }}>
        <div className="glass dock-bg" />
        <div className="dock-mods" role="group" aria-label="Module">
          {modules.map(m => <button key={m.id} aria-pressed={mod === m.id} onClick={() => openModule(m.id)} className="dock-item"><span className="dock-emoji" aria-hidden="true">{m.emoji}</span>{m.label}</button>)}
        </div>
        <div ref={strip} className="dock-strip" onPointerMove={onMove} onPointerDown={e => { if (e.pointerType === 'mouse') drag.current = { x: e.clientX, left: strip.current.scrollLeft, moved: false }; }}
          onPointerUp={() => { const d = drag.current; setTimeout(() => { if (drag.current === d) drag.current = null; }, 0); }}
          onClickCapture={e => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}>
          {pill && <div className="dock-pill" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }}><i /></div>}
          {tabs.map(t => (
            <button key={t.id} data-tab={t.id} data-active={tab === t.id} draggable={false} aria-current={tab === t.id ? 'page' : undefined} onClick={() => go(t.id)} className="dock-item">
              <span className="dock-emoji" aria-hidden="true">{t.emoji}</span>{t.label}
              {badges[t.id] > 0 && <span key={badges[t.id]} className="dock-badge bump" aria-label={`${badges[t.id]} en attente`}>{badges[t.id]}</span>}
            </button>
          ))}
        </div>
        <button data-tab="more" aria-expanded={more} onClick={openMore} className="dock-item dock-all"><span className="dock-emoji" aria-hidden="true">🧭</span>Tout</button>
      </nav>
    </>
  );
}

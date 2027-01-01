// ============================================================
// MARQUE ZÉNITH : LOGO, PIÈCE 3D, INTRO ET PLUIE D'XP
// ============================================================
import React, { useEffect, useId, useRef, useState } from 'react';
import { reducedMotion } from './ui.jsx';

export const BRAND = 'Zénith';
const Z = 'M27 35H61L31 73H70';
const STAR = 'M76 9C77.6 20.5 80.5 23.4 92 25C80.5 26.6 77.6 29.5 76 41C74.4 29.5 71.5 26.6 60 25C71.5 23.4 74.4 20.5 76 9Z';
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
const useSvgId = () => 'z' + useId().replace(/[^a-zA-Z0-9]/g, '');

export function Logo({ className = 'w-7 h-7' }) {
  const id = useSvgId();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2="1"><stop stopColor="#22d3ee" /><stop offset=".48" stopColor="#4f46e5" /><stop offset="1" stopColor="#a21caf" /></linearGradient>
        <linearGradient id={id + 's'} x2="0" y2="1"><stop stopColor="#fff3c4" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
      </defs>
      <rect width="100" height="100" rx="26" fill={`url(#${id})`} />
      <path d={Z} fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d={STAR} fill={`url(#${id}s)`} />
    </svg>
  );
}

// ---------- Pièce : deux faces gravées et une tranche striée ----------
function CoinFace({ back }) {
  const id = useSvgId();
  const mark = (dx, dy, color) => (
    <g transform={`translate(${dx} ${dy})`} stroke={color} fill={color}>
      {back
        ? <g strokeWidth="0"><path d={STAR} transform="translate(-105.2 1.8) scale(2.04 1.93)" /></g>
        : <><path d={Z} fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" transform="translate(16 17) scale(.68)" /><path d={STAR} strokeWidth="0" transform="translate(16 17) scale(.68)" /></>}
    </g>
  );
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full block" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2="1"><stop stopColor="#fff2b8" /><stop offset=".28" stopColor="#f5b82e" /><stop offset=".52" stopColor="#ffe78f" /><stop offset=".76" stopColor="#c9820e" /><stop offset="1" stopColor="#f8cf5b" /></linearGradient>
        <radialGradient id={id + 'r'} cx=".35" cy=".28" r=".9"><stop stopColor="#ffe48a" /><stop offset=".55" stopColor="#eaa61c" /><stop offset="1" stopColor="#a9660a" /></radialGradient>
        <path id={id + 'p'} d="M50 50m-36.6 0a36.6 36.6 0 1 1 73.2 0a36.6 36.6 0 1 1 -73.2 0" />
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#${id})`} />
      <circle cx="50" cy="50" r="45.6" fill="none" stroke="#8a5207" strokeOpacity=".55" strokeWidth="1" />
      <circle cx="50" cy="50" r="44.6" fill={`url(#${id}r)`} />
      <text fontSize="6" fontWeight="800" letterSpacing="1.35" fill="#7a4705" fontFamily="var(--font-display)"><textPath href={`#${id}p`}>{back ? 'TRAVAILLE · RÉVISE · RÉUSSIS · TRAVAILLE · RÉVISE' : 'ZÉNITH · TON POINT LE PLUS HAUT · ZÉNITH · MMXXVI'}</textPath></text>
      <circle cx="50" cy="50" r="33" fill={`url(#${id})`} fillOpacity=".5" stroke="#8a5207" strokeOpacity=".5" strokeWidth=".8" strokeDasharray="1.2 1.4" />
      {mark(0.9, 1.1, '#8a5207')}{mark(-0.6, -0.7, '#fffbe0')}{mark(0, 0, '#ffd75e')}
    </svg>
  );
}
const EDGE = 44;
export function Coin({ size, ref }) {
  const thick = Math.round(size * 0.1);
  const w = (Math.PI * size) / EDGE + 1;
  return (
    <div ref={ref} className="coin" style={{ width: size, height: size }}>
      {Array.from({ length: EDGE }, (_, i) => {
        const light = 34 + 24 * Math.abs(Math.cos((i / EDGE) * Math.PI * 2 + 0.7)) + (i % 2 ? 7 : -5);
        return <i key={i} className="absolute left-1/2 top-1/2" style={{ width: w, height: thick, margin: `${-thick / 2}px 0 0 ${-w / 2}px`, background: `hsl(41 82% ${light}%)`, transform: `rotateZ(${(i * 360) / EDGE}deg) translateY(${0.8 - size / 2}px) rotateX(90deg)` }} />;
      })}
      <div className="coin-face" style={{ transform: `translateZ(${thick / 2}px)` }}><CoinFace /><span className="coin-shine" /></div>
      <div className="coin-face" style={{ transform: `rotateY(180deg) translateZ(${thick / 2}px)` }}><CoinFace back /><span className="coin-shine" /></div>
    </div>
  );
}

// Pièce à faire tourner : au clic, au doigt, et toute seule quand on gagne de l'XP
export function SpinCoin({ size = 84, trigger }) {
  const ref = useRef(null);
  const angle = useRef(0);
  const drag = useRef(null);
  const seen = useRef(trigger);
  const spin = turns => {
    const from = angle.current;
    const to = Math.round(from / 360 + turns) * 360;
    angle.current = to;
    ref.current.style.transform = `rotateY(${to}deg)`;
    if (reducedMotion()) return;
    ref.current.getAnimations().forEach(a => a.cancel());
    ref.current.animate([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], { duration: 1500, easing: EASE });
  };
  useEffect(() => { const t = setTimeout(() => ref.current && spin(1), 350); return () => clearTimeout(t); }, []);
  useEffect(() => { if (trigger > seen.current) spin(3); seen.current = trigger; }, [trigger]);
  return (
    <button className="coin-scene touch-pan-y" style={{ width: size, height: size }} aria-label="Faire tourner la pièce" onClick={e => { if (!e.detail) spin(2); }}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); ref.current.getAnimations().forEach(a => a.cancel()); drag.current = { x: e.clientX, from: angle.current, v: 0, moved: false }; }}
      onPointerMove={e => {
        const d = drag.current;
        if (!d) return;
        const a = d.from + (e.clientX - d.x) * 1.6;
        d.v = a - angle.current;
        d.moved = d.moved || Math.abs(e.clientX - d.x) > 4;
        angle.current = a;
        ref.current.style.transform = `rotateY(${a}deg)`;
      }}
      onPointerUp={() => { const d = drag.current; drag.current = null; if (d) spin(d.moved ? Math.sign(d.v || 1) * Math.min(4, 1 + Math.abs(d.v) / 14) : 2); }}
      onPointerCancel={() => { drag.current = null; spin(0); }}>
      <Coin size={size} ref={ref} />
    </button>
  );
}

// ---------- Gain d'XP : le montant s'envole, des pièces rejoignent le niveau ----------
const last = { x: innerWidth / 2, y: innerHeight / 2 };
window.addEventListener('pointerdown', e => { last.x = e.clientX; last.y = e.clientY; }, { passive: true });
export function burstXP(amount) {
  if (reducedMotion()) return;
  const goal = [...document.querySelectorAll('.xp-goal')].find(e => e.offsetWidth && !e.closest('[inert]'))?.getBoundingClientRect();
  const add = (cls, text) => {
    const el = document.createElement('span');
    el.className = cls;
    el.textContent = text;
    el.style.left = `${Math.min(innerWidth - 60, Math.max(60, last.x))}px`;
    el.style.top = `${Math.max(90, last.y)}px`;
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
    return el;
  };
  const label = add('xp-float', `+${amount} XP`);
  label.animate([{ opacity: 0, transform: 'translate(-50%, -30%) scale(.7)' }, { opacity: 1, transform: 'translate(-50%, -150%) scale(1.15)', offset: 0.25 }, { opacity: 1, transform: 'translate(-50%, -190%) scale(1)', offset: 0.7 }, { opacity: 0, transform: 'translate(-50%, -260%) scale(.95)' }], { duration: 1150, easing: EASE }).onfinish = () => label.remove();
  if (!goal) return;
  for (let i = 0; i < 6; i++) {
    const c = add('xp-coin', '');
    const r = c.getBoundingClientRect();
    const tx = goal.left + goal.width / 2 - r.left, ty = goal.top + goal.height / 2 - r.top;
    const a = (i / 6) * Math.PI * 2;
    c.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: `translate(${Math.cos(a) * 46}px, ${Math.sin(a) * 46}px) scale(1)`, offset: 0.35 }, { opacity: 1, transform: `translate(${tx}px, ${ty}px) scale(.5)` }], { duration: 850, delay: i * 45, easing: 'cubic-bezier(0.77, 0, 0.175, 1)', fill: 'both' }).onfinish = () => c.remove();
  }
}

// ---------- Intro : logo, chargement, lancer de pièce, puis on tombe dans le site ----------
export function Boot({ onOpen, onComplete }) {
  const [pct, setPct] = useState(0);
  const bg = useRef(null), icon = useRef(null), coin = useRef(null), shadow = useRef(null), shock = useRef(null), text = useRef(null), hint = useRef(null), stage = useRef(null), ring = useRef(null);
  const size = Math.round(Math.min(innerWidth * 0.46, innerHeight * 0.32, 230));
  useEffect(() => {
    if (reducedMotion()) { onOpen(); onComplete(); return; }
    let dead = false;
    const running = [];
    const play = (ref, frames, opts) => {
      if (dead) return new Promise(() => {});
      const a = ref.current.animate(frames, { fill: 'both', ...opts });
      running.push(a);
      return a.finished.catch(() => new Promise(() => {}));
    };
    const t0 = performance.now();
    let raf = 0;
    const load = new Promise(done => {
      const tick = () => {
        const p = Math.min(1, (performance.now() - t0) / 1700);
        setPct(Math.round((1 - (1 - p) ** 2) * 100));
        if (p < 1) raf = requestAnimationFrame(tick); else done();
      };
      raf = requestAnimationFrame(tick);
    });
    (async () => {
      await load;
      // Le logo pivote et devient la pièce
      await play(icon, [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(90deg)' }], { duration: 200, easing: 'linear' });
      if (dead) return;
      icon.current.style.visibility = 'hidden';
      coin.current.style.visibility = 'visible';
      await play(coin, [{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], { duration: 260, easing: EASE });
      // Lancer : montée freinée, chute accélérée, rebond
      play(ring, [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.35)' }], { duration: 420, easing: EASE });
      play(shadow, [{ opacity: 0.6, transform: 'scale(1)' }, { opacity: 0.15, transform: 'scale(.45)', offset: 0.45 }, { opacity: 0.6, transform: 'scale(1)' }], { duration: 1100 });
      const h = Math.min(innerHeight * 0.27, 230);
      await play(coin, [
        { transform: 'translateY(0) rotateX(0deg) rotateZ(0deg)', easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
        { transform: `translateY(${-h}px) rotateX(810deg) rotateZ(12deg)`, offset: 0.46, easing: 'cubic-bezier(0.6, 0, 0.85, 0.4)' },
        { transform: 'translateY(0) rotateX(1440deg) rotateZ(0deg)' },
      ], { duration: 1100 });
      play(shock, [{ opacity: 0.9, transform: 'scale(.6)' }, { opacity: 0, transform: 'scale(2.6)' }], { duration: 620, easing: EASE });
      await play(coin, [
        { transform: 'translateY(0) rotateY(0deg)', easing: 'cubic-bezier(0.2, 0.7, 0.4, 1)' },
        { transform: 'translateY(-26px) rotateY(-14deg)', offset: 0.45, easing: 'cubic-bezier(0.6, 0, 0.85, 0.4)' },
        { transform: 'translateY(0) rotateY(0deg)' },
      ], { duration: 340 });
      if (dead) return;
      // La pièce fonce vers l'écran et ouvre le site derrière elle
      onOpen();
      play(text, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(40px)' }], { duration: 260, easing: EASE });
      play(hint, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
      play(shadow, [{ opacity: 0.6 }, { opacity: 0 }], { duration: 150 });
      // L'opacité va sur la scène : posée sur la pièce, elle aplatirait la 3D
      play(stage, [{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 850 });
      play(coin, [{ transform: 'translateZ(0) rotateY(0deg)' }, { transform: 'translateZ(820px) rotateY(360deg)' }], { duration: 850, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
      await play(bg, [{ '--hole': '-6px' }, { '--hole': '125vmax' }], { duration: 850, delay: 160, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
      onComplete();
    })();
    return () => { dead = true; cancelAnimationFrame(raf); running.forEach(a => a.cancel()); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const c = 2 * Math.PI * 47;
  return (
    <button onClick={() => { onOpen(); onComplete(); }} aria-label="Passer l'intro" className="fixed inset-0 z-100 w-full overflow-hidden text-white">
      <div ref={bg} className="boot-bg">{Array.from({ length: 34 }, (_, i) => <i key={i} className="boot-star" style={{ left: `${(i * 37.7) % 100}%`, top: `${(i * 61.3) % 100}%`, animationDelay: `${(i % 9) * -0.35}s` }} />)}</div>
      <div ref={stage} className="absolute left-1/2 top-[42%]" style={{ width: size, height: size, margin: `${-size / 2}px 0 0 ${-size / 2}px`, perspective: 900 }}>
        <div ref={shadow} className="boot-shadow" />
        <div ref={shock} className="boot-shock" />
        <svg ref={ring} viewBox="0 0 100 100" className="absolute -inset-[17%] w-[134%] h-[134%] max-w-none -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="47" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.6" />
          <circle cx="50" cy="50" r="47" fill="none" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
        </svg>
        <div ref={icon} className="absolute inset-[11%]"><div className="boot-logo"><Logo className="w-full h-full" /></div></div>
        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}><div style={{ transformStyle: 'preserve-3d' }}><Coin size={size} ref={el => { coin.current = el; if (el && !el.dataset.ready) { el.dataset.ready = '1'; el.style.visibility = 'hidden'; } }} /></div></div>
      </div>
      <div ref={text} className="absolute inset-x-0 top-[70%] flex flex-col items-center gap-2">
        <span className="font-display text-4xl sm:text-5xl font-extrabold" aria-hidden="true">{[...BRAND].map((l, i) => <span key={i} className="boot-letter" style={{ animationDelay: `${0.25 + i * 0.07}s` }}>{l}</span>)}</span>
        <span className="text-sm text-slate-300">Vise ton point le plus haut</span>
        <span className="font-mono text-sm text-amber-300 mt-3">{pct}%</span>
      </div>
      <span ref={hint} className="absolute inset-x-0 bottom-6 text-xs text-slate-400">Clique pour passer</span>
    </button>
  );
}

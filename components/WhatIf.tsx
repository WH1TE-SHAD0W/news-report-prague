'use client';
import { gsap } from 'gsap';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { HERO, WHATIF } from '@/lib/content';
import { setWhatif, whatif, type Mode } from '@/lib/whatif';
import { Standing } from './Standing';
import { Still } from './Picture';

const RUN = 4.8; // seconds for one run, however it was started

/** Whether the page moves: the class `live` on <html>, set in app/layout.tsx and taken away when there is no WebGL. */
const isLive = () => document.documentElement.classList.contains('live');
const onLive = (changed: () => void) => { const o = new MutationObserver(changed); o.observe(document.documentElement, { attributeFilter: ['class'] }); return () => o.disconnect(); };

/**
 * The visitor chooses what is in place, and the time runs once from the start, also when it was chosen already. The button runs it again or stops it;
 * the slider moves time by hand.
 */
export function WhatIf() {
  const [mode, setMode] = useState<Mode>('was');
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const [touched, setTouched] = useState(false);
  const moves = useSyncExternalStore(onLive, isLive, () => true);
  const run = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => () => { run.current?.kill(); }, []);

  const show = (v: number) => { setWhatif({ t: v }); setT(v); };
  const stop = () => { run.current?.kill(); run.current = null; setWhatif({ placed: 1 }); setRunning(false); };
  const move = (from: number, seconds: number, place = false) => {
    stop();
    const s = { v: whatif.t, placed: 0 }, tick = () => show(s.v);
    const line = gsap.timeline({ onComplete: stop });
    if (from !== whatif.t) line.to(s, { v: from, duration: 0.5, ease: 'power2.inOut', onUpdate: tick });
    if (place) line.to(s, { placed: 1, duration: 0.6, ease: 'power2.in', onUpdate: () => setWhatif({ placed: s.placed }) }).to({}, { duration: 0.35 });
    line.to(s, { v: 1, duration: seconds * (1 - from), ease: 'none', onUpdate: tick });
    run.current = line;
    setRunning(true);
  };
  const choose = (m: Mode) => {
    setMode(m); setTouched(true);
    setWhatif({ mode: m });
    if (!moves) return show(1);
    move(0, RUN, m !== 'was');
    if (m !== 'was') setWhatif({ placed: 0 }); // after move(), which ends the run before it
  };

  const option = WHATIF.options.find((o) => o.id === mode)!;
  const known = t >= option.shows, step = [...option.steps].reverse().find(([from]) => t >= from)![1];
  return (
    <div className="whatif">
      <div className="whatif__still" aria-hidden="true">{!moves && <Still name={`whatif-${mode}-${known ? 1 : 0}`} alt="" />}</div>
      <div className="whatif__panel">
        {moves && <span className="scale">{HERO.note}</span>}
        <fieldset>
          <legend className="sr">{WHATIF.legend}</legend>
          {WHATIF.options.map((o) => (
            <label key={o.id}>
              <input type="radio" name="whatif" value={o.id} checked={mode === o.id} onChange={() => choose(o.id)} onClick={() => { if (mode === o.id) choose(o.id); }} />
              <span>{o.name}</span>
            </label>
          ))}
        </fieldset>
        <div className="time">
          {moves && (
            <button type="button" className="time__play" aria-label={running ? WHATIF.pause : WHATIF.play} onClick={() => { setTouched(true); if (running) stop(); else move(whatif.t >= 1 ? 0 : whatif.t, RUN); }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{running ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M6 3.5 20 12 6 20.5z" />}</svg>
            </button>
          )}
          <label>
            <span className="time__ends"><span>{WHATIF.from}</span><span>{WHATIF.to}</span></span>
            <input type="range" min={0} max={1} step={moves ? 0.005 : 1} value={t} aria-label={WHATIF.time} aria-valuetext={t >= 1 ? WHATIF.to : t <= 0 ? WHATIF.from : '7:19'} onChange={(e) => { setTouched(true); stop(); show(Number(e.target.value)); }} />
          </label>
        </div>
        <div className="whatif__answer" aria-live={running ? 'off' : 'polite'}>
          {known ? <><Standing kind={option.standing} src={option.src} /><p>{option.text}</p></> : touched ? <p>{step}</p> : <><Standing kind="confirmed" src={WHATIF.etcs.src} /><p>{WHATIF.etcs.text}</p><p className="whatif__hint">{WHATIF.intro}</p></>}
        </div>
      </div>
    </div>
  );
}

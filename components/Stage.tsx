'use client';
import { useEffect, useRef } from 'react';
import { CRASH, WHATIF } from '@/lib/content';
import { whatif } from '@/lib/whatif';
import { REVEAL, SPAN, type Act } from './beats';
import type { Engine, Place } from './scene/engine';
import { photoFrame, stateAt } from './scene/shots.js';

const LABELS = { ...CRASH.labels, ...WHATIF.labels };
const AT: Record<string, string> = { a: 'a', b: 'b', points: 'points', sight: 'sight', stopA: 'a', stopB: 'b', kit: 'kit', kitTrain: 'kitTrain', person: 'person', house: 'house', stay: 'stay', leave: 'leave', contact: 'contact' };

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Runs `start` once the first screen has been shown and the browser has nothing to do, or as soon as the visitor does something. */
function whenQuiet(start: () => void) {
  const signs = ['scroll', 'pointerdown', 'keydown'] as const;
  let done = false;
  const go = () => { if (done) return; done = true; stop(); start(); };
  const idle = () => { if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 700); };
  const stop = () => { signs.forEach((s) => removeEventListener(s, go)); removeEventListener('load', idle); };
  signs.forEach((s) => addEventListener(s, go, { passive: true }));
  if (scrollY > 0 || location.hash) go(); else if (document.readyState === 'complete') idle(); else addEventListener('load', idle);
  return () => { done = true; stop(); };
}

/** The drawing: follows the scroll and rests when nothing changes. Every part of the page has its own canvas, over its own still picture;
 *  each finished picture is put on the canvas of the part it was drawn for. The labels move to the part in view. */
export function Stage() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement, stage = box.current;
    if (!root.classList.contains('live') || !stage) return;
    const home = stage.parentElement!;
    let dead = false, undo = () => {};

    const start = async () => {
      const { gsap } = await import('gsap');
      if (dead) return;
      const $ = <T extends Element = HTMLElement>(q: string, from: ParentNode = document) => Array.from(from.querySelectorAll<T>(q));
      const acts = $('[data-act]').map((el) => ({ el, name: el.dataset.act as Act, pin: el.querySelector<HTMLElement>('.pin')!, canvas: el.querySelector<HTMLCanvasElement>('.drawing')!, beats: $('[data-at]', el).map((b) => ({ b, at: Number(b.dataset.at), from: Number(b.dataset.from), to: Number(b.dataset.to) })) }));
      const labels = new Map($('.label').map((el) => [el.dataset.label!, el]));
      const photo = $('.handover')[0], hand = $<SVGElement>('.clock__second')[0], swept = $<SVGElement>('.clock__swept')[0], clockText = $('.clock__text')[0];
      let engine: Engine | null = null, busy = false, W = 0, H = 0, last = '', told = '', act = acts[0], moved = true;
      let target = 0, now: number | null = null; // where the scroll is, and where the picture is on its way there

      const size = () => {
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h || (w === W && h === H)) return;
        W = w; H = h; last = told = ''; moved = true;
      };

      const gap = $('.gap')[0], look = $('.look__way')[0], film = $<HTMLVideoElement>('.look video')[0];
      const saves = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      let turn = 0, asked = false; // the film on the bridge: how far it has turned, and whether it was sent for

      /** Everything that follows from the scroll position, and from nothing else: which part is in view (the labels move there before
       *  anybody can see it), how far it is, how far the film has turned, what has to be made ready. */
      const read = () => {
        let best = act, least = Infinity;
        for (const a of acts) {
          const r = a.el.getBoundingClientRect(), away = r.bottom <= 0 ? -r.bottom : r.top >= innerHeight ? r.top - innerHeight : -Math.min(r.bottom, innerHeight) + Math.max(r.top, 0);
          if (away < least) { least = away; best = a; }
        }
        if (best !== act) { act = best; act.pin.prepend(stage); now = null; last = told = ''; }
        target = clamp(-act.el.getBoundingClientRect().top / (act.el.offsetHeight - act.pin.offsetHeight)) * SPAN[act.name];
        if (!prepared && engine && gap.getBoundingClientRect().top < innerHeight) { prepared = true; engine.prepare(); }
        const l = look.getBoundingClientRect();
        turn = clamp((innerHeight * 0.6 - l.top) / (l.height - innerHeight * 0.4));
        if (!saves && !asked && l.top < innerHeight * 2.5 && l.bottom > -innerHeight) { asked = true; film.preload = 'auto'; film.load(); }
      };
      let prepared = false;
      const onScroll = () => { moved = true; };
      addEventListener('scroll', onScroll, { passive: true });

      const place = (on: string[], order: string[], places: Place[], lamp: Place) => {
        const tight = act.name === 'whatif' && W / H < 0.9, plate = W / H < 0.9 ? act.beats.find(({ b }) => b.classList.contains('on'))?.b : undefined, floor = tight ? H - 330 : plate ? plate.offsetTop + 4 : H, top = tight ? 100 : act.name === 'whatif' ? (H <= 520 ? 84 : 208) : 40; // never under the controls or the heading
        const right = act.name === 'whatif' && !tight ? W - (H <= 520 ? 420 : W < 900 ? 440 : 476) : W;
        const taken = act.name === 'crash' ? [{ x: 0, y: 0, w: W < 900 ? 190 : 330, h: W < 900 ? 108 : 180 }] : []; // the clock
        for (const [id, el] of labels) {
          const p = on.includes(id) ? places[order.indexOf(id)] : null, w = el.offsetWidth, h = el.offsetHeight;
          const inside = p && p.x > -20 && p.x < right + 20 && p.y > top && p.y - 26 < floor;
          el.classList.toggle('on', !!inside);
          if (!inside) continue;
          let x = Math.min(right - w - 10, Math.max(10, p.x - w / 2)), y = Math.max(tight ? 94 : 0, p.y - 58);
          if (lamp && Math.abs(lamp.y + 36 - y) < 70 && x < lamp.x + 40 && x + w > lamp.x - 40) x = Math.max(10, lamp.x - 46 - w); // the red lamp stays in sight
          for (const t of taken) if (x < t.x + t.w && x + w > t.x && y < t.y + t.h && y + h > t.y) y = t.y + t.h + 6;
          taken.push({ x, y, w, h });
          el.style.transform = `translate(${x}px, ${y}px)`;
          el.style.setProperty('--stem', `${Math.min(w - 8, Math.max(8, p.x - x))}px`);
          el.style.setProperty('--reach', `${Math.max(0, Math.min(26, p.y - y - h))}px`);
        }
      };

      const tick = (_time: number, delta: number) => {
        if (document.hidden) return;
        if (!W) size();
        if (!W) return;
        if (moved) { moved = false; read(); }
        const { name } = act, d = target - (now ?? target); // nothing to catch up with after a reload
        now = Math.abs(d) < 0.001 ? target : target - d * Math.exp(-delta / 90); // a little weight, never a delay
        const u = now, key = `${name} ${u.toFixed(4)} ${name === 'whatif' ? whatif.mode + whatif.t.toFixed(4) + whatif.placed.toFixed(3) : ''}`;
        if (key !== told) { told = key; tell(u); }
        if (key === last || busy || !engine) return;
        last = key; busy = true;
        const state = stateAt(name, u, W, H, whatif), ring = 'points' in state ? state.points ?? 0 : 0, on = shown, { el, canvas } = act;
        engine.draw({ state, w: W, h: H, dpr: Math.min(devicePixelRatio || 1, 2), names: [...on.map((id) => AT[id]), 'signal'] }, ({ picture, places }) => {
          busy = false;
          if (dead) return;
          if (canvas.width !== picture.width || canvas.height !== picture.height) { canvas.width = picture.width; canvas.height = picture.height; }
          canvas.getContext('2d')!.drawImage(picture, 0, 0);
          el.classList.add('drawn'); root.classList.add('drawn');
          if (canvas === act.canvas) place(on === shown ? on.filter((id) => id !== 'points' || ring > 0.9) /* not before the ring stands round them */ : [], on, places, name === 'whatif' ? places[on.length] : null);
        });
      };

      /** Everything on top of the drawing: which lines are up, the clock, the photograph. Works before the drawing is ready. */
      let shown: string[] = [];
      const tell = (u: number) => {
        const { name, beats } = act;
        let on: string[] = [];
        for (const { b, from, to } of beats) {
          const show = u > from && u < to;
          b.classList.toggle('on', show);
          if (show && b.dataset.labels) on = b.dataset.labels.split(' ');
        }
        if (name === 'whatif') on = whatif.mode === 'consent' ? (whatif.t < 0.08 ? ['person'] : whatif.t < 0.18 ? [] : ['stay', 'leave']) : whatif.mode === 'etcs' && whatif.t < 0.4 ? ['kit', 'kitTrain'] : whatif.mode === 'was' && whatif.t > 0.985 ? ['contact'] : [];
        if (on.join() !== shown.join()) shown = on;
        if (name === 'field') act.el.classList.toggle('ended', u > 3.66);
        if (name !== 'crash') return;
        const { t } = stateAt(name, u, W, H, whatif), r = clamp((u - REVEAL[0]) / (REVEAL[1] - REVEAL[0])), k = r * r * (3 - 2 * r), c = photoFrame(W, H), x = c.x + c.w * 0.44; // the point of contact in the photo
        photo.style.opacity = r > 0 ? '1' : '0';
        photo.style.clipPath = `inset(0 ${(1 - k) * (W - x)}px 0 ${(1 - k) * x}px)`;
        photo.classList.toggle('on', r >= 1);
        hand.setAttribute('transform', `rotate(${192 + t * 168} 50 50)`);
        swept.setAttribute('stroke-dasharray', `${t * 28} 60`);
        clockText.textContent = t > 0.985 ? WHATIF.to : beats.reduce((s, { b, at }) => (at <= u + 0.42 && b.dataset.clock ? b.dataset.clock : s), '7:19');
        hand.style.strokeDasharray = u > 2.42 ? '5 3.5' : ''; // the seconds after 7:19:32 are not known
        act.el.classList.toggle('started', u > 0.55);
        act.el.classList.toggle('opening', r > 0); // clock and note go before the photograph comes
      };

      // The film turns with the scroll. It loads when it is near, and not at all for people who save data.
      const seek = () => { const at = turn * Math.max(0, (film.duration || 0) - 0.1); if (film.readyState >= 2 && !film.seeking && Math.abs(film.currentTime - at) > 0.02) film.currentTime = at; };
      if (!saves) { film.removeAttribute('controls'); gsap.ticker.add(seek); }

      const ro = new ResizeObserver(size);
      ro.observe(stage);
      const all = new ResizeObserver(onScroll); // a list that opens, a picture that comes: positions move without a scroll
      all.observe(document.body);
      size(); root.classList.add('staged');
      gsap.ticker.add(tick);
      undo = () => { gsap.ticker.remove(tick); gsap.ticker.remove(seek); removeEventListener('scroll', onScroll); ro.disconnect(); all.disconnect(); root.classList.remove('staged', 'drawn'); acts.forEach((a) => a.el.classList.remove('drawn')); engine?.stop(); home.prepend(stage); };

      const { startEngine } = await import('./scene/engine');
      try {
        const e = await startEngine();
        if (dead) e.stop(); else { engine = e; last = ''; moved = true; }
      } catch { root.classList.remove('live'); } // no WebGL: the page of finished pictures
    };
    const cancel = whenQuiet(start);
    return () => { dead = true; cancel(); undo(); };
  }, []);

  return (
    <div className="stage" ref={box}>
      <div className="labels" aria-hidden="true">{Object.entries(LABELS).map(([id, text]) => <span key={id} className={`label label--${id}`} data-label={id}>{text}</span>)}</div>
    </div>
  );
}

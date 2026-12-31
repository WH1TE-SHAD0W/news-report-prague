import { stateAt } from './scene/shots.js';

/** How many beats each part of the scroll spans. The heights of the sections in globals.css follow from these. */
export const SPAN = { crash: 9.7, whatif: 1, field: 5.35 } as const;
export type Act = keyof typeof SPAN;
/** Where the photograph takes the place of the drawing. */
export const REVEAL = [8.22, 8.82];

/** From where to where on the scroll a line is up. Written into the page (data-from, data-to), so that every script reads the same. */
const SPECIAL: Record<string, [number, number]> = {
  'crash 0': [-1, 0.42], 'crash 5': [4.86, 5.42], 'crash 6': [5.58, 6.57], 'crash 9': [REVEAL[1], 99],
  'field 1': [-1, 1.42], 'field 3': [2.58, 3.45], 'field 5': [4.14, 99],
};
export const beat = (act: Act, at: number) => {
  const [from, to] = SPECIAL[`${act} ${at}`] ?? [at - 0.42, at + 0.42];
  const name = act === 'crash' && at === 0 ? 'first' : `wait-${act}-${at === 9 ? 8 : at}`;
  return { 'data-at': at, 'data-from': from, 'data-to': to, 'data-wait': name, 'data-shift': shift(act, at) };
};
/** How far a wide screen moves the picture sideways, as in the drawing itself: the still picture has to lie in exactly the same place. */
export const shift = (act: Act, at: number) => {
  if (act === 'crash' && at > 7) return 'photo'; // laid out like the photograph
  if (act === 'whatif') return 'calc(-6% - max(0px, 210px - 17%))'; // beside the controls, see stateAt()
  return `${Math.round(stateAt(act, at, 1440, 900).cam.sx * 1000) / 10}%`;
};

/**
 * The first few hundred milliseconds. Runs in the page itself, before any other script has come: shows the line and the still picture
 * that belong to the scroll position, also after a reload in the middle or a return with Back. Stage takes over the lines when it is
 * there (class `staged`). The drawing is put on top of the still picture, which stays where it is (class `drawn` on the part). It also brings the keyboard to every line of the story.
 */
export const EARLY = `(function(d,w){var r=d.documentElement,acts=[].slice.call(d.querySelectorAll('[data-act]'));
function height(a){return a.offsetHeight-a.querySelector('.pin').offsetHeight}
function show(){if(!r.classList.contains('live'))return;acts.forEach(function(a){var b=a.getBoundingClientRect();if(a.classList.contains('drawn')||b.bottom<-w.innerHeight||b.top>w.innerHeight*2)return;
var u=Math.min(1,Math.max(0,-b.top/height(a)))*a.dataset.span,name='',fit='';
[].forEach.call(a.querySelectorAll('[data-from]'),function(e){if(u>+e.dataset.from){name=e.dataset.wait;fit=e.dataset.shift}if(!r.classList.contains('staged'))e.classList.toggle('on',u>+e.dataset.from&&u<+e.dataset.to)});
if(a.dataset.act==='crash'&&u>7.5){name='wait-crash-8';fit='photo'}
if(!r.classList.contains('staged')){a.classList.toggle('started',a.dataset.act==='crash'&&u>.55);a.classList.toggle('opening',a.dataset.act==='crash'&&u>${REVEAL[0]});a.classList.toggle('ended',a.dataset.act==='field'&&u>3.66)}
var p=a.querySelector('.wait'),i=p.querySelector('img'),s='/stills/'+name;i.loading='eager';if(name&&(p.dataset.now||p.dataset.first)!==name){p.dataset.now=name;p.classList.toggle('wait--photo',fit==='photo');p.style.setProperty('--shift',fit==='photo'?'0%':fit);p.querySelector('source').srcset=s+'-tall.webp';i.src=s+'-wide.webp'}})}
show();w.addEventListener('scroll',show,{passive:true});['resize','load','pageshow'].forEach(function(n){w.addEventListener(n,show)});
d.addEventListener('focusin',function(e){var l=e.target.closest('[data-from]');if(!l||!r.classList.contains('live')||l.classList.contains('on'))return;var a=l.closest('[data-act]');
w.scrollTo(0,a.getBoundingClientRect().top+w.scrollY+(+l.dataset.at+0.04)/a.dataset.span*height(a))})})(document,window)`;

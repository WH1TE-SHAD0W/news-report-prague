// Where the camera stands and what the time is, for every point of the scroll. `u` counts beats: at a whole number the
// picture rests, between two of them it travels. Portrait and landscape are composed separately.
import { smooth } from './ease.js';

const mix = (a, b, t) => a + (b - a) * t;

/** The place the photographer stood: found by laying the drawing over the photo (1024 x 768). See `photoFrame`. */
const PHOTO = { w: 1024, h: 768, k: 1755, cx: 600, cy: 430, p: [54.4, -3.5, -78.85] };
/** The part of the photo to keep in the middle when the screen crops it: the two fronts. */
export const PHOTO_FOCUS = { x: 0.46, y: 0.3 };
/** The photo laid over a screen like `object-fit: cover`, as { x, y, w, h } in px. */
export function photoFrame(W, H) {
  const s = Math.max(W / PHOTO.w, H / PHOTO.h), w = PHOTO.w * s, h = PHOTO.h * s;
  return { x: (W - w) * PHOTO_FOCUS.x, y: (H - h) * PHOTO_FOCUS.y, w, h, s };
}
function photoShot(W, H) {
  const { x, y, s } = photoFrame(W, H), k = PHOTO.k * s;
  return { p: PHOTO.p, l: [0, PHOTO.p[1], PHOTO.p[2]], f: (2 * Math.atan(H / 2 / k) * 180) / Math.PI, sx: (x + PHOTO.cx * s - W / 2) / W, sy: (y + PHOTO.cy * s - H / 2) / H };
}

// Each row: u, t (0 = 7:19:32, 1 = about 7:20), camera, and what is switched on.
const CRASH = {
  portrait: [
    { u: 0, t: 0, p: [9.5, 11, 70], l: [1.5, 2, -10], f: 50, sx: 0, sy: 0.02 },
    { u: 1, t: 0, p: [9.6, 6.6, 55], l: [-0.4, 3.6, 18], f: 42, sx: 0, sy: -0.14 },
    { u: 2, t: 0.17, p: [9.5, 6.4, 40], l: [0.2, 3.6, 13], f: 48, sx: 0, sy: -0.14 },
    { u: 3, t: 0.3, p: [7.2, 5.4, 33], l: [1.6, 4.8, 17], f: 46, sx: 0, sy: -0.14 },
    { u: 4, t: 0.41, p: [22, 21, -22], l: [2, 0, -4], f: 55, sx: 0, sy: -0.13, points: 1 },
    { u: 4.5, t: 0.5, p: [96, 62, -96], l: [16, 0, -80], f: 56, sx: 0, sy: -0.13, via: true },
    { u: 5, t: 0.58, p: [104, 84, -204], l: [32, 0, -108], f: 60, sx: 0, sy: -0.1, sight: 0 },
    { u: 6, t: 0.74, p: [42, 114, -138], l: [16, 0, -83], f: 57, sx: 0, sy: -0.07, sight: 1, hold: 0.5 },
    { u: 7, t: 0.94, p: [52, 36, -72], l: [8, 0, -78.5], f: 66, sx: 0, sy: -0.14 },
    { u: 8, t: 1, photo: true },
  ],
  landscape: [
    { u: 0, t: 0, p: [15, 11, 60], l: [1, 1.5, -12], f: 42, sx: 0.04, sy: 0.1 },
    { u: 1, t: 0, p: [11, 6.4, 44], l: [0, 4, 15], f: 36, sx: 0.16, sy: -0.13 },
    { u: 2, t: 0.17, p: [13, 6.4, 34], l: [0, 3.4, 13], f: 38, sx: 0.16, sy: -0.13 },
    { u: 3, t: 0.3, p: [8.4, 5.2, 32], l: [1.4, 4.4, 17], f: 38, sx: 0.16, sy: -0.12 },
    { u: 4, t: 0.41, p: [28, 16, -20], l: [3, 0, -4], f: 40, sx: 0.2, sy: 0, points: 1 },
    { u: 4.5, t: 0.5, p: [110, 50, -90], l: [16, 0, -80], f: 44, sx: 0.1, sy: 0, via: true },
    { u: 5, t: 0.58, p: [124, 62, -190], l: [22, 0, -100], f: 42, sx: 0.08, sy: 0, sight: 0 },
    { u: 6, t: 0.74, p: [66, 92, -128], l: [17, 0, -88], f: 42, sx: 0.04, sy: -0.03, sight: 1, hold: 0.5 },
    { u: 7, t: 0.94, p: [58, 18, -86], l: [8, 1, -79], f: 36, sx: 0.06, sy: 0 },
    { u: 8, t: 1, photo: true },
  ],
};
// One condition in place: a still camera that keeps the signal, the bridge and the curve in one picture.
const WHATIF = {
  portrait: { crash: { p: [-14, 50, 8], l: [6, 0, -52], f: 58, sx: 0, sy: -0.13 }, near: { p: [10.4, 7, 58], l: [-0.2, 2.4, 20], f: 46, sx: 0, sy: -0.21 }, wide: { p: [20, 72, 92], l: [4.5, 0, -26], f: 56, sx: 0, sy: -0.11 }, both: { p: [19, 58, 96], l: [3.6, 0, -8], f: 50, sx: 0, sy: -0.16 }, held: { p: [19, 40, 84], l: [3.4, 0, -4], f: 50, sx: 0, sy: -0.18 } },
  landscape: { near: { p: [13, 7.4, 50], l: [0, 2.6, 19], f: 36, sx: -0.06, sy: 0 }, wide: { p: [66, 48, 62], l: [8, 0, -28], f: 42, sx: -0.05, sy: 0.17 }, held: { p: [44, 27, 66], l: [4, 0, 2], f: 40, sx: 0, sy: 0.13 }, both: { p: [62, 52, 84], l: [5, 0, -18], f: 45, sx: -0.05, sy: 0.12 } },
};
// The field of 177: from one signal, back until all of them are in the picture, then the 70, then a line without any. That
// line dissolves into the tracks at platform 7, where the lamp is still red: the end is the beginning.
const FIELD = {
  portrait: [
    { u: 0, field: 0, p: [0, 6, 11], l: [0, 5.4, 0], f: 44, sx: 0, sy: -0.05 },
    { u: 1, field: 0, p: [0, 74, 58], l: [0, 0, -58], f: 60, sx: 0, sy: -0.12 },
    { u: 2, field: 1, p: [0, 58, 48], l: [0, 0, -52], f: 64, sx: 0, sy: -0.05 },
    { u: 3, field: 1, p: [42, 24, 36], l: [42, 0, -34], f: 58, sx: 0, sy: -0.1 },
    { u: 4, field: 1, p: [42, 12, -10], l: [42, 3, -80], f: 54, sx: 0, sy: -0.1, fog: [0, 2] },
  ],
  landscape: [
    { u: 0, field: 0, p: [2, 6, 14], l: [0, 5.2, 0], f: 34, sx: 0.1, sy: 0.16 },
    { u: 1, field: 0, p: [0, 46, 66], l: [0, 0, -46], f: 46, sx: 0.04, sy: 0.04 },
    { u: 2, field: 1, p: [0, 34, 46], l: [0, 0, -34], f: 50, sx: 0.03, sy: 0.1 },
    { u: 3, field: 1, p: [81, 20, 40], l: [66, 0, -20], f: 42, sx: 0.12, sy: 0.12 },
    { u: 4, field: 1, p: [67, 10, -10], l: [66, 3, -80], f: 40, sx: 0, sy: 0, fog: [0, 2] },
  ],
};
const END = { // the outlined train stays in the picture, beside the signal
  portrait: { p: [8.6, 6.8, 62], l: [-0.6, 3, 16], f: 48, sx: 0, sy: -0.17 },
  landscape: { p: [14, 6.9, 56], l: [-0.4, 3, 14], f: 38, sx: -0.06, sy: 0.02 },
};

const CLEAR = [150, 560];
const between = (a, b, k) => ({ fog: (a.fog ?? CLEAR).map((v, i) => mix(v, (b.fog ?? CLEAR)[i], k)), p: a.p.map((v, i) => mix(v, b.p[i], k)), l: a.l.map((v, i) => mix(v, b.l[i], k)), f: mix(a.f, b.f, k), sx: mix(a.sx, b.sx, k), sy: mix(a.sy, b.sy, k) });
function onRows(rows, u, W, H) {
  let i = 0; while (i < rows.length - 2 && u >= rows[i + 1].u) i++;
  const a = rows[i], b = rows[i + 1], raw = Math.min(1, Math.max(0, (u - a.u) / (b.u - a.u)));
  // The camera rests for a moment at each beat, longer with `hold`, not at all where it only passes `via` a row; time runs on evenly under it.
  const k = a.hold ? smooth((raw - a.hold) / (0.94 - a.hold)) : a.via ? 1 - (1 - raw) ** 2 : b.via ? raw ** 2 : smooth(Math.min(1, Math.max(0, (raw - 0.12) / 0.76)));
  const cam = (r) => (r.photo ? photoShot(W, H) : r);
  const on = (key) => mix(a[key] ?? 0, b[key] ?? 0, k);
  return { cam: between(cam(a), cam(b), k), t: mix(a.t ?? 0, b.t ?? 0, raw), sight: on('sight'), points: on('points'), field: a.field == null ? null : on('field') };
}

/** The whole state of the drawing for one act at one point. */
export function stateAt(act, u, W, H, { mode = 'was', t = 0, placed = 1 } = {}) {
  const side = W / H < 0.9 ? 'portrait' : 'landscape';
  if (act === 'crash') return { ...onRows(CRASH[side], u, W, H), mode: 'was' };
  if (act === 'field') {
    const [from, to] = [3.6, 4.1]; // the empty line dissolves into platform 7: rails into rails, and the red lamp comes through
    const line = () => { const s = onRows(FIELD[side], u, W, H), far = 560 - 500 * smooth((u - 3) / 0.7); if (u > 3) s.cam.fog = [far * 0.27, far]; return { ...s, mode: 'was' }; };
    if (u < from) return line();
    const k = smooth((u - from) / 1.3), open = smooth((u - from) / 0.75), end = END[side];
    const s = { cam: { ...between({ ...end, p: [end.p[0] + 0.6, end.p[1], end.p[2] + 6] }, end, k), fog: [16 + 134 * open, 60 + 500 * open] }, t: 0, mode: 'was', ghost: true, field: null };
    return u < to ? { ...s, under: line(), over: smooth((u - from) / (to - from)) } : s;
  }
  if (act === 'whatif') {
    const { near, wide, held, both = wide, crash = wide } = WHATIF[side];
    const k = smooth((t - 0.12) / (mode === 'was' ? 0.72 : 0.5)); // as it was: with the train, all the way to the bridge
    const cam = between(near, mode === 'etcs' ? held : mode === 'consent' ? both : crash, k);
    if (side === 'landscape') {
      cam.sy += 0.13 * Math.sin(Math.PI * k); // on the way up the roofs stay under the heading
      cam.sx -= Math.max(0, 420 / W - 0.34) / 2; // and the trains beside the controls
    } else { // the part of the screen between the heading and the controls: smaller on a small phone
      const free = Math.min(0.54, (H - 385) / H), z = mix(1, 0.54 / free, k);
      cam.f = (2 * Math.atan(Math.tan((cam.f * Math.PI) / 360) * z) * 180) / Math.PI; cam.sy += k * ((H - 225) / 2 / H - 0.5 + 0.133);
    }
    return { cam, t, mode, placed, signal: 1 + k * (mode === 'etcs' ? 0.4 : 1), field: null };
  }
  throw new Error(`No shots for ${act}`);
}

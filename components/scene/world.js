// The model of the place: Prague Main Station's platform 7, the points, the bridge over Seifertova Street, the curve and the
// Vítkov tunnel. Drawn as a flat-shaded card model. NOT to scale: it shows order and position, never distance or speed.
// Units are roughly metres. y is up, trains leave the station towards -z, the line then bends to +x.
import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, Fog, Group, HalfFloatType, InstancedMesh, LineBasicMaterial, LineSegments, Matrix4,
  Mesh, MeshBasicMaterial, OrthographicCamera, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShapeUtils, Vector2, Vector3, WebGLRenderer, WebGLRenderTarget,
} from 'three';
import { smooth } from './ease.js';

export const INK = '#1c2622', PAPER = '#d3dbce', RED = '#e0161f';
const col = (h) => new Color(h);
const K = {
  ground: col('#c0cab9'), shade: col('#a5b1a0'), street: col('#97a393'), wall: col('#cfd7c9'), deck: col('#a9b3a2'),
  ballast: col('#8d9988'), sleeper: col('#6d796b'), rail: col('#2b3732'), house: col('#e6ebe0'), hill: col('#aebaa6'),
  window: col('#8a9789'), white: col('#f1f4ec'), grey: col('#c9d0c4'), ink: col(INK), red: col(RED), glass: col('#5b6a63'),
};

/* ---------- small geometry kit: everything still goes into one mesh, shaded by which way a face looks ---------- */
const SUN = new Vector3(0.45, 0.8, 0.4).normalize();
class Soup {
  constructor() { this.p = []; this.c = []; this.l = []; }
  tri(a, b, d, color, flat) {
    let k = 1;
    if (!flat) {
      const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(d, a)).normalize();
      k = 0.80 + 0.24 * Math.max(-0.4, n.dot(SUN));
    }
    for (const v of [a, b, d]) { this.p.push(v.x, v.y, v.z); this.c.push(Math.min(1, color.r * k), Math.min(1, color.g * k), Math.min(1, color.b * k)); }
  }
  quad(a, b, c, d, color, flat) { this.tri(a, b, c, color, flat); this.tri(a, c, d, color, flat); }
  line(a, b) { this.l.push(a.x, a.y, a.z, b.x, b.y, b.z); }
  /** Four walls and a lid over a plan of four corners [x, z], with rows of windows when `win` is set. */
  block(q, y0, sy, color, { win = 0, edges = true, top = color } = {}) {
    const v = ([x, z], y) => new Vector3(x, y0 + y, z);
    for (let i = 0; i < 4; i++) {
      const p1 = q[i], p2 = q[(i + 1) % 4];
      this.quad(v(p1, 0), v(p2, 0), v(p2, sy), v(p1, sy), color);
      if (edges) { this.line(v(p1, 0), v(p1, sy)); this.line(v(p1, sy), v(p2, sy)); }
      if (win) {
        const dx = p2[0] - p1[0], dz = p2[1] - p1[1], len = Math.hypot(dx, dz), n = Math.max(1, Math.floor(len / win)), rows = Math.floor((sy - 1.5) / 3.4);
        const nx = -(dz / len) * 0.07, nz = (dx / len) * 0.07; // a little way out of the wall
        for (let k = 0; k < n; k++) for (let j = 0; j < rows; j++) {
          const f = (k + 0.5) / n, h = 0.62 / len, y = 1.6 + j * 3.4;
          const g = (t, yy) => v([p1[0] + dx * t + nx, p1[1] + dz * t + nz], yy);
          this.quad(g(f - h, y), g(f + h, y), g(f + h, y + 1.9), g(f - h, y + 1.9), K.window, true);
        }
      }
    }
    this.quad(v(q[0], sy), v(q[1], sy), v(q[2], sy), v(q[3], sy), top);
  }
  /** A box standing on y0. */
  box(x, y0, z, sx, sy, sz, color, options) {
    const a = sx / 2, b = sz / 2;
    this.block([[x - a, z + b], [x + a, z + b], [x + a, z - b], [x - a, z - b]], y0, sy, color, options);
  }
  /** A side view (list of [along, up]) given a thickness that may narrow towards the nose. */
  slab(pts, half, color) {
    const flat = pts.map(([u, h]) => new Vector2(u, h));
    if (ShapeUtils.isClockWise(flat)) flat.reverse();
    const P = (q, s) => new Vector3(q.x, q.y, s * half(q.x));
    for (const [i, j, k] of ShapeUtils.triangulateShape(flat, [])) {
      this.tri(P(flat[i], 1), P(flat[j], 1), P(flat[k], 1), color);
      this.tri(P(flat[k], -1), P(flat[j], -1), P(flat[i], -1), color);
    }
    flat.forEach((q, i) => {
      const n = flat[(i + 1) % flat.length];
      this.quad(P(q, 1), P(q, -1), P(n, -1), P(n, 1), color);
      this.line(P(q, 1), P(n, 1)); this.line(P(q, -1), P(n, -1));
    });
  }
  /** Flat paint on both sides of a slab, a hair in front of it. */
  paint(pts, half, color, out = 0.03) {
    const flat = pts.map(([u, h]) => new Vector2(u, h));
    if (ShapeUtils.isClockWise(flat)) flat.reverse();
    const P = (q, s) => new Vector3(q.x, q.y, s * (half(q.x) + out));
    for (const [i, j, k] of ShapeUtils.triangulateShape(flat, [])) {
      this.tri(P(flat[i], 1), P(flat[j], 1), P(flat[k], 1), color, true);
      this.tri(P(flat[k], -1), P(flat[j], -1), P(flat[i], -1), color, true);
    }
  }
  /** A round piece: rings of [height, radius, dx, dz] joined from bottom to top, `flat` presses it in one direction. */
  turned(x, z, rings, color, { seg = 10, flat = 1 } = {}) {
    const P = ([y, r, dx = 0, dz = 0], i) => new Vector3(x + dx + Math.cos((i / seg) * 6.2832) * r, y, z + dz + Math.sin((i / seg) * 6.2832) * r * flat);
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < seg; i++) this.quad(P(rings[j], i + 1), P(rings[j], i), P(rings[j + 1], i), P(rings[j + 1], i + 1), color);
    const top = rings[rings.length - 1]; for (let i = 0; i < seg; i++) this.tri(new Vector3(x + (top[2] ?? 0), top[0], z + (top[3] ?? 0)), P(top, i + 1), P(top, i), color);
  }
  build(lineOpacity = 0.7) {
    const g = new Group();
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(this.p), 3));
    geo.setAttribute('color', new BufferAttribute(new Float32Array(this.c), 3));
    g.add(new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })));
    if (this.l.length) {
      const lines = new BufferGeometry();
      lines.setAttribute('position', new BufferAttribute(new Float32Array(this.l), 3));
      g.add(new LineSegments(lines, new LineBasicMaterial({ color: INK, transparent: true, opacity: lineOpacity })));
    }
    return g;
  }
}

/* ---------- the line ---------- */
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const part = (t, a, b) => clamp((t - a) / (b - a));

const STRAIGHT = 264, R = 110, BEND = (80 * Math.PI) / 180, Z0 = 180, LX = 8, PX = -1;
const CONTACT = 255, PORTAL = 498; // along the line, from the station
/** A point on the line at `s`, moved sideways by `off` (plus = right, seen from the station). */
function along(s, off = 0) {
  let x, z, h; // h: heading, 0 = -z, positive turns to +x
  if (s <= STRAIGHT) { x = LX; z = Z0 - s; h = 0; }
  else {
    h = Math.min((s - STRAIGHT) / R, BEND);
    x = LX + R * (1 - Math.cos(h)); z = Z0 - STRAIGHT - R * Math.sin(h);
    const rest = s - STRAIGHT - R * BEND;
    if (rest > 0) { x += Math.sin(h) * rest; z -= Math.cos(h) * rest; }
  }
  return { x: x + Math.cos(h) * off, z: z + Math.sin(h) * off, h };
}
const v3 = (p, y = 0) => new Vector3(p.x, y, p.z);

/** Platform 7's own track: it joins the line at the points. Path measured from z = 180. */
const platformPath = (() => {
  const pts = [];
  for (let i = 0; i <= 640; i++) {
    const z = Z0 - i;
    if (z > -19) pts.push({ x: mix(PX, LX, smooth((21 - z) / 40)), z }); else pts.push(along(i));
  }
  const d = [0];
  for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  return { pts, d };
})();
function onPlatformPath(s) {
  if (s < 0) return { x: PX, z: Z0 - s };
  let lo = 0, hi = platformPath.d.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (platformPath.d[m] <= s) lo = m; else hi = m; }
  const f = (s - platformPath.d[lo]) / (platformPath.d[hi] - platformPath.d[lo]);
  const a = platformPath.pts[lo], b = platformPath.pts[hi];
  return { x: mix(a.x, b.x, f), z: mix(a.z, b.z, f) };
}
const A_START = Z0 - 32;                                      // the nose, waiting behind the signal at z = 22
const A_END = (() => { let s = CONTACT; while (onPlatformPath(s).z > Z0 - CONTACT) s += 0.02; return s; })();
const B_START = PORTAL - 14;
const SIGNAL_S = Z0 - 22, POINTS_S = 190;

/* ---------- the place ---------- */
function random(seed) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }
const LEFT = -27, RIGHT = 3.8, LOW = -9;
/** The corner house inside the curve, beside the tracks, as on the aerial view and in the film: it stands between the two trains. */
const CORNER_HOUSE = [[13.4, -100], [35, -100], [40, -126], [20.9, -126]];
/** Lets the page answer the visitor between two pieces of work. */
const breathe = () => new Promise((done) => setTimeout(done));
const BRIDGE = [226, 281];

async function buildPlace() {
  const S = new Soup();
  const big = 900;
  S.quad(new Vector3(-big, LOW, big), new Vector3(big, LOW, big), new Vector3(big, LOW, -big), new Vector3(-big, LOW, -big), K.ground, true);

  // Seifertova Street, under the bridge
  const zc = Z0 - CONTACT - 3, sw = 15;
  const st = (x1, x2, z1, z2, y, c) => S.quad(new Vector3(x1, LOW + y, z1), new Vector3(x2, LOW + y, z1), new Vector3(x2, LOW + y, z2), new Vector3(x1, LOW + y, z2), c, true);
  st(-420, 420, zc + sw + 5, zc - sw - 5, 0.05, K.wall);
  st(-420, 420, zc + sw, zc - sw, 0.12, K.street);
  for (const o of [-4.2, -2.8, 1, 2.4]) st(-420, 420, zc + o + 0.1, zc + o - 0.1, 0.2, K.rail);
  for (let x = -400; x < 400; x += 9) { st(x, x + 4, zc + 8.1, zc + 7.8, 0.2, K.white); st(x, x + 4, zc - 9.4, zc - 9.7, 0.2, K.white); }

  // The raised deck the tracks run on, open where the street passes under it
  const step = 6;
  for (let s = 0; s < 612; s += step) {
    const a = along(s, LEFT), b = along(s + step, LEFT), c = along(s + step, RIGHT), d = along(s, RIGHT);
    S.quad(v3(d), v3(c), v3(b), v3(a), K.ballast, true);
    const open = s + step > BRIDGE[0] && s < BRIDGE[1];
    const y = open ? -2.3 : LOW;
    S.quad(v3(d, y), v3(c, y), v3(c), v3(d), open ? K.house : K.wall);
    S.quad(v3(b, y), v3(a, y), v3(a), v3(b), open ? K.house : K.wall);
    if (open) S.quad(v3(a, y), v3(b, y), v3(c, y), v3(d, y), K.rail, true);
    S.line(v3(d), v3(c)); S.line(v3(a), v3(b));
    if (open) { S.line(v3(d, y), v3(c, y)); S.line(v3(d, -0.9), v3(c, -0.9)); }
  }
  for (const s of [222, 282]) { const a = along(s, LEFT), b = along(s, RIGHT); S.quad(v3(a, LOW), v3(b, LOW), v3(b, -2.3), v3(a, -2.3), K.shade, true); }

  await breathe();
  // Tracks: two rails and the sleepers under them
  const track = (at, s1, s2) => {
    for (let s = s1; s < s2; s += 1.5) {
      const p = at(s), q = at(s + 0.5), l = Math.hypot(q.x - p.x, q.z - p.z), nx = -(q.z - p.z) / l, nz = (q.x - p.x) / l;
      const w = 1.25, y = 0.07, V = (o, r) => new Vector3(r.x + nx * o, y, r.z + nz * o);
      S.quad(V(w, p), V(w, q), V(-w, q), V(-w, p), K.sleeper, true);
    }
    for (let s = s1; s < s2; s += 4) {
      const p = at(s), q = at(Math.min(s2, s + 4)), l = Math.hypot(q.x - p.x, q.z - p.z) || 1, nx = -(q.z - p.z) / l, nz = (q.x - p.x) / l;
      for (const o of [-0.75, 0.75]) {
        const V = (e, r) => new Vector3(r.x + nx * (o + e), 0.2, r.z + nz * (o + e));
        S.quad(V(0.09, p), V(0.09, q), V(-0.09, q), V(-0.09, p), K.rail, true);
      }
    }
  };
  for (const o of [0, -14, -19, -24]) track((s) => along(s, o), 0, 612);
  track(onPlatformPath, 0, 200);

  await breathe();
  // Platforms, their edge lines, and the roof further back
  S.box((PX + LX) / 2, 0, 104, 5.4, 0.55, 152, K.wall, { top: K.house });
  for (const e of [-2.3, 2.3]) S.quad(new Vector3(3.5 + e - 0.12, 0.6, 180), new Vector3(3.5 + e + 0.12, 0.6, 180), new Vector3(3.5 + e + 0.12, 0.6, 28), new Vector3(3.5 + e - 0.12, 0.6, 28), K.ballast, true);
  S.box(3.5, 4.6, 140, 5.2, 0.35, 70, K.house);
  for (let z = 108; z < 176; z += 11) S.box(3.5, 0.5, z, 0.3, 4.2, 0.3, K.ink, { edges: false });

  // Railing on the bridge
  for (let s = 205; s < 330; s += 0.55) { const p = along(s, RIGHT - 0.25); S.line(v3(p, 0.05), v3(p, 1.15)); }
  for (let s = 205; s < 330; s += 3) { const p = along(s, RIGHT - 0.25), q = along(s + 3, RIGHT - 0.25); for (const y of [0.15, 1.15, 1.3]) S.line(v3(p, y), v3(q, y)); S.box(p.x, 0, p.z, 0.12, 1.35, 0.12, K.ink, { edges: false }); }
  // The road signs that hang from it
  for (const [z, w] of [[-5.2, 3.8], [-10.4, 4]]) { S.box(LX + RIGHT + 0.12, -2.35, Z0 - CONTACT + z, 0.12, 2.25, w, K.ink); S.box(LX + RIGHT + 0.2, -1.1, Z0 - CONTACT + z - 0.5, 0.06, 0.5, w * 0.55, K.white, { edges: false }); }

  // Masts and wires
  for (const s of [20, 67, 114, 214, 302, 349, 396, 443]) { // none beside the signal or the contact
    for (const o of [LEFT + 0.6, RIGHT - 0.7]) { const p = along(s, o); S.box(p.x, 0, p.z, 0.32, 8.6, 0.32, K.rail, { edges: false }); }
    const p = along(s, LEFT + 0.6), q = along(s, RIGHT - 0.7), m = (t, y) => new Vector3(mix(p.x, q.x, t), y, mix(p.z, q.z, t));
    S.line(v3(p, 8.4), v3(q, 8.4)); S.line(v3(p, 7.6), v3(q, 7.6));
    for (let k = 0; k < 14; k++) S.line(m(k / 14, k % 2 ? 8.4 : 7.6), m((k + 1) / 14, k % 2 ? 7.6 : 8.4));
  }
  for (const o of [0, -14, -19, -24]) for (let s = o ? 0 : 214; s < 490; s += 8) /* not over the platform: there it would cross the camera's eye */ for (const y of [5.9, 7.1]) S.line(v3(along(s, o), y), v3(along(s + 8, o), y));

  // Vítkov hill with the tunnel
  const pc = along(PORTAL, -10), ph = pc.h, F = (u, y, w) => new Vector3(pc.x + Math.cos(ph) * u + Math.sin(ph) * w, y, pc.z + Math.sin(ph) * u - Math.cos(ph) * w);
  const H = (i, j) => { // a low dome behind the portal
    const a = (i / 18) * Math.PI * 2, r = j / 7, y = 46 * Math.max(0, Math.cos((r * Math.PI) / 2)) ** 0.8 + (j && j < 7 ? Math.sin((i % 18) * 2.7 + j * 1.9) * 2.2 : 0);
    return F(Math.cos(a) * 105 * r - 6, LOW + Math.max(0, y), 104 + Math.sin(a) * 100 * r);
  };
  for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) S.quad(H(i, j), H(i, j + 1), H(i + 1, j + 1), H(i + 1, j), K.hill);
  const wall = [F(-24, LOW, 0), F(24, LOW, 0), F(24, 10, 0), F(-24, 10, 0)];
  S.quad(...wall, K.house); for (let i = 0; i < 4; i++) S.line(wall[i], wall[(i + 1) % 4]);
  S.quad(F(-24, 10, 0), F(24, 10, 0), F(24, 13, 40), F(-24, 13, 40), K.wall); S.quad(F(24, LOW, 0), F(24, LOW, 40), F(24, 13, 40), F(24, 10, 0), K.wall); S.quad(F(-24, LOW, 40), F(-24, LOW, 0), F(-24, 10, 0), F(-24, 13, 40), K.wall);
  for (const [u, w] of [[10, 4.1], [-9, 8.6]]) { // two bores
    let prev = null; const c = F(u, 0.05, -0.2);
    for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI, p = F(u + Math.cos(a) * w, 0.05 + Math.sin(a) * 7.2, -0.2); if (prev) S.tri(c, prev, p, K.ink, true); prev = p; }
  }

  await breathe();
  // The city: blocks on both sides, kept off the line and the street
  const roof = (q, y) => { // hipped, a little wider than the walls
    const mx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, mz = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
    const a = q.map(([x, z]) => new Vector3(mx + (x - mx) * 1.05, y, mz + (z - mz) * 1.05));
    const r1 = a[0].clone().add(a[1]).multiplyScalar(0.5), r2 = a[2].clone().add(a[3]).multiplyScalar(0.5), n1 = r1.clone().lerp(r2, 0.28), n2 = r2.clone().lerp(r1, 0.28); n1.y = n2.y = y + 5;
    S.tri(a[0], a[1], n1, K.deck); S.quad(a[1], a[2], n2, n1, K.deck); S.tri(a[2], a[3], n2, K.deck); S.quad(a[3], a[0], n1, n2, K.deck);
    S.line(n1, n2); for (const [p, e] of [[a[0], n1], [a[1], n1], [a[2], n2], [a[3], n2]]) S.line(p, e);
  };
  const rnd = random(4711), hc = F(0, 0, 104);
  const near = (x, z) => { let m = 1e9; for (let s = 0; s < 612; s += 12) { const p = along(s, -11.6); m = Math.min(m, Math.hypot(p.x - x, p.z - z)); } return m; };
  for (let gx = -9; gx < 13; gx++) for (let gz = -9; gz < 7; gz++) {
    const x = gx * 36 + 12 + rnd() * 6, z = gz * 38 - 14 + rnd() * 6, w = 20 + rnd() * 9, d = 21 + rnd() * 9, h = 12 + rnd() * 9;
    if (near(x, z) < 40 || Math.abs(z - zc) < sw + 6 + d / 2 || Math.hypot(x - hc.x, z - hc.z) < 122) continue;
    if (x > 0 && x < 95 && z > zc) continue;     // the camera's side of the station stays open
    if (x > 0 && x < 78 && z < zc && z > -190) continue; // inside the curve there is only the corner house
    const L = h * 0.55, y0 = LOW + 0.05, P = (dx, dz, k = 0) => new Vector3(x + dx * w / 2 - k * L, y0, z + dz * d / 2 - k * L); // its shadow
    S.quad(P(-1, 1), P(1, -1), P(1, -1, 1), P(-1, 1, 1), K.shade, true);
    S.quad(P(-1, -1), P(1, -1), P(1, -1, 1), P(-1, -1, 1), K.shade, true); S.quad(P(-1, 1), P(-1, -1), P(-1, -1, 1), P(-1, 1, 1), K.shade, true);
    S.box(x, LOW, z, w, h, d, K.house, { win: 4.2 });
    roof([[x - w / 2, z + d / 2], [x + w / 2, z + d / 2], [x + w / 2, z - d / 2], [x - w / 2, z - d / 2]], LOW + h);
  }
  S.block(CORNER_HOUSE, LOW, 16, K.house, { win: 4.2 }); roof(CORNER_HOUSE, LOW + 16);
  // The station hall behind the platforms
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI, b = ((k + 1) / 16) * Math.PI, V = (t, z) => new Vector3(-6 + Math.cos(t) * 21, Math.sin(t) * 17, z);
    S.quad(V(a, 186), V(b, 186), V(b, 300), V(a, 300), K.wall); S.line(V(a, 186), V(b, 186));
  }
  return S.build();
}

/* ---------- the trains, after the photographs ---------- */
function cityElefantCar(front) {
  const S = new Soup(), L = 25, h = front ? (u) => (u > -0.6 ? 0.9 : u > -1.6 ? 1.2 : 1.42) : () => 1.42;
  const nose = front ? [[-1.35, 4.7], [-0.7, 4.2], [-0.25, 3.45], [0, 2.6], [0, 1.8], [-0.1, 0.55]] : [[-0.2, 4.7], [-0.2, 0.75]];
  // The body and the nose are separate pieces, so that only the nose narrows.
  if (front) {
    S.slab([[-L + 0.2, 0.75], [-L + 0.2, 4.7], [-3.2, 4.7], [-3.2, 0.75]], h, K.white);
    S.slab([[-3.2, 0.55], [-3.2, 4.7], [-1.7, 4.7], ...nose, [-1.7, 0.55]], h, K.white);
    S.paint([[-L + 0.5, 2.2], [-L + 0.5, 3.35], [-1.7, 3.35], [-1.7, 2.2]], () => 1.42, K.ink);
    S.paint([[-1.7, 2.2], [-1.7, 3.35], [-1.35, 3.35], [-0.95, 2.2]], h, K.ink);
  } else {
    S.slab([[-L + 0.2, 0.75], [-L + 0.2, 4.7], ...nose], h, K.white);
    S.paint([[-L + 0.5, 2.2], [-L + 0.5, 3.35], [-0.5, 3.35], [-0.5, 2.2]], h, K.ink);
  }
  const end = front ? -1.7 : -0.5;
  S.paint([[-L + 0.5, 0.75], [-L + 0.5, 1.02], [end, 1.02], [end, 0.75]], h, K.glass);
  const w = (u, y, a, b, c = K.grey, o = 0.05) => S.paint([[u, y], [u, y + b], [u + a, y + b], [u + a, y]], h, c, o);
  if (front) { w(-3.0, 2.35, 1.2, 0.85); for (let u = -22; u < -8; u += 2.5) w(u, 2.5, 1.8, 0.65); w(-6.9, 0.8, 1.3, 2.4, K.glass, 0.045); }
  else for (let u = -23.2; u < -2.6; u += 2.6) w(u, 2.5, 1.9, 0.65);
  for (let u = -23.2; u < -9; u += 2.6) w(u, 3.6, 1.9, 0.65, K.glass, 0.04);
  if (front) { // windscreen
    const g = (y0, y1, u0, u1, z) => S.quad(new Vector3(u0 + 0.05, y0, z), new Vector3(u0 + 0.05, y0, -z), new Vector3(u1 + 0.05, y1, -z), new Vector3(u1 + 0.05, y1, z), K.ink, true);
    g(2.75, 3.45, -0.03, -0.25, 0.8); g(3.45, 4.1, -0.25, -0.64, 0.8);
  } else S.box(-L / 2, 4.7, 0, 5, 0.35, 1.6, K.glass);
  S.box(-L / 2, 0.15, 0, L - 5, 0.6, 2.2, K.ink, { edges: false });
  for (const u of [-3.6, -L + 3.6]) S.box(u, 0.1, 0, 3.4, 0.7, 2.3, K.ink, { edges: false });
  return { g: S.build(0.85), L };
}
function regioFoxCar(front) {
  const S = new Soup(), L = 17, h = front ? (u) => (u > -0.4 ? 0.75 : u > -1.4 ? 1.1 : u > -2.4 ? 1.3 : 1.42) : () => 1.42;
  const nose = [[-4.1, 3.65], [-3.4, 3.98], [-2.6, 4.06], [-1.9, 3.98], [-1.3, 3.76], [-0.65, 3.25], [-0.2, 2.6], [0, 1.85], [0, 0.55]];
  if (front) {
    S.slab([[-L + 0.2, 0.75], [-L + 0.2, 3.65], [-4.1, 3.65], [-4.1, 0.75]], h, K.white);
    S.slab([[-4.1, 0.6], ...nose, [-0.41, 0.55], [-1.41, 0.55], [-2.5, 0.55]], h, K.white);
    S.paint([[-L + 0.4, 1.88], [-L + 0.4, 3.12], [-2.5, 3.12], [-2.5, 1.88]], () => 1.42, K.ink);
    S.paint([[-2.5, 1.88], [-2.5, 3.12], [-1.41, 2.9], [-0.7, 2.45], [-0.41, 2.12], [-0.22, 1.88], [-1.41, 1.88]], h, K.ink);
  } else {
    S.slab([[-L + 0.2, 0.75], [-L + 0.2, 3.65], [-0.2, 3.65], [-0.2, 0.75]], h, K.white);
    S.paint([[-L + 0.4, 1.88], [-L + 0.4, 3.12], [-0.4, 3.12], [-0.4, 1.88]], h, K.ink);
  }
  for (let u = -15.6; u < (front ? -4 : -2); u += 2.5) S.paint([[u, 2.05], [u, 2.9], [u + 1.7, 2.9], [u + 1.7, 2.05]], h, K.grey, 0.05);
  S.paint([[-L + 0.5, 0.75], [-L + 0.5, 1.0], [front ? -2.5 : -0.6, 1.0], [front ? -2.5 : -0.6, 0.75]], h, K.glass);
  if (front) {
    const g = (y0, y1, u0, u1, z) => S.quad(new Vector3(u0 + 0.06, y0, z), new Vector3(u0 + 0.06, y0, -z), new Vector3(u1 + 0.06, y1, -z), new Vector3(u1 + 0.06, y1, z), K.ink, true);
    g(2.05, 2.6, -0.05, -0.2, 0.66); g(2.6, 3.25, -0.2, -0.65, 0.66); g(3.25, 3.7, -0.65, -1.2, 0.66);
  }
  for (const u of front ? [-6, -9, -12.5] : [-3.5, -7, -10.5, -14]) S.box(u, 3.65, 0, 2.5, 0.5, 1.9, K.glass);
  S.box(-L / 2, 0.15, 0, L - 3, 0.6, 2.2, K.ink, { edges: false });
  return { g: S.build(0.85), L };
}
/** A row of cars that follows a path; `at(s)` gives the point, `dir` is +1 when the train runs towards larger s. */
function makeTrain(makeCar, n, at, dir) {
  const g = new Group(), cars = [];
  for (let i = 0; i < n; i++) { const c = makeCar(i === 0); g.add(c.g); cars.push(c); }
  // the outline alone, for "not known"
  const setGhost = (on) => cars.forEach((c) => { const m = c.g.children[0].material; if (m.transparent !== on) { m.transparent = on; m.needsUpdate = true; } m.opacity = on ? 0.32 : 1; m.depthWrite = !on; c.g.children[1].material.opacity = on ? 1 : 0.85; });
  const place = (s) => {
    let front = s;
    for (const c of cars) {
      const a = at(front), b = at(front - dir * c.L);
      c.g.position.set(a.x, 0.18, a.z);
      c.g.rotation.y = Math.atan2(-(a.z - b.z), a.x - b.x);
      front -= dir * c.L;
    }
  };
  return { g, place, setGhost, cars };
}

function buildSignal() {
  const S = new Soup();
  for (let i = 0; i < 6; i++) S.box(0, i * 0.7, 0, 0.17, 0.7, 0.17, i % 2 ? K.white : K.ink, { edges: false });
  S.box(0, 4.2, 0, 0.95, 2.5, 0.42, K.ink);
  const dot = (y, r, c, z) => { for (let k = 0; k < 14; k++) { const a = (k / 14) * 6.2832, b = ((k + 1) / 14) * 6.2832; S.tri(new Vector3(0, y, z), new Vector3(Math.cos(a) * r, y + Math.sin(a) * r, z), new Vector3(Math.cos(b) * r, y + Math.sin(b) * r, z), c, true); } };
  for (const y of [6.3, 5.85, 4.5]) dot(y, 0.17, K.glass, 0.23);
  return S.build();
}
function disc(r, seg = 28) {
  const p = []; for (let k = 0; k < seg; k++) { const a = (k / seg) * 6.2832, b = ((k + 1) / seg) * 6.2832; p.push(0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(b) * r, Math.sin(b) * r, 0); }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3)); return g;
}

/** A flat band laid on the track; `show(from, to)` reveals a piece of it. `dash`: every how many steps a gap comes. */
function band(at, s1, s2, width, color, y, step = 1, dash = 0) {
  const n = Math.round((s2 - s1) / step), p = [];
  for (let i = 0; i < n; i++) {
    const a = at(s1 + i * step), b = at(s1 + (i + 1) * step), l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const gap = dash && i % dash >= dash / 2 ? 0 : 1, nx = ((-(b.z - a.z) / l) * width * gap) / 2, nz = (((b.x - a.x) / l) * width * gap) / 2;
    p.push(a.x + nx, y, a.z + nz, b.x + nx, y, b.z + nz, b.x - nx, y, b.z - nz, a.x + nx, y, a.z + nz, b.x - nx, y, b.z - nz, a.x - nx, y, a.z - nz);
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(p), 3));
  const m = new Mesh(g, new MeshBasicMaterial({ color, side: DoubleSide }));
  m.frustumCulled = false;
  return { m, show: (from, to) => { const a = clamp(Math.floor((from - s1) / step), 0, n), b = clamp(Math.round((to - s1) / step), a, n); g.setDrawRange(a * 6, (b - a) * 6); m.visible = b > a; } };
}

/* ---------- 177 signals ---------- */
const FIELD_X = 4000, TRACK_AT = [42, 66], COUNT = 177, AT_DEPARTURE = 70;
function buildField() {
  const g = new Group(), S = new Soup();
  S.quad(new Vector3(-900, 0, 500), new Vector3(1400, 0, 500), new Vector3(1400, 0, -900), new Vector3(-900, 0, -900), K.ground, true);
  // A line run purely under ETCS: rails, plates, no signal passed
  const L = new Soup(), E = 0; // a piece of its own: on an upright screen it lies nearer
  const flat = (x1, x2, z1, z2, y, c) => L.quad(new Vector3(x1, y, z1), new Vector3(x2, y, z1), new Vector3(x2, y, z2), new Vector3(x1, y, z2), c, true);
  for (const o of [-3, 3]) {
    flat(E + o - 2.4, E + o + 2.4, 60, -420, 0.02, K.ballast);
    for (let z = 60; z > -300; z -= 1.6) flat(E + o - 1.3, E + o + 1.3, z, z - 0.55, 0.05, K.sleeper);
    for (const e of [-0.75, 0.75]) flat(E + o + e - 0.1, E + o + e + 0.1, 60, -420, 0.16, K.rail);
    for (let z = 26; z > -300; z -= 26) for (const d of [0, 4]) L.box(E + o, 0.1, z - d, 1, 0.24, 1.6, K.white);
  }
  const free = L.build(); g.add(S.build(), free);
  const post = new Soup();
  post.box(0, 0, 0, 0.2, 4.2, 0.2, K.white, { edges: false }); post.box(0, 4.2, 0, 1.3, 2.4, 0.42, K.ink, { edges: false });
  const shade = new Soup(); shade.quad(new Vector3(-0.35, 0.03, 0), new Vector3(0.35, 0.03, 0), new Vector3(-2.6, 0.03, -3.6), new Vector3(-3.3, 0.03, -3.6), K.shade, true);
  const many = (geo, vertexColors) => new InstancedMesh(geo, new MeshBasicMaterial({ vertexColors, side: DoubleSide }), COUNT);
  const posts = many(post.build().children[0].geometry, true), shades = many(shade.build().children[0].geometry, true), lamps = many(disc(0.56, 20), false);
  g.add(posts, lamps, shades);
  const m = new Matrix4(), q = new Quaternion(), one = new Vector3(1, 1, 1), at = new Vector3(), c = new Color();
  /** `gather` 0: one even field; 1: the 70 at a departure stay, the other 107 go dark and step back. `tall`: for a phone. */
  const update = (gather, tall) => {
    free.position.x = TRACK_AT[tall ? 0 : 1];
    const t = smooth(gather), all = tall ? 9 : 13, few = tall ? 7 : 10, rest = tall ? 9 : 12, gx = tall ? 6 : 7;
    const cell = (i, cols, z0) => ({ x: ((i % cols) - (cols - 1) / 2) * gx, z: z0 - Math.floor(i / cols) * 8 });
    for (let i = 0; i < COUNT; i++) {
      const a = cell(i, all, 0), b = i < AT_DEPARTURE ? cell(i, few, 0) : cell(i - AT_DEPARTURE, rest, -Math.ceil(AT_DEPARTURE / few) * 8 - 16);
      const x = mix(a.x, b.x, t), z = mix(a.z, b.z, t);
      m.compose(at.set(x, 0, z), q, one); posts.setMatrixAt(i, m); shades.setMatrixAt(i, m);
      m.compose(at.set(x, 5.4, z + 0.25), q, one); lamps.setMatrixAt(i, m);
      c.copy(K.red); if (i >= AT_DEPARTURE) c.lerp(K.glass, t); lamps.setColorAt(i, c);
    }
    posts.instanceMatrix.needsUpdate = lamps.instanceMatrix.needsUpdate = shades.instanceMatrix.needsUpdate = true; lamps.instanceColor.needsUpdate = true;
  };
  for (const im of [posts, lamps, shades]) im.frustumCulled = false;
  update(0, false);
  g.position.x = FIELD_X; g.visible = false;
  return { g, update };
}

/* ---------- the world ---------- */
/**
 * State handed to `render`:
 *   t       0..1, the half minute from 7:19:32 to about 7:20 (order, not measured time)
 *   mode    'was' | 'consent' | 'etcs'
 *   cam     { p:[x,y,z], l:[x,y,z], f: fov, sx, sy } sx/sy move the picture by a share of the screen
 *   sight   0..1 the line of sight of the second driver;  points 0..1 the mark on the damaged points
 *   placed  0..1 how far the chosen condition has been put in place
 *   field   null or 0..1 (177 signals instead of the place)
 */
export async function createWorld(canvas) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(PAPER);
  const scene = new Scene(); scene.fog = new Fog(PAPER, 150, 560);
  const camera = new PerspectiveCamera(40, 1, 0.5, 900);
  const place = new Group(); scene.add(place);
  place.add(await buildPlace());

  const a = makeTrain(cityElefantCar, 3, onPlatformPath, 1), b = makeTrain(regioFoxCar, 3, (s) => along(s), -1);
  place.add(a.g, b.g);
  let twin = null; // the same train once more: what it might have done instead, only ever an outline
  const other = () => { if (!twin) { twin = makeTrain(cityElefantCar, 3, onPlatformPath, 1); twin.setGhost(true); place.add(twin.g); } return twin; };

  const sx = PX + 2.9, sz = Z0 - SIGNAL_S;
  const signal = new Group(); signal.position.set(sx, 0, sz); signal.add(buildSignal()); place.add(signal);
  const lamp = new Mesh(disc(0.36), new MeshBasicMaterial({ color: RED, side: DoubleSide, fog: false })); lamp.position.set(0, 5.2, 0.26);
  const halo = new Mesh(disc(0.95), new MeshBasicMaterial({ color: RED, side: DoubleSide, transparent: true, opacity: 0.22, depthWrite: false, fog: false })); halo.position.set(0, 5.2, 0.28);
  signal.add(lamp, halo);

  const trail = band(onPlatformPath, SIGNAL_S, A_END, 2.7, RED, 0.24); place.add(trail.m);
  // The line between the two trains. It ends at the corner house until the second train has come round the curve.
  const line = new Soup(); for (let d = 1; d < 260; d += 5) line.quad(new Vector3(d, 0, -0.55), new Vector3(d + 3, 0, -0.55), new Vector3(d + 3, 0, 0.55), new Vector3(d, 0, 0.55), K.ink, true);
  const sight = line.build().children[0]; sight.frustumCulled = false; place.add(sight);
  const end = new Soup(); end.box(0, -1.6, 0, 0.8, 3.2, 6.5, K.ink); const stopMark = end.build(1); place.add(stopMark);

  const pm = onPlatformPath(POINTS_S - 6);
  // The points: a ring round them, and the two blades, which the train pushes out of line
  const mark = new Group(), ring = new Soup(); for (let k = 0; k < 48; k++) { const V = (i, r) => new Vector3(Math.cos((i / 48) * 6.2832) * r, 0.34, Math.sin((i / 48) * 6.2832) * r); ring.quad(V(k, 4.6), V(k + 1, 4.6), V(k + 1, 4), V(k, 4), K.red, true); }
  mark.add(ring.build().children[0]); mark.position.set(pm.x, 0, pm.z); place.add(mark);
  const blades = [-1, 1].map((d) => { const S = new Soup(); S.quad(new Vector3(-0.14, 0.36, 0), new Vector3(0.14, 0.36, 0), new Vector3(0.1, 0.36, -7), new Vector3(-0.1, 0.36, -7), K.ink, true); const m = S.build().children[0]; const q = onPlatformPath(POINTS_S - 9), e = onPlatformPath(POINTS_S - 2), yaw = Math.atan2(-(e.x - q.x), -(e.z - q.z)); m.position.set(q.x + Math.cos(yaw) * d * 0.75, -0.12, q.z - Math.sin(yaw) * d * 0.75); m.rotation.y = yaw; m.userData = { d, yaw }; place.add(m); return m; });

  // ETCS: plates in the track and a box on the train. The second person, on the platform.
  const kit = new Soup(); for (let k = 0; k < 4; k++) { const p = onPlatformPath(SIGNAL_S - 1.6 - k * 2.2); kit.box(p.x, 0.2, p.z, 1.1, 0.26, 1.2, K.white); }
  const etcsTrack = kit.build(1); place.add(etcsTrack);
  const box = new Soup(); box.box(-3.6, 4.72, 0, 2.4, 0.75, 1.6, K.white); const etcsTrain = box.build(1); a.cars[0].g.add(etcsTrain);
  // A railway worker in a light vest: legs, coat, arms, head and cap
  const man = new Soup(), F = 0.55; // F: the top of the platform
  for (const d of [-0.11, 0.11]) man.turned(0.02, d, [[F, 0.1], [F + 0.08, 0.1], [F + 0.45, 0.085], [F + 0.86, 0.105]], K.ink);
  man.turned(0, 0, [[F + 0.72, 0.2], [F + 0.95, 0.2], [F + 1.2, 0.23], [F + 1.4, 0.24], [F + 1.5, 0.12]], K.white, { flat: 1.15, seg: 12 });
  man.turned(0, 0, [[F + 0.98, 0.222], [F + 1.05, 0.228]], K.ink, { flat: 1.15, seg: 12 });
  for (const d of [-0.32, 0.32]) man.turned(0, d, [[F + 0.72, 0.05, -0.06], [F + 1.05, 0.06, -0.02], [F + 1.42, 0.075]], K.ink, { seg: 8 });
  man.turned(0, 0, [[F + 1.48, 0.06], [F + 1.56, 0.07], [F + 1.6, 0.115], [F + 1.7, 0.13], [F + 1.78, 0.125]], K.grey);
  man.turned(-0.02, 0, [[F + 1.74, 0.16], [F + 1.78, 0.15], [F + 1.9, 0.13]], K.ink);
  const person = man.build(1), pz = Z0 - A_START + 5; person.scale.setScalar(1.15); person.position.set(PX + 2.6, 0, pz); place.add(person);

  // What the contact leaves: a few bent sheets low between the two fronts, as in the photographs
  const bent = new Soup(), cz = Z0 - CONTACT;
  for (const [u, y, w, h, r] of [[-0.35, 0.35, 0.9, 1.3, 0.5], [0.3, 0.2, 1.2, 0.8, -0.35], [0.05, 1.3, 0.5, 0.9, 0.25]]) {
    const V = (i, j) => new Vector3(LX + 1.25 + 0.12 * j, y + j * h + i * r, cz - u - i * w);
    const c = [V(-0.5, 0), V(0.5, 0), V(0.35, 1), V(-0.3, 1)]; bent.quad(...c, K.white); c.forEach((p, i) => bent.line(p, c[(i + 1) % 4]));
  }
  const sheets = bent.build(1); place.add(sheets);

  let field = null; // the 177 signals: built when that part of the page comes near
  const prepareField = () => { if (!field) { field = buildField(); scene.add(field.g); } return field; };

  let W = 1, H = 1;
  const anchors = {
    signal: new Vector3(sx, 7, sz), a: new Vector3(), b: new Vector3(), sight: new Vector3(), street: new Vector3(LX + 34, LOW, Z0 - CONTACT - 3), tunnel: v3(along(PORTAL, -4), 12),
    points: new Vector3(pm.x + 4.3, 0.4, pm.z), contact: new Vector3(LX, 5, Z0 - CONTACT), platform: new Vector3(3.5, 0.6, 52), person: new Vector3(PX + 2.6, 3.4, pz), kit: v3(onPlatformPath(SIGNAL_S - 3), 0.4), kitTrain: new Vector3(), stay: new Vector3(), leave: new Vector3(), house: new Vector3(27, 11, -112),
  };

  /** How far each train is along its path at `t`. Shapes chosen for the picture; the real speeds are not known. */
  function positions(t, mode) {
    let sa = mix(A_START, A_END, t ** 1.2), sb = mix(B_START, CONTACT, t);
    if (mode === 'etcs') { sa = A_START + 7 * (1 - (1 - part(t, 0, 0.22)) ** 2); sb = B_START - t * 300; }
    // 'consent': nobody knows, so both trains run as outlines, and a third outline stays at the platform (see render)
    return { sa, sb };
  }

  /** From the second train towards the first: where the view ends (t = 1: at the other train). */
  function view(p, n) {
    let t = 1;
    const dx = n.x - p.x, dz = n.z - p.z;
    CORNER_HOUSE.forEach(([x1, z1], i) => {
      const [x2, z2] = CORNER_HOUSE[(i + 1) % 4], ex = x2 - x1, ez = z2 - z1, d = dx * ez - dz * ex;
      if (Math.abs(d) < 1e-6) return;
      const a = ((x1 - p.x) * ez - (z1 - p.z) * ex) / d, b = ((x1 - p.x) * dz - (z1 - p.z) * dx) / d;
      if (a > 0 && a < t && b >= 0 && b <= 1) t = a;
    });
    return { t, far: Math.hypot(dx, dz) * t, x: p.x + dx * t, z: p.z + dz * t };
  }

  /* One place dissolves into the other: `under` is drawn first, then the new one is laid over it as far as `over` says. */
  let veil = null;
  function render(st) {
    if (!st.under) return draw(st);
    if (!veil) {
      const target = new WebGLRenderTarget(1, 1, { samples: 4, type: HalfFloatType }), sheet = new Mesh(new PlaneGeometry(2, 2), new MeshBasicMaterial({ map: target.texture, transparent: true, depthTest: false, fog: false }));
      const own = new Scene(); own.add(sheet); veil = { target, sheet, own, eye: new OrthographicCamera(-1, 1, 1, -1, 0, 1) };
    }
    draw(st.under);
    const { width, height } = renderer.domElement;
    if (veil.target.width !== width || veil.target.height !== height) veil.target.setSize(width, height);
    renderer.setRenderTarget(veil.target); draw(st); renderer.setRenderTarget(null);
    veil.sheet.material.opacity = st.over; renderer.autoClear = false; renderer.render(veil.own, veil.eye); renderer.autoClear = true;
  }
  function draw(st) {
    const inField = st.field != null;
    if (inField) prepareField();
    if (field) field.g.visible = inField;
    place.visible = !inField;
    if (inField) field.update(st.field, W < H);
    else {
      const { sa, sb } = positions(st.t, st.mode);
      const unknown = st.mode === 'consent' && st.t > 0.08;
      a.place(st.mode === 'consent' ? A_START : sa); b.place(sb);
      a.setGhost(unknown || !!st.ghost); b.setGhost(unknown);
      if (unknown) other().place(sa);
      if (twin) twin.g.visible = unknown;
      trail.show(SIGNAL_S, st.mode === 'was' ? sa : 0);
      etcsTrack.visible = etcsTrain.visible = st.mode === 'etcs';
      person.visible = st.mode === 'consent';
      const lift = 1 - (st.placed ?? 1); // put in place from above; the second person walks up along the platform
      etcsTrack.position.y = lift * 5; etcsTrain.position.y = lift * 2.5; person.position.z = pz + lift * 24; anchors.person.z = person.position.z;
      signal.scale.setScalar(st.signal ?? 1); // a little larger from far away, like a sign on a map
      const pushed = st.mode === 'was' ? smooth(part(sa, POINTS_S - 14, POINTS_S - 4)) : 0;
      mark.visible = (st.points ?? 0) > 0.02; mark.scale.setScalar(Math.max(0.01, st.points ?? 0));
      blades.forEach((m) => { m.rotation.y = m.userData.yaw - m.userData.d * 0.16 * pushed; });
      sheets.visible = st.mode === 'was' && st.t >= 1; // not before they touch
      const shown = st.sight ?? 0; sight.visible = shown > 0.01; stopMark.visible = false;
      if (sight.visible) {
        const p = along(sb), v = view(p, onPlatformPath(sa)), yaw = Math.atan2(-(v.z - p.z), v.x - p.x), y = 3.1;
        sight.position.set(p.x, y, p.z); sight.rotation.y = yaw;
        sight.geometry.setDrawRange(0, Math.max(0, Math.ceil((v.far * shown - 1) / 5)) * 6);
        stopMark.visible = v.t < 1 && shown > 0.95; stopMark.position.set(v.x, y, v.z); stopMark.rotation.y = yaw;
        anchors.sight.set(mix(p.x, v.x, 0.5), y, mix(p.z, v.z, 0.5));
      }
      const pa = onPlatformPath(sa - 6), pb = along(sb + 6);
      const ps = onPlatformPath(A_START - 7); anchors.stay.set(ps.x, 5.2, ps.z); { const m = onPlatformPath(Math.max(sa - 42, Math.min(sa - 6, A_START + 14))); anchors.leave.set(m.x, 5.4, m.z); }
      anchors.a.set(pa.x, 5.4, pa.z); const pk = onPlatformPath(sa - 3.6); anchors.kitTrain.set(pk.x, 5.6 + lift * 2.5, pk.z); anchors.b.set(pb.x, 4.9, pb.z);
    }
    const c = st.cam, dx = inField ? FIELD_X : 0;
    camera.fov = c.f; camera.aspect = W / H; camera.position.set(c.p[0] + dx, c.p[1], c.p[2]); camera.lookAt(c.l[0] + dx, c.l[1], c.l[2]);
    scene.fog.near = c.fog?.[0] ?? 150; scene.fog.far = c.fog?.[1] ?? 560;
    camera.setViewOffset(W, H, -(c.sx ?? 0) * W, -(c.sy ?? 0) * H, W, H);
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
  }
  const tmp = new Vector3();
  return {
    render, prepareField,
    resize(w, h, dpr) { if (w === W && h === H) return; W = w; H = h; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); },
    /** Where an anchor is on screen, in px, or null when it is behind the camera. */
    where(name) { tmp.copy(anchors[name]).project(camera); return tmp.z > 1 ? null : { x: (tmp.x * 0.5 + 0.5) * W, y: (-tmp.y * 0.5 + 0.5) * H }; },
    dispose() { veil?.target.dispose(); renderer.dispose(); },
  };
}

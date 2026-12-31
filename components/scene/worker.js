// The drawing in its own thread: three.js is read, the place is built and every picture is drawn here, so that the page
// keeps answering the visitor. Messages: { canvas } once, { prepare } when the 177 signals come near, { draw } per picture.
import { createWorld } from './world.js';

let world = null;
self.onmessage = async ({ data }) => {
  if (data.canvas) {
    try { world = await createWorld(data.canvas); self.postMessage({ ready: true }); } catch { self.postMessage({ failed: true }); }
  } else if (data.prepare) world?.prepareField();
  else if (data.draw && world) {
    const { state, w, h, dpr, names } = data.draw;
    world.resize(w, h, dpr); world.render(state);
    self.postMessage({ places: names.map((name) => world.where(name)) });
  }
};

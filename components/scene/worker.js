// The drawing in its own thread: three.js is read, the place is built and every picture is drawn here, so that the page
// keeps answering the visitor. Each finished picture is sent to the page, which puts it on the screen together with its labels.
// Messages: { start } once, { prepare } when the 177 signals come near, { draw } per picture.
import { createWorld } from './world.js';

let world = null, canvas = null;
self.onmessage = async ({ data }) => {
  if (data.start) {
    try { canvas = new OffscreenCanvas(1, 1); world = await createWorld(canvas); self.postMessage({ ready: true }); } catch { self.postMessage({ failed: true }); }
  } else if (data.prepare) world?.prepareField();
  else if (data.draw && world) {
    const { state, w, h, dpr, names } = data.draw;
    world.resize(w, h, dpr); world.render(state);
    const picture = canvas.transferToImageBitmap();
    self.postMessage({ picture, places: names.map((name) => world.where(name)) }, [picture]);
  }
};

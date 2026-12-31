/** Where a label belongs on the screen, in px; null when it is behind the camera. */
export type Place = { x: number; y: number } | null;
export type Draw = { state: object; w: number; h: number; dpr: number; names: string[] };
/** A finished picture and the places in it. It has to be used at once: the next one may be drawn over it. */
export type Drawn = { picture: ImageBitmap | HTMLCanvasElement; places: Place[] };
export type Engine = { draw: (d: Draw, show: (r: Drawn) => void) => void; prepare: () => void; stop: () => void };

/** Draws in a worker where the browser can do that; rejects when it can't. */
function inWorker(): Promise<Engine> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.js', import.meta.url));
    let show: (r: Drawn) => void = () => {};
    worker.onerror = () => { worker.terminate(); reject(new Error('worker')); };
    worker.onmessage = ({ data }) => {
      if (data.failed) { worker.terminate(); reject(new Error('no WebGL in the worker')); }
      else if (data.picture) { show(data); data.picture.close(); }
      else if (data.ready) resolve({
        draw: (d, then) => { show = then; worker.postMessage({ draw: d }); },
        prepare: () => worker.postMessage({ prepare: true }),
        stop: () => worker.terminate(),
      });
    };
    worker.postMessage({ start: true });
  });
}

/** Older browsers draw on the page's own thread, in small steps. */
export async function startEngine(): Promise<Engine> {
  if (typeof OffscreenCanvas !== 'undefined' && typeof Worker !== 'undefined') {
    try { return await inWorker(); } catch { /* on this thread, then */ }
  }
  const { createWorld } = await import('./world.js');
  const picture = document.createElement('canvas'), world = await createWorld(picture);
  return {
    draw: ({ state, w, h, dpr, names }, show) => { world.resize(w, h, dpr); world.render(state); show({ picture, places: names.map((n) => world.where(n)) }); },
    prepare: () => { world.prepareField(); },
    stop: () => world.dispose(),
  };
}

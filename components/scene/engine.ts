/** Where a label belongs on the screen, in px; null when it is behind the camera. */
export type Place = { x: number; y: number } | null;
export type Draw = { state: object; w: number; h: number; dpr: number; names: string[] };
export type Engine = { draw: (d: Draw) => Promise<Place[]>; prepare: () => void; stop: () => void };

/** Draws in a worker where the browser can hand it the canvas; rejects when it can't. */
function inWorker(canvas: HTMLCanvasElement): Promise<Engine> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./worker.js', import.meta.url));
    let answer: (p: Place[]) => void = () => {};
    worker.onerror = () => { worker.terminate(); reject(new Error('worker')); };
    worker.onmessage = ({ data }) => {
      if (data.failed) { worker.terminate(); reject(new Error('no WebGL in the worker')); }
      else if (data.places) answer(data.places);
      else if (data.ready) resolve({
        draw: (d) => new Promise((done) => { answer = done; worker.postMessage({ draw: d }); }),
        prepare: () => worker.postMessage({ prepare: true }),
        stop: () => worker.terminate(),
      });
    };
    const off = canvas.transferControlToOffscreen();
    worker.postMessage({ canvas: off }, [off]);
  });
}

/** The drawing on `canvas`. Older browsers draw on the page's own thread, in small steps. */
export async function startEngine(canvas: HTMLCanvasElement): Promise<Engine> {
  if ('transferControlToOffscreen' in canvas && typeof Worker !== 'undefined') {
    try { return await inWorker(canvas); } catch { // a canvas that was handed over can't be used again
      const fresh = canvas.cloneNode() as HTMLCanvasElement; canvas.replaceWith(fresh); canvas = fresh;
    }
  }
  const { createWorld } = await import('./world.js');
  const world = await createWorld(canvas);
  return {
    draw: async ({ state, w, h, dpr, names }) => { world.resize(w, h, dpr); world.render(state); return names.map((n) => world.where(n)); },
    prepare: () => { world.prepareField(); },
    stop: () => world.dispose(),
  };
}

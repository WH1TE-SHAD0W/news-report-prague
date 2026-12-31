/** Starts and ends slowly; 0..1. */
export const smooth = (t) => { const v = Math.min(1, Math.max(0, t)); return v * v * (3 - 2 * v); };

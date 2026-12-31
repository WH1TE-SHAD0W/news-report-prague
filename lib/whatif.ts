/** What the visitor has set in "What would have stopped it?". Written by WhatIf, read by Stage. */
export type Mode = 'was' | 'consent' | 'etcs';
export const whatif: { mode: Mode; t: number; placed: number } = { mode: 'was', t: 0, placed: 1 };
export const setWhatif = (change: Partial<typeof whatif>) => { Object.assign(whatif, change); };

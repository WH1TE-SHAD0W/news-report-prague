import { sourceNumber, STANDING, type Standing as Kind } from '@/lib/content';

/** How sure a statement is: a mark whose shape differs, the word, and the way to its sources. */
export function Standing({ kind, src = [] }: { kind: Kind; src?: number[] }) {
  const numbers = src.map(sourceNumber).sort((a, b) => a - b);
  const inner = (
    <>
      <span className={`mark mark--${kind}`} aria-hidden="true" />
      {STANDING[kind]}
      {src.length > 0 && <sup aria-hidden="true">{numbers.join(' ')}</sup>}
    </>
  );
  if (!src.length) return <span className="standing">{inner}</span>;
  return <a className="standing" href={`#source-${src[0]}`} aria-label={`${STANDING[kind]}. Source ${numbers.join(' and ')}`}>{inner}</a>;
}

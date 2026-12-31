import { sourceNumber, SOURCES_WORD, STANDING, type Standing as Kind } from '@/lib/content';

/** How sure a statement is: a mark whose shape differs, the word, and the way to its sources. Its name is what can be seen, then "sources": who steers by voice says what is there. */
export function Standing({ kind, src = [] }: { kind: Kind; src?: number[] }) {
  const numbers = src.map(sourceNumber).sort((a, b) => a - b);
  const inner = (
    <>
      <span className={`mark mark--${kind}`} aria-hidden="true" />
      {STANDING[kind]}
      {src.length > 0 && <> <sup>{numbers.join(' ')}</sup><span className="sr">, {SOURCES_WORD}</span></>}
    </>
  );
  if (!src.length) return <span className="standing">{inner}</span>;
  return <a className="standing" href={`#source-${src[0]}`}>{inner}</a>;
}

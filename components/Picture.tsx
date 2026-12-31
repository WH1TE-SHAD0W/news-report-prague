type Props = { name: string; tall?: string; alt: string; w: number; h: number; widths: number[]; sizes: string; className?: string; eager?: boolean };

const set = (name: string, widths: number[], type: string) => widths.map((x) => `/media/${name}-${x}.${type} ${x}w`).join(', ');

/** A photo in two formats and several widths. `tall` is another crop of the same photo for upright screens. */
export function Picture({ name, tall, alt, w, h, widths, sizes, className, eager }: Props) {
  return (
    <picture className={className}>
      {tall && <source media="(max-aspect-ratio: 9/10)" type="image/avif" srcSet={`/media/${tall}-720.avif`} width={720} height={900} />}
      {tall && <source media="(max-aspect-ratio: 9/10)" type="image/webp" srcSet={`/media/${tall}-720.webp`} width={720} height={900} />}
      <source type="image/avif" srcSet={set(name, widths, 'avif')} sizes={sizes} />
      <img src={`/media/${name}-${widths[widths.length - 1]}.webp`} srcSet={set(name, widths, 'webp')} sizes={sizes} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}

/** One moment of the drawing as a picture, for a page that doesn't move. Made by scripts/stills.mjs. */
export function Still({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return (
    <picture className="still">
      <source media="(max-aspect-ratio: 9/10)" srcSet={`/stills/${name}-tall.webp`} width={780} height={1000} />
      <img src={`/stills/${name}-wide.webp`} alt={alt} width={1440} height={810} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  );
}

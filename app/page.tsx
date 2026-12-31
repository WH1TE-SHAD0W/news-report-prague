import { Fragment, type CSSProperties } from 'react';
import { beat, EARLY, shift, SPAN, type Act } from '@/components/beats';
import { Clock } from '@/components/Clock';
import { Helpers } from '@/components/Helpers';
import { Picture, Still } from '@/components/Picture';
import { Stage } from '@/components/Stage';
import { Standing } from '@/components/Standing';
import { WhatIf } from '@/components/WhatIf';
import { AFTER, CRASH, EARLIER, FIELD, FOOTER, GAP, HERO, OPEN, SITE, SOURCES, SOURCE_KINDS, sourceNumber, SUMMARY, SUMMARY_MORE, WHATIF, type Note } from '@/lib/content';

const data = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: SITE.title,
  description: SITE.description,
  author: { '@type': 'Person', name: SITE.author },
  dateModified: SITE.modified,
  mainEntityOfPage: `${SITE.url}/`,
  image: `${SITE.url}/media/preview.jpg`,
  inLanguage: 'en',
  about: { '@type': 'Event', name: 'Prague train collision', startDate: '2026-11-17', location: { '@type': 'Place', name: 'Seifertova Street, Prague, Czechia' } },
  citation: SOURCES.flatMap((s) => (s.url ? [s.url] : [])),
};

function Person({ look }: { look: string }) {
  return <li className={`person person--${look}`} aria-hidden="true"><svg viewBox="0 0 20 44"><circle cx="10" cy="6" r="5" /><path d="M2 14h16v15h-3v14H5V29H2z" /></svg></li>;
}

/** What a part of the story shows: a still picture of the same moment, and over it the canvas for the drawing, clear until something is drawn. */
function Drawing({ name, of, at }: { name: string; of: Act; at: number }) {
  return (
    <>
      <picture className="wait" data-first={name} style={{ '--shift': shift(of, at) } as CSSProperties} suppressHydrationWarning>
        <source media="(max-aspect-ratio: 9/10)" srcSet={`/stills/${name}-tall.webp`} suppressHydrationWarning />
        <img src={`/stills/${name}-wide.webp`} alt="" decoding="sync" loading={name === 'first' ? 'eager' : 'lazy'} suppressHydrationWarning />
      </picture>
      <canvas className="drawing" aria-hidden="true" />
    </>
  );
}
const act = (name: Act) => ({ 'data-act': name, 'data-span': SPAN[name] });

/** A list the reader opens: facts that would make the story longer without changing it. */
function More({ label, items }: { label: string; items: Note[] }) {
  return (
    <details>
      <summary>{label}</summary>
      <ul className="notes">{items.map((i) => <li key={i.text}><Standing kind={i.standing} src={i.src} /><p>{i.text}</p></li>)}</ul>
    </details>
  );
}

export default function Page() {
  const { photo } = CRASH, { goal } = FOOTER;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <main>
        {/* About half a minute, on the scroll */}
        <section className="act act--crash" {...act('crash')} suppressHydrationWarning id="story" aria-label={CRASH.heading}>
          <span id="timeline" className="anchor" />
          <div className="pin">
            <Drawing name="first" of="crash" at={0} />
            <Stage />
            <span className="scale live-only">{HERO.note}</span>
            <header className="hero on" {...beat('crash', 0)} suppressHydrationWarning>
              <h1>{HERO.heading.map((line) => <span key={line}>{line} </span>)}</h1>
              <Still name="crash-0" alt={HERO.alt} />
              <div className="hero__foot">
                <p>{HERO.deck}</p>
                <p className="hero__by">{HERO.by}</p>
                <p className="hero__scroll" aria-hidden="true">{HERO.scroll}</p>
              </div>
            </header>
            <Clock />
            <h2 className="still-only">{CRASH.heading}</h2>
            <figure className="handover">
              <Picture name={photo.name} alt={photo.alt} w={photo.w} h={photo.h} widths={[1024]} sizes="100vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
            <ol className="beats">
              {CRASH.beats.map((b) => (
                <li key={b.at} {...beat('crash', b.at)} suppressHydrationWarning data-clock={b.clock === 'before' ? undefined : b.clock} data-labels={b.labels.join(' ') || undefined}>
                  {b.alt && <Still name={`crash-${b.at}`} alt={b.alt} />}
                  <div className="plate"><Standing kind={b.standing} src={b.src} /><p>{b.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* What was left */}
        <section className="after" aria-labelledby="after">
          <div className="look">
            <div className="look__way">
              <figure>
                <video poster="/media/look.webp" src="/media/look.mp4" width={360} height={640} muted playsInline preload="none" controls aria-label={AFTER.look.alt} />
                <figcaption><span>{AFTER.look.caption}</span><p>{AFTER.look.text} <span className="live-only">{AFTER.look.scroll}</span></p></figcaption>
              </figure>
            </div>
            <div className="hurt">
              <h2 id="after">{AFTER.heading}</h2>
              <div className="people">
                {AFTER.groups.map((g) => (
                  <div key={g.look} className={`group group--${g.look}`}>
                    <ul aria-hidden="true">{Array.from({ length: g.n }, (_, i) => <Person key={i} look={g.look} />)}</ul>
                    <h3>{g.n} {g.label}</h3>
                    {g.note && <p>{g.note}</p>}
                  </div>
                ))}
              </div>
              <p className="line">{AFTER.people} <Standing kind="confirmed" src={AFTER.src} /></p>
            </div>
          </div>
          <figure className="strip" tabIndex={0} aria-label={AFTER.rescue.region}>
            <Picture name={AFTER.rescue.name} alt={AFTER.rescue.alt} w={AFTER.rescue.w} h={AFTER.rescue.h} widths={[720, 1240]} sizes="max(100vw, 720px)" />
            <figcaption>{AFTER.rescue.caption}</figcaption>
          </figure>
          <div className="wrap">
            <p className="line">{AFTER.later} <Standing kind="confirmed" src={AFTER.laterSrc} /></p>
            <blockquote>
              <p>“{AFTER.quote.text}”</p>
              <footer>{AFTER.quote.by} <Standing kind="quote" src={AFTER.quote.src} /></footer>
            </blockquote>
          </div>
        </section>

        {/* One condition in place */}
        <section className="act act--whatif" {...act('whatif')} id="cause" aria-labelledby="whatif">
          <div className="pin">
            <Drawing name="wait-whatif-0" of="whatif" at={0} />
            <h2 id="whatif">{WHATIF.heading}</h2>
            <WhatIf />
            <div className="no-js">
              <p>{WHATIF.etcs.text} <Standing kind="confirmed" src={WHATIF.etcs.src} /></p>
              {WHATIF.options.map((o) => (
                <figure key={o.id}>
                  <Still name={`whatif-${o.id}-1`} alt={o.alt} />
                  <figcaption className="plate"><Standing kind={o.standing} src={o.src} /><h3>{o.name}</h3><p>{o.steps.slice(1).map(([, t]) => t).join(' ')} {o.text}</p></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Where the system ends */}
        <section className="gap" aria-labelledby="gap">
          <div className="wrap">
            <h2 id="gap">{GAP.heading}</h2>
            <div className="way">
              {[GAP.here, GAP.there].map((p, i) => (
                <figure key={p.name} className={i ? 'way__there' : 'way__here'}>
                  <Picture name={p.name} alt={p.alt} w={p.w} h={p.h} widths={i ? [640, 1280] : [640, 1024]} sizes="(max-aspect-ratio: 9/10) 80vw, 45vw" />
                  <figcaption><span className="caption">{p.caption}</span><h3>{p.title}</h3><p>{p.text}</p></figcaption>
                </figure>
              ))}
            </div>
            <Standing kind="confirmed" src={GAP.src} />
          </div>
        </section>

        {/* 177 signals, then a line without any, and back to the one at platform 7: the story ends where it began */}
        <section className="act act--field" {...act('field')} suppressHydrationWarning aria-labelledby="field">
          <div className="pin">
            <Drawing name="wait-field-1" of="field" at={1} />
            <span className="scale live-only">{HERO.note}</span>
            <h2 id="field">{FIELD.heading}</h2>
            <ol className="beats">
              {FIELD.beats.map((b) => (
                <li key={b.at} {...beat('field', b.at)} suppressHydrationWarning>
                  <Still name={`field-${b.at}`} alt={b.alt} />
                  <div className="plate"><Standing kind={b.standing} src={b.src} /><p>{b.text}</p></div>
                </li>
              ))}
              <li {...beat('field', 5)} suppressHydrationWarning className="last">
                <Still name="end" alt={OPEN.alt} />
                <div className="plate plate--end">
                  <Standing kind="unknown" src={OPEN.src} />
                  <h2 id="open">{OPEN.heading}</h2>
                  <p>{OPEN.text}</p>
                  <p>{OPEN.tests}</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
      </main>
      <script dangerouslySetInnerHTML={{ __html: EARLY }} />

      <footer className="foot" aria-labelledby="background">
        <div className="wrap">
          <h2 id="background">{FOOTER.heading}</h2>
          <p className="foot__note">{FOOTER.note}</p>

          <h3>{FOOTER.groups.crash}</h3>
          <More {...AFTER.more} />
          <details className="films">
            <summary>{AFTER.films.label}</summary>
            <p>{AFTER.films.note}</p>
            <div>
              {AFTER.films.items.map((f) => (
                <figure key={f.name} style={{ width: f.show }}>
                  <video src={`/media/${f.name}.mp4`} poster={`/media/${f.name}.webp`} width={f.w} height={f.h} controls muted playsInline preload="none" aria-label={f.alt} />
                  <figcaption><span>{f.label}</span><p>{f.caption}</p></figcaption>
                </figure>
              ))}
            </div>
          </details>

          <h3>{FOOTER.groups.signals}</h3>
          <More {...EARLIER.more} />
          <details>
            <summary>{goal.label}</summary>
            <p>{goal.text}</p>
            <div className="bar" style={{ '--share': 1 } as CSSProperties}><span>{goal.fromLabel}</span></div>
            <div className="bar" style={{ '--share': goal.to / goal.from } as CSSProperties}><span>{goal.toLabel}</span></div>
            <Standing kind={goal.standing} src={goal.src} />
          </details>

          <h3>{FOOTER.groups.others}</h3>
          <details id="comparisons" className="earlier">
            <summary>{EARLIER.heading}</summary>
            <p>{EARLIER.text}</p>
            <Standing kind={EARLIER.standing} src={EARLIER.src} />
            <table>
              <thead className="sr"><tr>{EARLIER.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>
                {EARLIER.rows.map((r) => (
                  <tr key={r.iso}>
                    <td><time dateTime={r.iso}>{r.date}</time></td>
                    <th scope="row">{r.src.length ? <a href={`#source-${r.src[0]}`}>{r.place}</a> : r.place}{r.note && <small>{r.note}</small>}</th>
                    <td>{r.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="notes">{EARLIER.voices.map((v) => <li key={v.text}><Standing kind={v.standing} src={v.src} /><p>{v.text}</p></li>)}</ul>
          </details>
          <details className="spain">
            <summary>{EARLIER.spain.heading}</summary>
            <p>{EARLIER.spain.text}</p>
            <ul>
              {EARLIER.spain.rows.map((r) => (
                <li key={r.what}>
                  <span>{r.date}</span>
                  <div><b>{r.what}</b>{r.result && <>, {r.result}</>}<p>{r.note}</p></div>
                  <Standing kind="reported" src={r.src} />
                </li>
              ))}
            </ul>
            <p className="spain__opinion">{EARLIER.spain.opinion}</p>
          </details>

          <h3>{FOOTER.groups.place}</h3>
          <details>
            <summary>{FOOTER.history.label}</summary>
            <p>{FOOTER.history.station}</p>
            <Standing kind="confirmed" src={FOOTER.history.src} />
            <figure>
              <Picture name={FOOTER.place.name} alt={FOOTER.place.alt} w={FOOTER.place.w} h={FOOTER.place.h} widths={[640, 1130]} sizes="(max-width: 720px) 90vw, 640px" />
              <figcaption>{FOOTER.place.caption} <Standing kind="confirmed" src={FOOTER.place.src} /></figcaption>
            </figure>
            <figure>
              <Picture name={FOOTER.points.name} alt={FOOTER.points.alt} w={FOOTER.points.w} h={FOOTER.points.h} widths={[640, 1390]} sizes="(max-width: 720px) 90vw, 640px" />
              <figcaption>{FOOTER.points.caption}</figcaption>
            </figure>
          </details>

          <h3>{FOOTER.groups.page}</h3>
          <details>
            <summary>{FOOTER.drawingLabel}</summary>
            {FOOTER.drawing.map((p) => <p key={p}>{p}</p>)}
          </details>
          <details>
            <summary>{FOOTER.textLabel}</summary>
            <div data-plain-summary="">{SUMMARY.map((p) => <p key={p}>{p}</p>)}</div>
            {SUMMARY_MORE.map((p) => <p key={p}>{p}</p>)}
          </details>
          <details className="sources" id="sources">
            <summary>{FOOTER.sourcesLabel} ({SOURCES.length})</summary>
            <p>{FOOTER.sourcesNote}</p>
            {(['official', 'media'] as const).map((kind) => (
              <div key={kind}>
                <h4>{SOURCE_KINDS[kind]}</h4>
                <ul>
                  {SOURCES.filter((s) => s.kind === kind).map((s) => (
                    <li key={s.n} id={`source-${s.n}`}>
                      <span className="sources__n">{sourceNumber(s.n)}</span>
                      <span>{s.url ? <a href={s.url} rel="noopener">{s.who}</a> : <b>{s.who}</b>}{s.when && `, ${s.when}`}. {s.what}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </details>

          <a className="button" href={SITE.video.url} rel="noopener">{SITE.video.label}</a>
          <p>{FOOTER.credit}</p>
          <p>{FOOTER.toolsLabel} {FOOTER.tools.map((t, i) => <Fragment key={t.name}><span className="together"><a href={t.url} rel="noopener">{t.name}</a>{i < FOOTER.tools.length - 1 ? ',' : '.'}</span> </Fragment>)}</p>
        </div>
      </footer>
      <Helpers />
    </>
  );
}

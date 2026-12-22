import Link from '@/components/Link';
import Img from './Img';
import { rich } from '@/lib/rich';
import { imageAlt } from '@/data/images';
import { IconArrow } from './Icons';
import { topicLinks } from '@/data/links';

export function Faq({ items, open = false }) {
  return (
    <div className="gv-faq">
      {items.map((it) => (
        <details key={it.q} className="gv-faq-item" open={open || undefined}>
          <summary><span>{it.q}</span></summary>
          <p>{rich(it.a)}</p>
        </details>
      ))}
    </div>
  );
}

export function Steps({ items }) {
  return (
    <ol className="gv-steps">
      {items.map((s, i) => (
        <li key={s.title} className="gv-step">
          <span className="gv-step-n" aria-hidden="true">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{rich(s.body)}</p>
        </li>
      ))}
    </ol>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="gv-table-wrap" tabIndex={0} role="region" aria-label={caption || 'Tabelle'}>
      <table className="gv-table">
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{rich(c)}</th> : <td key={j}>{rich(c)}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Cards({ items, cols = 3 }) {
  return (
    <div className={`gv-cards gv-cards--${cols}`}>
      {items.map((c) => (
        <article key={c.title} className="gv-card">
          <h3>{c.title}</h3>
          <p>{rich(c.body)}</p>
          {c.href && <Link className="gv-card-link" href={c.href}>{c.linkText} <IconArrow width={16} height={16} /></Link>}
        </article>
      ))}
    </div>
  );
}

export function Logos({ items, label }) {
  return (
    <ul className="gv-logos" aria-label={label || 'Senderlogos'}>
      {items.map((n) => <li key={n}><Img name={n} alt={imageAlt[n]} sizes="110px" /></li>)}
    </ul>
  );
}

export function Posters({ items, label }) {
  return (
    <div className="gv-marquee" role="group" aria-label={label || 'Filmplakate als Beispiele für Filme und Serien'}>
      <div className="gv-marquee-track">
        {items.map((n) => <Img key={n} name={n} alt={imageAlt[n]} />)}
        {items.map((n) => <img key={'d' + n} src={`/img/${n}.webp`} width="140" height="210" alt="" aria-hidden="true" loading="lazy" decoding="async" />)}
      </div>
    </div>
  );
}

export function Figs({ items }) {
  return (
    <div className={`gv-figs gv-figs--${items.length}`}>
      {items.map((f) => <figure key={f.name} className="gv-figure"><Img name={f.name} alt={imageAlt[f.name]} sizes="(max-width: 800px) 92vw, 380px" />{f.caption && <figcaption>{f.caption}</figcaption>}</figure>)}
    </div>
  );
}

// eagerFirst: on pages without a hero image, an image among the first blocks is the LCP element: load it eagerly with high priority (one per page).
export function Blocks({ blocks, eagerFirst = false }) {
  const first = blocks.findIndex((b) => b.t === 'img');
  const eagerAt = eagerFirst && first > -1 && first <= 3 ? first : -1;
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h2': return <h2 key={i}>{rich(b.x)}</h2>;
      case 'h3': return <h3 key={i}>{rich(b.x)}</h3>;
      case 'p': return <p key={i}>{rich(b.x)}</p>;
      case 'ul': return <ul key={i} className="gv-list">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ul>;
      case 'ol': return <ol key={i} className="gv-list gv-list--num">{b.items.map((t, j) => <li key={j}>{rich(t)}</li>)}</ol>;
      case 'note': return <aside key={i} className="gv-note">{rich(b.x)}</aside>;
      case 'table': return <Table key={i} head={b.head} rows={b.rows} caption={b.caption} />;
      case 'cards': return <Cards key={i} items={b.items} cols={b.cols} />;
      case 'steps': return <Steps key={i} items={b.items} />;
      case 'faq': return <Faq key={i} items={b.items} open />;
      case 'img': return <figure key={i} className="gv-figure"><Img name={b.name} alt={imageAlt[b.name]} priority={i === eagerAt} />{b.caption && <figcaption>{b.caption}</figcaption>}</figure>;
      case 'related': return <Cards key={i} cols={b.cols || 3} items={b.keys.map((k) => ({ title: topicLinks[k].title, body: topicLinks[k].body, href: topicLinks[k].href, linkText: topicLinks[k].anchor }))} />;
      case 'code': return <pre key={i} className="gv-code" tabIndex={0}><code>{b.x}</code></pre>;
      case 'logos': return <Logos key={i} items={b.items} label={b.label} />;
      case 'posters': return <Posters key={i} items={b.items} label={b.label} />;
      case 'figs': return <Figs key={i} items={b.items} />;
      default: return null;
    }
  });
}

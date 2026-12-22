import Link from '@/components/Link';
import Breadcrumbs from './Breadcrumbs';
import { IconChat, IconArrow } from './Icons';
import { waLink } from '@/config/site';
import { deDate } from '@/lib/format';
import { rich } from '@/lib/rich';

export function PageHead({ crumbs, h1, lead, updated }) {
  return (
    <div className="gv-pagehead">
      <div className="gv-wrap gv-narrow">
        <Breadcrumbs crumbs={crumbs} />
        <h1>{h1}</h1>
        {lead && <p className="gv-lead">{rich(lead)}</p>}
        {updated && <p className="gv-updated">Zuletzt aktualisiert am <time dateTime={updated}>{deDate(updated)}</time></p>}
      </div>
    </div>
  );
}

export function Section({ alt = false, narrow = false, children, className = '', id }) {
  return (
    <section id={id} className={`gv-sec${alt ? ' gv-sec--alt' : ''} ${className}`}>
      <div className={`gv-wrap${narrow ? ' gv-narrow gv-prose' : ''}`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, intro }) {
  return (
    <div className="gv-sechead">
      <h2>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}

export function CtaBand({ title, text, waText, waLabel = 'Auf WhatsApp fragen', href, hrefLabel }) {
  return (
    <section className="gv-sec gv-cta">
      <div className="gv-wrap gv-cta-row">
        <div>
          <h2>{title}</h2>
          <p>{rich(text)}</p>
        </div>
        <div className="gv-cta-actions">
          <a className="gv-btn" href={waLink(waText)} target="_blank" rel="noopener noreferrer"><IconChat width={20} height={20} /> {waLabel}</a>
          {href && <Link className="gv-btn gv-btn--ghost" href={href}>{hrefLabel} <IconArrow width={18} height={18} /></Link>}
        </div>
      </div>
    </section>
  );
}

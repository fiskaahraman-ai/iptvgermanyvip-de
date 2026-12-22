import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table, Cards } from '@/components/Blocks';
import { guides, guidePath } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { imageAlt } from '@/data/images';
import { site } from '@/config/site';
import manifest from '@/data/image-manifest.json';
import { organization, website, webpage, breadcrumb, howTo, article, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

const Fig = ({ name, caption, priority }) => (
  <figure className="gv-figure"><Img name={name} alt={imageAlt[name]} priority={priority} />{caption && <figcaption>{caption}</figcaption>}</figure>
);

// Gemeinsame Ansicht für Geräte- und App-Anleitungen.
export default function GuideView({ g }) {
  const path = guidePath(g);
  const gm = guideMeta[g.key];
  const isApp = g.group === 'app';
  const hub = isApp ? { label: 'IPTV App', href: '/iptv-app/' } : { label: 'Einrichten', href: '/iptv-einrichten/' };
  const crumbs = [{ label: 'Startseite', href: '/' }, hub, { label: g.device, href: path }];
  const ws = manifest[g.image].widths;
  const mainImg = `/img/${g.image}-${ws[ws.length - 1]}.webp`;
  const start = guides.filter((x) => (x.group === 'app') === isApp).findIndex((x) => x.key === g.key);
  const sibs = [1, 2, 3].map((o) => { const list = guides.filter((x) => (x.group === 'app') === isApp); return list[(start + o) % list.length]; }).filter((x, i, a) => x.key !== g.key && a.indexOf(x) === i);
  const data = graph(
    organization(), website(),
    webpage({ path, title: gm.title, description: gm.description, updated: g.updated }),
    breadcrumb(crumbs),
    article({ h1: g.h1, description: gm.description, published: g.published, updated: g.updated }, path, mainImg),
    howTo({ name: g.h1, description: plain(g.lead), image: `${site.url}${mainImg}`, steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })) }),
  );
  const [g1, g2] = g.gallery || [];
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={g.updated} />
      <Section narrow>
        <Fig name={g.image} priority />
        <h2>Das brauchen Sie vorab</h2>
        <ul className="gv-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Section>
      <Section alt narrow>
        <h2>{g.kw}: die Schritte mit den Menünamen</h2>
        {g1 && <Fig {...g1} />}
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>{g.extra.title}</h2>
        <p>{rich(g.extra.intro)}</p>
        <Table head={g.extra.head} rows={g.extra.rows} caption={g.extra.caption} />
        {g2 && <Fig {...g2} />}
        <h2>Wenn ein Schritt nicht klappt</h2>
        <p>Suchen Sie die Nummer des Schritts, an dem Sie hängen. Jede Zeile nennt das Symptom und die Lösung, die am häufigsten hilft.</p>
        <Table head={['Schritt', 'Was Sie sehen', 'Was Sie tun']} rows={g.fails} caption={`Fehlerhilfe für ${g.device}`} />
      </Section>
      <Section alt narrow>
        <h2>Wie es nach dem Einrichten weitergeht</h2>
        <p>{rich(`Nach „${g.kw}“ geht es so weiter: ` + g.related)}</p>
        <h2>{isApp ? 'Weitere Player-Apps im Überblick' : 'Anleitungen für andere Geräte'}</h2>
        <p>{isApp ? 'Eine andere App passt besser, wenn Ihr Gerät sie nicht im Store hat. Diese Anleitungen sind verwandt:' : 'Haben Sie mehrere Geräte im Haus? Diese Anleitungen sind verwandt:'}</p>
        <Cards cols={3} items={sibs.map((x) => ({ title: `${x.kw}: ${x.pickHint}`, body: `Anleitung mit Menünamen, Fehlertabelle und Prüfdatum für ${x.device}.`, href: guidePath(x), linkText: `Zur Anleitung für ${x.device}` }))} />
      </Section>
      <CtaBand title={`Hilfe bei „${g.kw}“?`} text="Senden Sie uns das Modell und den Schritt, an dem Sie hängen. Wir antworten auf Deutsch." waText={`Guten Tag, ich brauche Hilfe bei der Einrichtung auf ${g.device}. Ich bin bei Schritt: `} waLabel="Einrichtungshilfe holen" />
    </>
  );
}

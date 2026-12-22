import { notFound } from 'next/navigation';
import Img from '@/components/Img';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Steps, Table } from '@/components/Blocks';
import { guides, guideByKey } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { imageAlt } from '@/data/images';
import { buildMetadata, organization, website, webpage, breadcrumb, howTo, article, graph } from '@/lib/seo';
import { rich, plain } from '@/lib/rich';

export const dynamicParams = false;
export const generateStaticParams = () => guides.map((g) => ({ device: `iptv-${g.key}` }));
const keyOf = (d) => d.replace(/^iptv-/, '');

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) return {};
  return buildMetadata({ path: `/iptv-einrichten/iptv-${g.key}/`, ...guideMeta[g.key] });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = guideByKey(keyOf(device));
  if (!g) notFound();
  const path = `/iptv-einrichten/iptv-${g.key}/`;
  const gm = guideMeta[g.key];
  const crumbs = [{ label: 'Startseite', href: '/' }, { label: 'Einrichten', href: '/iptv-einrichten/' }, { label: g.device, href: path }];
  const img = `/img/${g.image}-760.webp`;
  const data = graph(
    organization(), website(),
    webpage({ path, title: gm.title, description: gm.description, updated: g.updated }),
    breadcrumb(crumbs),
    article({ h1: g.h1, description: gm.description, published: g.published, updated: g.updated }, path, img),
    howTo({ name: g.h1, description: plain(g.lead), image: `https://www.iptvgermanyvip.de${img}`, steps: g.steps.map((s) => ({ title: s.title, plain: plain(s.body) })) }),
  );
  return (
    <>
      <JsonLd data={data} />
      <PageHead crumbs={crumbs} h1={g.h1} lead={g.lead} updated={g.updated} />
      <Section narrow>
        <figure className="gv-figure"><Img name={g.image} alt={imageAlt[g.image]} priority /></figure>
        <h2>Das brauchen Sie vorab</h2>
        <ul className="gv-list">{g.need.map((n, i) => <li key={i}>{rich(n)}</li>)}</ul>
      </Section>
      <Section alt narrow>
        <h2>{g.kw}: die Schritte mit den Menünamen</h2>
        <Steps items={g.steps} />
      </Section>
      <Section narrow>
        <h2>{g.extra.title}</h2>
        <p>{rich(g.extra.intro)}</p>
        <Table head={g.extra.head} rows={g.extra.rows} caption={g.extra.caption} />
        <h2>Wenn ein Schritt nicht klappt</h2>
        <p>Suchen Sie die Nummer des Schritts, an dem Sie hängen. Jede Zeile nennt das Symptom und die Lösung, die am häufigsten hilft.</p>
        <Table head={['Schritt', 'Was Sie sehen', 'Was Sie tun']} rows={g.fails} caption={`Fehlerhilfe für ${g.device}`} />
        <h2>Wie es nach dem Einrichten weitergeht</h2>
        <p>{rich(`Nach „${g.kw}“ geht es so weiter: ` + g.related)}</p>
      </Section>
      <CtaBand title={`Hilfe bei „${g.kw}“?`} text="Senden Sie uns das Modell und den Schritt, an dem Sie hängen. Wir antworten auf Deutsch." waText={`Guten Tag, ich brauche Hilfe bei der Einrichtung auf ${g.device}. Ich bin bei Schritt: `} waLabel="Einrichtungshilfe holen" />
    </>
  );
}

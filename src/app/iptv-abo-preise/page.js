import Img from '@/components/Img';
import { imageAlt } from '@/data/images';
import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { meta } from '@/data/meta';
import { activePlans, screenOptions, eur, planName, perMonth, included, lowestMonthly } from '@/lib/plans';
import { terms } from '@/config/site';
import { buildMetadata, organization, website, webpage, breadcrumb, product, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.preise);
const crumbs = [{ label: 'Startseite', href: '/' }, { label: 'Preise', href: '/iptv-abo-preise/' }];

export default function Preise() {
  const m = meta.preise;
  const data = graph(organization(), website(), webpage({ path: m.path, title: m.title, description: m.description, updated: m.updated }), breadcrumb(crumbs), product());
  return (
    <>
      <JsonLd data={data} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV Abo Preise: Laufzeit und Geräte wählen"
        lead={`Die IPTV Abo Preise hängen nur von zwei Dingen ab: der Laufzeit (3, 6 oder 12 Monate) und der Zahl der Geräte, die gleichzeitig schauen. Der niedrigste Monatspreis liegt bei ${lowestMonthly()} im 12-Monats-Tarif für ein Gerät. Alle Preise in Euro.`}
        updated={m.updated}
      />
      <Section>
        <SectionHead title="Wie viele Geräte schauen gleichzeitig?" intro="Stellen Sie oben die Zahl der Geräte ein, die Preise in den Karten ändern sich mit. Zwei Geräte kosten das Doppelte eines Geräts abzüglich 10 %, drei Geräte das 2,5-Fache." />
        <PricingCards idPrefix="preise" />
      </Section>
      <Section alt narrow>
        <h2>Alle IPTV Abo Preise auf einen Blick</h2>
        <p>Dieselben Preise noch einmal als Liste, ohne dass Sie etwas umschalten müssen.</p>
        <ul className="gv-list">
          {activePlans.map((p) => (
            <li key={p.id}><strong>{planName(p.months)}</strong> ({perMonth(p.prices[1], p.months)} pro Monat bei einem Gerät): {screenOptions.map((n) => `${n} ${n === 1 ? 'Gerät' : 'Geräte'} ${eur(p.prices[n])}`).join(', ')}.</li>
          ))}
        </ul>
        <figure className="gv-figure"><Img name="iptv-abo-monatspreis-vergleich-balken-diagramm" alt="Balkendiagramm der IPTV Abo Preise pro Monat bei einem Gerät für 3, 6 und 12 Monate" /><figcaption>Je länger die Laufzeit, desto niedriger der Monatspreis.</figcaption></figure>
        <h2>Was in jedem Tarif enthalten ist</h2>
        <ul className="gv-list">{included.map((t) => <li key={t}>{t}</li>)}</ul>
        <figure className="gv-figure"><Img name="iptv-abo-fernsehabend-sofa-laufzeit" alt={imageAlt['iptv-abo-fernsehabend-sofa-laufzeit']} /><figcaption>Welche Laufzeit passt, hängt davon ab, wie oft Sie schauen.</figcaption></figure>
        <h2>Bestellung, Widerruf und Rückerstattung</h2>
        <p>{rich('Sie bestellen über WhatsApp: Der Button in der Karte öffnet den Chat mit einer vorbereiteten Nachricht. ')}{terms.consent}</p>
        <p>{rich(`${terms.refund} Der Ablauf steht in den [AGB](/agb/), das gesetzliche Widerrufsrecht erklärt die [Widerrufsbelehrung](/widerruf/).`)}</p>
        <figure className="gv-figure"><Img name="iptv-testzugang-schritte-fernseher" alt={imageAlt["iptv-testzugang-schritte-fernseher"]} /><figcaption>Erst den Test prüfen, dann die Laufzeit wählen.</figcaption></figure>
        <h2>Erst prüfen, dann zahlen</h2>
        <p>{rich('So passen die IPTV Abo Preise zu dem, was Sie wirklich nutzen. Sie sind unsicher, ob Ihr Gerät und Ihr Anschluss passen? Fragen Sie den [kostenlosen Test](/iptv-test-kostenlos/) an, prüfen Sie die [Geräteliste](/iptv-geraete-kompatibel/) und lesen Sie, [wie viel Bandbreite 4K braucht](/blog/iptv-bandbreite-4k/). Für die Einrichtung gibt es die [Anleitungen für alle Geräte](/iptv-einrichten/). Offene Fragen klären die [Fragen zu IPTV, Zahlung und Rückerstattung](/faq/).')}</p>
      </Section>
      <CtaBand title="Fragen zu den Tarifen?" text="Schreiben Sie uns, welche Laufzeit und wie viele Geräte Sie planen. Wir antworten auf Deutsch." waText="Guten Tag, ich habe eine Frage zu den Tarifen von IPTV Germany VIP: " waLabel="Vor der Bestellung fragen" href="/iptv-test-kostenlos/" hrefLabel="Erst kostenlos testen" />
    </>
  );
}

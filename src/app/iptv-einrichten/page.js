import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import DevicePicker from '@/components/DevicePicker';
import { PageHead, Section, SectionHead, CtaBand } from '@/components/Shell';
import { Cards } from '@/components/Blocks';
import { guides } from '@/data/guides';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';
import { rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.einrichten);
const crumbs = [{ label: 'Startseite', href: '/' }, { label: 'Einrichten', href: '/iptv-einrichten/' }];

export default function Hub() {
  const m = meta.einrichten;
  return (
    <>
      <JsonLd data={graph(organization(), website(), webpage({ path: m.path, title: m.title, description: m.description, updated: m.updated }), breadcrumb(crumbs))} />
      <PageHead
        crumbs={crumbs}
        h1="IPTV einrichten: Wählen Sie Ihr Gerät und folgen Sie den Schritten"
        lead="Um IPTV einrichten zu können, brauchen Sie drei Dinge: ein Gerät mit Player-App, Ihre Zugangsdaten und etwa eine Viertelstunde Zeit. Wählen Sie unten Ihr Gerät, die ersten Schritte sehen Sie sofort."
        updated={m.updated}
      />
      <Section>
        <SectionHead title="Gerät wählen, Anleitung starten" intro="Klappen Sie Ihr Gerät auf. Die vollständige Anleitung mit Fehlerhilfe öffnen Sie über den Link im aufgeklappten Feld." />
        <DevicePicker />
      </Section>
      <Section alt>
        <SectionHead title="Alle Anleitungen im Überblick" />
        <Cards cols={3} items={guides.map((g) => ({ title: g.device, body: `${g.pickHint}. Mit Menünamen, Fehlertabelle und dem Datum der letzten Prüfung.`, href: `/iptv-einrichten/iptv-${g.key}/`, linkText: `${g.device}: IPTV Schritt für Schritt einrichten` }))} />
      </Section>
      <Section narrow>
        <h2>Was Sie vor dem Einrichten bereithalten</h2>
        <ul className="gv-list">
          <li>{rich('Zugangsdaten: Sie erhalten sie nach der Bestellung oder für den Test auf WhatsApp. Näheres steht unter [Kostenlos: der IPTV-Test im Überblick](/iptv-test-kostenlos/).')}</li>
          <li>{rich('Ein Gerät, das eine Player-App aufnimmt, siehe [IPTV Geräte: welche sind kompatibel](/iptv-geraete-kompatibel/).')}</li>
          <li>{rich('Eine ausreichende Leitung: Die Rechnung steht im Beitrag [4K-Bandbreite für IPTV: so rechnen Sie](/blog/iptv-bandbreite-4k/).')}</li>
        </ul>
        <h2>Wenn etwas nicht klappt</h2>
        <p>{rich('Jede Anleitung enthält eine Tabelle mit Schritt, Symptom und Lösung. Bleibt ein Problem, hilft die Prüfliste im Beitrag [Ruckelt Ihr Bild bei IPTV](/blog/iptv-ruckelt/) oder der Support auf WhatsApp.')}</p>
        <h2>IPTV einrichten und danach bestellen</h2>
        <p>{rich('Die Preise für 3, 6 und 12 Monate stehen unter [Preise des IPTV-Abos](/iptv-abo-preise/). Offene Punkte klären die [Fragen zu IPTV und Einrichtung](/faq/).')}</p>
      </Section>
      <CtaBand title="Hilfe beim IPTV einrichten" text="Wenn Sie IPTV einrichten und an einem Schritt hängen, schreiben Sie uns Ihr Gerät und den Schritt." waText="Guten Tag, ich brauche Hilfe bei der Einrichtung. Mein Gerät ist: " waLabel="Hilfe auf WhatsApp" />
    </>
  );
}

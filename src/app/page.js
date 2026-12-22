import Link from '@/components/Link';
import HeroStage from '@/components/HeroStage';
import PricingCards from '@/components/PricingCards';
import DevicePicker from '@/components/DevicePicker';
import JsonLd from '@/components/JsonLd';
import { Section, SectionHead, CtaBand } from '@/components/Shell';
import { Cards, Faq, Logos, Posters, Figs } from '@/components/Blocks';
import { posters } from '@/data/images';
import { topicLinks } from '@/data/links';
import { IconChat } from '@/components/Icons';
import { stage } from '@/data/images';
import { meta } from '@/data/meta';
import { faqItems } from '@/data/pages';
import { site, waLink, wa } from '@/config/site';
import { lowestMonthly } from '@/lib/plans';
import { buildMetadata, organization, website, webpage, faqPage, graph } from '@/lib/seo';
import { plain, rich } from '@/lib/rich';

export const metadata = buildMetadata(meta.home);
const homeFaq = [faqItems[0], faqItems[1], faqItems[4], faqItems[3], faqItems[10]];

export default function Home() {
  const m = meta.home;
  const data = graph(organization(), website(), webpage({ path: '/', title: m.title, description: m.description, updated: m.updated }), faqPage(homeFaq.map((f) => ({ q: f.q, a: plain(f.a) }))));
  return (
    <>
      <JsonLd data={data} />
      <section className="gv-hero">
        <div className="gv-wrap gv-hero-text">
          <p className="gv-eyebrow">IPTV Germany VIP</p>
          <h1>Ihr IPTV Deutschland für jedes Gerät, in Minuten eingerichtet</h1>
          <p className="gv-lead">IPTV Deutschland bedeutet bei IPTV Germany VIP: deutsche Sender, eine Anleitung mit den echten Menünamen für Ihr Gerät und Hilfe auf Deutsch per WhatsApp. Erst testen, dann entscheiden.</p>
          <div className="gv-hero-actions">
            <a className="gv-btn" href={waLink(wa.trial)} target="_blank" rel="noopener noreferrer"><IconChat width={20} height={20} /> Kostenlos testen</a>
            <Link className="gv-btn gv-btn--ghost" href="/iptv-abo-preise/">Preise ansehen</Link>
          </div>
          <ul className="gv-facts">
            <li><strong>40.000+</strong> Live-Sender</li>
            <li><strong>200.000+</strong> Filme und Serien</li>
            <li><strong>ab {lowestMonthly()}</strong> pro Monat</li>
            <li><strong>5 Tage</strong> Rückerstattung bei ungelösten Problemen</li>
          </ul>
        </div>
        <div className="gv-wrap gv-hero-stage">
          <HeroStage alt={stage.alt} />
        </div>
      </section>

      <Section id="tarife">
        <SectionHead title="IPTV Abo Preise: 3, 6 oder 12 Monate" intro="Alle Tarife enthalten dieselben Sender und Funktionen. Wählen Sie die Laufzeit und die Zahl der Geräte. Die vollständige Übersicht mit allen neun Preisen steht unter [Preise für das IPTV-Abo](/iptv-abo-preise/)." />
        <PricingCards idPrefix="start" compact />
      </Section>

      <Section alt id="geraet-waehlen">
        <SectionHead title="Gerät wählen, Anleitung starten" intro="Klappen Sie Ihr Gerät auf und sehen Sie die ersten Schritte. Die ganze Anleitung öffnet sich mit einem Klick. Eine Übersicht aller Geräte steht auf der Seite [Mehr zu IPTV Geräte kompatibel](/iptv-geraete-kompatibel/)." />
        <DevicePicker />
      </Section>

      <Section id="sender">
        <SectionHead title="IPTV Germany: deutsche Sender nach Kategorien" intro="Die Liste enthält ARD, ZDF, RTL, ProSieben, Sat.1 und VOX, dazu Nachrichten, Sport, Kinder, Dokumentationen und Musik. Die vollständige Übersicht steht unter [Deutsche Sender IPTV](/deutsche-sender-iptv/)." />
        <Cards cols={3} items={[
          { title: 'Vollprogramme für den Fernsehabend', body: 'Die großen deutschen Sender für den Fernsehabend, zusammen in einer Gruppe.' },
          { title: 'Nachrichten und Dokumentationen', body: 'Für den Überblick am Morgen und für ruhige Abende.' },
          { title: 'Sport und Kinder', body: 'Eigene Gruppen, damit Sie in der App nicht suchen müssen.', href: '/deutsche-sender-iptv/', linkText: 'Senderübersicht öffnen' },
        ]} />
        <Logos items={['das-erste-senderlogo', 'zdf-senderlogo', 'rtl-senderlogo', 'vox-senderlogo', 'kabel-eins-senderlogo', 'super-rtl-senderlogo', 'kika-senderlogo', 'dreisat-senderlogo', 'orf-eins-senderlogo']} label="Logos deutscher Sender" />
        <Posters items={posters.map((p) => p.name)} />
      </Section>

      <Section alt id="test">
        <SectionHead title="So läuft der Test für IPTV Deutschland" intro="Der Test ist kostenlos. Erst wenn Sie bestellen, entsteht ein Abo." />
        <ol className="gv-timeline">
          <li><strong>Nachricht senden</strong><span>Sie schreiben auf WhatsApp, welches Gerät Sie haben.</span></li>
          <li><strong>Zugangsdaten erhalten</strong><span>Wir antworten auf Deutsch mit Benutzername, Passwort und Server-Adresse.</span></li>
          <li><strong>Einrichten und prüfen</strong><span>{rich('Mit der Anleitung für Ihr Gerät. Die Prüfliste steht unter [Test kostenlos: so prüfen Sie den IPTV-Zugang](/iptv-test-kostenlos/).')}</span></li>
        </ol>
        <Figs items={[{ name: 'iptv-testzugang-schritte-fernseher', caption: 'Vom Test bis zum Bild in drei Schritten.' }, { name: 'iptv-4k-senderkacheln-uhd-oberflaeche', caption: 'Die Senderliste als Kacheln, hier in Ultra HD.' }]} />
      </Section>

      <Section id="ausland">
        <SectionHead title="Deutsches Fernsehen im Ausland" intro="Wer in Spanien, der Türkei oder anderswo lebt, braucht vor allem Internet und ein passendes Gerät. Die Wege im Vergleich stehen unter [im Ausland deutsches Fernsehen schauen](/deutsches-fernsehen-im-ausland/). IPTV Deutschland braucht dafür vor allem eine stabile Leitung." />
        <p className="gv-prose gv-narrow">{rich('Bringen Sie einen Fire TV Stick mit Fire OS oder eine Android Box mit, verbinden Sie sie mit dem Router vor Ort, am besten per Kabel, und laden Sie die Senderliste wie zu Hause. Wie viel Bandbreite Sie dafür brauchen, steht im Beitrag [Bandbreite für IPTV in 4K](/blog/iptv-bandbreite-4k/).')}</p>
      </Section>

      <Section alt id="mehr">
        <SectionHead title="Mehr zu IPTV Germany: Anbieter, Abo, Apps und Länder" intro="Diese Seiten beantworten die Fragen, die vor einem Abo am häufigsten kommen." />
        <Cards cols={3} items={['anbieter', 'kaufen', 'abo', 'app', 'box', 'vier', 'm3u', 'at', 'ch'].map((k) => ({ title: topicLinks[k].title, body: topicLinks[k].body, href: topicLinks[k].href, linkText: topicLinks[k].anchor }))} />
      </Section>

      <Section id="fragen">
        <SectionHead title="Häufige Fragen" intro="Weitere Antworten stehen unter [IPTV Fragen und Antworten](/faq/)." />
        <Faq items={homeFaq} />
      </Section>

      <CtaBand title="Erst testen, dann entscheiden" text="Schreiben Sie uns Ihr Gerät, wir schicken Ihnen den Testzugang für IPTV Deutschland. Dazu passt der Weg zum [IPTV Ratgeber](/blog/) mit Hilfe bei Ruckeln, Zugangsarten und Bandbreite." waText="Guten Tag, ich möchte IPTV Germany VIP kostenlos testen. Mein Gerät ist: " waLabel="Test auf WhatsApp anfragen" href="/iptv-einrichten/" hrefLabel="IPTV einrichten" />
    </>
  );
}

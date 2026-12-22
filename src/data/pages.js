// Inhaltsseiten (Route /[slug]/). Jede Seite verweist auf Einträge in meta.js.
import { terms } from '@/config/site';
import { lowestMonthly } from '@/lib/plans';
import { morePages } from './pages2.js';
import { posters } from './images.js';

const C = (label, href) => ({ label, href });
const home = C('Startseite', '/');

export const faqItems = [
  { q: 'Wie bekomme ich den kostenlosen Test?', a: 'Schreiben Sie uns auf [WhatsApp](wa:trial) und nennen Sie Ihr Gerät. Wir schicken Ihnen die Zugangsdaten für den Test. Der Ablauf steht unter [Kostenlos: der IPTV-Test im Überblick](/iptv-test-kostenlos/).' },
  { q: 'Was kostet das Abo?', a: `Die Preise hängen von Laufzeit und Zahl der Geräte ab. Der niedrigste Monatspreis liegt bei ${lowestMonthly()} pro Monat im 12-Monats-Tarif für ein Gerät. Alle neun Preise des IPTV-Abos stehen in der [Preisübersicht](/iptv-abo-preise/).` },
  { q: 'Wie viele Geräte können gleichzeitig schauen?', a: 'Je nach Tarif ein, zwei oder drei Geräte gleichzeitig. Gezählt werden die Geräte, die gleichzeitig einen Sender abspielen, nicht die Geräte, auf denen die App installiert ist.' },
  { q: 'Welche Geräte funktionieren?', a: 'Fire TV Stick mit Fire OS, Android-TV-Boxen, Smart TVs, Handys, Tablets und PCs. Die Übersicht steht in der [Gerätetabelle: welche IPTV Geräte kompatibel sind](/iptv-geraete-kompatibel/), die Schritte in der [Einrichtungsanleitung](/iptv-einrichten/).' },
  { q: 'Bekomme ich mein Geld zurück?', a: `${terms.refund} Daneben gilt das gesetzliche Widerrufsrecht von 14 Tagen. Es erlischt, wenn Sie vor der Bestellung ausdrücklich verlangen, dass wir sofort mit der Leistung beginnen, und bestätigen, dass Sie damit Ihr Widerrufsrecht verlieren. Nachzulesen in den [AGB](/agb/) und in der [Widerrufsbelehrung](/widerruf/).` },
  { q: 'Wie erhalte ich meine Zugangsdaten?', a: 'Die Zugangsdaten schicken wir Ihnen auf WhatsApp, für den Test wie für das Abo. Dort helfen wir Ihnen auch bei der Einrichtung.' },
  { q: 'Xtream Codes oder M3U: Was soll ich wählen?', a: 'Wählen Sie Xtream Codes, wenn Ihre App es anbietet, sonst die M3U-Adresse. Den Unterschied erklärt der Beitrag [Xtream Codes, M3U-Playlist und IPTV im Vergleich](/blog/m3u-playlist-iptv-xtream-codes/).' },
  { q: 'Wird es IPTV Germany VIP oder IPTVGermanyVIP geschrieben?', a: 'Wir schreiben IPTV Germany VIP. Viele tippen den Namen als IPTVGermanyVIP, Germany IPTV VIP oder nur IPTV Germany in die Suche. Alle Wege führen auf diese Website.' },
  { q: 'Das Bild ruckelt. Was kann ich tun?', a: 'Prüfen Sie zuerst WLAN, Bandbreite und Gerät. Die Schritte stehen im Beitrag [IPTV ruckelt](/blog/iptv-ruckelt/). Hilft das nicht, schreiben Sie dem Support auf WhatsApp.' },
  { q: 'Funktioniert das auch im Ausland?', a: 'Der Zugang braucht eine Internetverbindung und ein passendes Gerät. Was Sie im Ausland beachten sollten, steht auf der Seite [im Ausland deutsches Fernsehen schauen](/deutsches-fernsehen-im-ausland/).' },
  { q: 'Gibt es Hilfe auf Deutsch?', a: 'Ja. Der Support antwortet auf Deutsch über WhatsApp, rund um die Uhr. Auch die Anleitungen sind auf Deutsch geschrieben.' },
];

const basePages = {
  'iptv-test-kostenlos': {
    meta: 'test',
    crumbs: [home, C('Kostenlos testen', '/iptv-test-kostenlos/')],
    h1: 'IPTV Test kostenlos: So bekommen Sie Ihren Testzugang',
    lead: 'Einen IPTV Test kostenlos bekommen Sie auf Anfrage über WhatsApp: Sie nennen Ihr Gerät, wir schicken Ihnen die Zugangsdaten, und Sie prüfen Bild, Senderliste und TV-Programm auf Ihrem eigenen Fernseher, bevor Sie bezahlen.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-testzugang-schritte-fernseher' },
        { t: 'h2', x: 'So läuft der IPTV Test kostenlos in vier Schritten' },
        { t: 'steps', items: [
          { title: 'Nachricht schreiben', body: 'Öffnen Sie WhatsApp über den Button unten und schreiben Sie, welches Gerät Sie haben, etwa Fire TV Stick, Smart TV oder Android Box.' },
          { title: 'Zugangsdaten erhalten', body: 'Wir antworten auf Deutsch und schicken Benutzername, Passwort und Server-Adresse. Wenn Ihre App eine Adresse statt drei Feldern braucht, schicken wir die M3U-Adresse.' },
          { title: 'Gerät einrichten', body: 'Folgen Sie der Anleitung für Ihr Gerät: [IPTV auf dem Fire TV Stick einrichten](/iptv-einrichten/iptv-fire-tv-stick/), [IPTV am Smart TV einrichten](/iptv-einrichten/iptv-smart-tv/) oder [IPTV auf der Android Box einrichten](/iptv-einrichten/iptv-android-box/).' },
          { title: 'In Ruhe prüfen', body: 'Gehen Sie die Prüfliste unten durch. Passt alles, bestellen Sie zu den [Preisen für das IPTV-Abo](/iptv-abo-preise/). Wenn nicht, ist die Sache erledigt.' },
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Was Sie im Test prüfen sollten' },
        { t: 'p', x: 'Ein Test ist nur so gut wie die Fragen, die Sie stellen. Prüfen Sie nicht nur, ob ein Sender startet, sondern ob Ihr Alltag funktioniert.' },
        { t: 'table', caption: 'Prüfliste für den Testzugang', head: ['Punkt', 'So prüfen Sie ihn', 'Warum es zählt'], rows: [
          ['Deutsche Sender', 'ARD, ZDF, RTL, ProSieben, Sat.1 und VOX öffnen', 'Sie sehen, ob Ihre Lieblingssender in der Liste stehen'],
          ['Bildqualität', 'Einen Sender in Full HD oder 4K wählen', 'Zeigt, ob Ihr Anschluss die Auflösung trägt'],
          ['Abendtest', 'Zur gewohnten Fernsehzeit schauen', 'Abends ist das Heimnetz am stärksten belastet'],
          ['TV-Programm (EPG)', 'Programmübersicht öffnen und zwei Sender vergleichen', 'Das Programm erleichtert das Finden von Sendungen'],
          ['Zugangsart', 'Xtream Codes und M3U einmal ausprobieren', 'Zeigt, was Ihr Gerät bevorzugt, siehe [Zugangsarten bei IPTV: M3U-Playlist und Xtream Codes](/blog/m3u-playlist-iptv-xtream-codes/)'],
          ['Hilfe', 'Eine Frage im Chat stellen', 'Sie erleben, wie schnell und verständlich der Support antwortet'],
        ] },
        { t: 'h2', x: 'Was der Test kostet und was danach passiert' },
        { t: 'p', x: 'Der Test ist kostenlos. Ein Abo entsteht erst, wenn Sie bestellen. Wie lange der Testzugang gilt, nennen wir Ihnen in der Antwort auf Ihre Anfrage. Läuft er ab, ohne dass Sie bestellen, passiert nichts weiter. Weitere [Fragen zu IPTV](/faq/) beantworten wir ebenfalls.' },
        { t: 'h2', x: 'Ruckelt das Bild im Test?' },
        { t: 'p', x: 'Das passiert öfter, als man denkt, und liegt meist am Heimnetz, nicht am Test. Die Ursachen und Lösungen stehen im Beitrag [Ruckelt das Bild bei IPTV](/blog/iptv-ruckelt/).' },
        { t: 'h2', x: 'Jetzt den IPTV Test kostenlos anfragen' },
        { t: 'p', x: 'Schreiben Sie uns Ihr Gerät, wir melden uns auf Deutsch. Einen IPTV Test kostenlos anzufragen verpflichtet Sie zu nichts: Mit Ihrer Testanfrage gehen Sie keine Bestellung ein, und es entsteht kein Vertrag über ein Abo.' },
      ] },
    ],
    cta: { title: 'Testzugang anfragen', text: 'Eine kurze Nachricht mit Ihrem Gerät genügt.', waText: 'Guten Tag, ich möchte IPTV Germany VIP kostenlos testen. Mein Gerät ist: ', waLabel: 'Test auf WhatsApp anfragen', href: '/iptv-einrichten/', hrefLabel: 'Anleitungen ansehen' },
  },

  'deutsche-sender-iptv': {
    meta: 'sender',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/')],
    h1: 'Deutsche Sender IPTV: Was Sie in der Senderliste erwartet',
    lead: 'Wer deutsche Sender IPTV nutzen möchte, findet in der Liste die großen Vollprogramme wie ARD, ZDF, RTL, ProSieben, Sat.1 und VOX, dazu Nachrichten, Sport, Kinder, Dokumentationen und Musik. Insgesamt umfasst der Zugang 40.000+ Live-Sender weltweit und 200.000+ Filme und Serien.',
    sections: [
      { blocks: [
        { t: 'img', name: 'deutsche-sender-iptv-senderliste-kacheln', caption: 'Die Senderliste ist nach Gruppen geordnet.' },
        { t: 'p', x: 'Die Suchanfrage „deutsche Sender IPTV“ meint meist zwei Dinge: die großen Vollprogramme und die Fachkanäle. Beides steht in der Liste nach Kategorien geordnet.' },
        { t: 'h2', x: 'Die Kategorien im Überblick' },
        { t: 'cards', cols: 3, items: [
          { title: 'Vollprogramme für den Fernsehabend', body: 'ARD, ZDF, RTL, ProSieben, Sat.1 und VOX als Einstieg. Mehr dazu bei [ARD ZDF IPTV](/ard-zdf-iptv/), [RTL Sender IPTV](/rtl-sender-iptv/) und [ProSieben IPTV](/prosieben-iptv/).' },
          { title: 'Nachrichten rund um die Uhr', body: 'Nachrichtenkanäle für den Überblick am Morgen und am Abend, siehe [Nachrichtensender IPTV](/nachrichtensender-iptv/).' },
          { title: 'Sportkanäle in eigener Gruppe', body: 'Sportkanäle, im Zugang gruppiert. Welche Wettbewerbe darin laufen, zeigt die Liste im [Test](/iptv-test-kostenlos/).' },
          { title: 'Kinderprogramm in eigener Gruppe', body: 'Kinderkanäle liegen in einer Gruppe, siehe [Kinder Sender IPTV erklärt](/kinder-sender-iptv/).' },
          { title: 'Dokumentationen und Wissen', body: 'Dokumentationen und Wissenskanäle für den späten Abend.' },
          { title: 'Musik und regionale Programme', body: 'Musikkanäle und regionale Programme, nach Gruppen sortiert.' },
        ] },
        { t: 'note', x: 'Die Senderliste kann sich ändern. Maßgeblich ist, was Sie im Test oder in Ihrer App sehen. Wir versprechen keine einzelnen Sender, die nicht in Ihrer Liste stehen.' },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'So finden Sie Ihren Sender in der App' },
        { t: 'ol', items: [
          'Öffnen Sie in der Player-App die Gruppe „Deutschland“ oder eine ähnlich benannte Kategorie.',
          'Nutzen Sie die Suche der App und geben Sie den Sendernamen ein, zum Beispiel „ZDF“.',
          'Markieren Sie Ihre fünf bis zehn wichtigsten Sender als Favoriten, damit Sie nicht jedes Mal suchen.',
          'Öffnen Sie das TV-Programm (EPG), um zu sehen, was gerade läuft und was danach kommt.',
        ] },
        { t: 'h2', x: 'TV-Programm und Senderliste prüfen' },
        { t: 'p', x: 'Das TV-Programm (EPG) ordnet Sendungen den Sendern zu. Läuft es nicht, liegt das oft an der Zugangsart: Bei [Xtream Codes oder M3U](/blog/m3u-playlist-iptv-xtream-codes/) wird es unterschiedlich geladen. Zeigt ein Sender kein Programm, laden Sie die Liste neu und prüfen Sie die Einstellung „EPG aktualisieren“ in Ihrer App.' },
        { t: 'h2', x: 'Welche Geräte zeigen die Liste?' },
        { t: 'p', x: 'Die Liste lässt sich nach der [Einrichtung auf Fire TV Stick, Smart TV und Android Box](/iptv-einrichten/) laden, außerdem auf Handys und PCs. Eine Übersicht steht in der Tabelle [IPTV Geräte: welche sind kompatibel](/iptv-geraete-kompatibel/).' },
        { t: 'h2', x: 'Deutsche Sender IPTV im eigenen Test ansehen' },
        { t: 'p', x: 'So prüfen Sie deutsche Sender IPTV selbst: [Testzugang anfragen](/iptv-test-kostenlos/), Ihre Lieblingssender öffnen und das TV-Programm ansehen. Die Tarife stehen bei den [Laufzeiten und Preisen des IPTV-Abos](/iptv-abo-preise/). Wer Sender im Urlaub oder Ausland sehen will, liest [Deutsches Fernsehen im Ausland](/deutsches-fernsehen-im-ausland/); offene Fragen beantwortet der [Kontakt](/kontakt/).' },
      ] },
    ],
    cta: { title: 'Senderliste selbst ansehen', text: 'Mit dem Testzugang sehen Sie die Liste auf Ihrem Gerät.', waText: 'Guten Tag, ich möchte IPTV Germany VIP kostenlos testen und die deutschen Sender prüfen. Mein Gerät ist: ', waLabel: 'Test anfragen' },
  },

  'iptv-geraete-kompatibel': {
    meta: 'geraete',
    crumbs: [home, C('Geräte', '/iptv-geraete-kompatibel/')],
    h1: 'IPTV Geräte kompatibel: Welche Geräte funktionieren und welche nicht?',
    lead: 'Ob Ihre IPTV Geräte kompatibel sind, entscheidet das System, nicht die Marke: Es muss eine Player-App mit Xtream Codes oder M3U laufen können. Die Tabelle zeigt für jede Geräteart, ob das geht und wo die Anleitung steht.',
    sections: [
      { narrow: true, blocks: [
        { t: 'h2', x: 'IPTV Geräte kompatibel: die Übersicht' },
        { t: 'table', caption: 'Geräte, Anmeldung und Anleitung', head: ['Gerät', 'Player-App installierbar', 'Typische Anmeldung', 'Anleitung'], rows: [
          ['Fire TV Stick mit Fire OS', 'Ja, über Downloader', 'Xtream Codes oder M3U', '[Fire TV Stick](/iptv-einrichten/iptv-fire-tv-stick/)'],
          ['Fire TV Stick mit Vega OS (zum Beispiel 4K Select, 2025)', 'Nein, nur Apps aus dem Amazon Appstore', 'Nur, wenn dort eine passende App liegt', '[Alternativen](/iptv-einrichten/iptv-android-box/)'],
          ['Android-TV- und Google-TV-Box', 'Ja, über „Google Play Store“', 'Xtream Codes oder M3U', '[Android-Box-Anleitung](/iptv-einrichten/iptv-android-box/)'],
          ['Samsung Smart TV (Tizen)', 'Je nach Modell und Store', 'Meist M3U-Adresse', '[Samsung-Anleitung](/iptv-einrichten/iptv-smart-tv/)'],
          ['LG Smart TV (webOS)', 'Je nach Modell und Store', 'Meist M3U-Adresse', '[LG-Anleitung](/iptv-einrichten/iptv-smart-tv/)'],
          ['Android Handy und Tablet', 'Ja, Apps aus dem Store oder als Datei', 'Xtream Codes oder M3U', 'Schritte wie bei der [Android-Box-Einrichtung](/iptv-einrichten/iptv-android-box/)'],
          ['iPhone, iPad, Apple TV', 'Player-Apps im App Store, Auswahl wechselt', 'Je nach App', 'Fragen Sie uns auf [WhatsApp](wa:help)'],
          ['Windows und Mac', 'Player-Programme, zum Beispiel VLC für M3U-Listen', 'M3U-Adresse', 'Fragen Sie uns auf [WhatsApp](wa:help)'],
        ] },
        { t: 'note', x: 'Die Tabelle zeigt, was technisch möglich ist. Offene Fragen zum Gerät beantwortet der [Kontakt](/kontakt/). Stores und Apps ändern sich: Prüfen Sie vor dem Kauf am besten mit dem [kostenlosen Test](/iptv-test-kostenlos/), ob Ihre Kombination aus Gerät und App läuft.' },
        { t: 'h2', x: 'Mindestanforderungen an Gerät und Anschluss' },
        { t: 'ul', items: [
          'Eine stabile Internetverbindung, für 4K mindestens 15 Mbit/s je Stream, siehe [Bandbreite für 4K-Streams](/blog/iptv-bandbreite-4k/).',
          'Genug freier Speicher für Player-App und Senderliste.',
          'Ein Gerät, das gleichzeitig nur so viele Streams braucht, wie Ihr Tarif erlaubt: ein, zwei oder drei.',
        ] },
        { t: 'h2', x: 'Welches Gerät empfehlen wir?' },
        { t: 'p', x: 'Für einen Fernseher ohne gute Apps ist ein Fire TV Stick mit Fire OS oder eine Android Box die einfachste Wahl. Ein neuer Fernseher von Samsung oder LG kann ohne Zusatzgerät laufen, wenn der Store eine passende App hat. Die Schritte stehen in der [Einrichtungsübersicht](/iptv-einrichten/).' },
        { t: 'h2', x: 'Prüfen, bevor Sie bestellen' },
        { t: 'p', x: 'Ob IPTV Geräte kompatibel mit Ihrem Anschluss sind, sehen Sie in Minuten: Testzugang anfragen, Anleitung öffnen, Senderliste laden. Danach wählen Sie unter den [Preisen](/iptv-abo-preise/) Ihren Tarif.' },
      ] },
    ],
    cta: { title: 'Gerät nicht in der Liste?', text: 'Nennen Sie uns das Modell, wir sagen, ob und wie es läuft.', waText: 'Guten Tag, ich habe folgendes Gerät und möchte wissen, ob IPTV Germany VIP darauf läuft: ', waLabel: 'Gerät nennen' },
  },

  'deutsches-fernsehen-im-ausland': {
    meta: 'ausland',
    crumbs: [home, C('Deutsches Fernsehen im Ausland', '/deutsches-fernsehen-im-ausland/')],
    h1: 'Deutsches Fernsehen im Ausland: Diese Wege gibt es und was sie leisten',
    lead: 'Deutsches Fernsehen im Ausland ist über Satellit, über die Mediatheken der Sender, über Streamingdienste mit Live-TV und über IPTV per Internet möglich. Jeder Weg hat Grenzen: Die Tabelle zeigt, was Sie wofür brauchen und wo es Einschränkungen gibt.',
    sections: [
      { narrow: true, blocks: [
        { t: 'img', name: 'deutsches-fernsehen-ausland-wohnzimmer' },
        { t: 'h2', x: 'Deutsches Fernsehen im Ausland: die vier Wege im Vergleich' },
        { t: 'table', caption: 'Wege zum deutschen Fernsehen im Ausland', head: ['Weg', 'Was Sie brauchen', 'Typische Grenze'], rows: [
          ['Satellit', 'Satellitenschüssel und Receiver vor Ort', 'Montage und Genehmigungen, nicht in jeder Mietwohnung möglich'],
          ['Mediatheken und Livestreams der Sender', 'Internet und ein Browser oder eine App', 'Laut netzwelt sind im Ausland vor allem Sport, Filme und Serien gesperrt, beim ZDF ist der Dauer-Livestream außerhalb Deutschlands meist gesperrt'],
          ['Streamingdienste mit Live-TV', 'Internet, App und ein eigenes Abo', 'Der Funktionsumfang im Ausland ist je Dienst verschieden, die Anbieter regeln das in ihren Bedingungen'],
          ['IPTV per Internet', 'Internet und ein Gerät mit Player-App', 'Die Qualität hängt von Ihrem Anschluss ab, siehe [Mbit/s je Auflösung](/blog/iptv-bandbreite-4k/)'],
        ] },
        { t: 'note', x: 'Die Angaben zu Mediatheken beruhen auf Berichten von netzwelt und heise (Stand Dezember 2026). Sender ändern ihre Sperren, prüfen Sie die aktuelle Lage bei der jeweiligen Mediathek. Wir geben keine Rechtsberatung: Ob und wie Sie Inhalte in Ihrem Aufenthaltsland nutzen dürfen, hängt von den Bedingungen der Anbieter und den Regeln vor Ort ab.' },
        { t: 'h2', x: 'Was Auslandsdeutsche beim IPTV beachten sollten' },
        { t: 'ul', items: [
          '**Internet vor Ort:** Prüfen Sie die Geschwindigkeit am Fernseher. Besonders in Ferienwohnungen schwankt sie stark. Der Messweg steht im Beitrag zur Bandbreite.',
          '**Das richtige Gerät:** Nehmen Sie einen Fire TV Stick mit Fire OS oder eine Android Box mit, sie passen in jede Reisetasche, siehe [Geräteübersicht](/iptv-geraete-kompatibel/).',
          '**Zeitzone und Programm:** Das TV-Programm (EPG) zeigt die deutsche Uhrzeit der Sendung, der Sender startet also zur deutschen Zeit, nicht zur Ortszeit.',
          '**Hilfe auf Deutsch:** Bei Fragen schreiben Sie dem Support auf WhatsApp. Die Anleitungen sind auf Deutsch.',
        ] },
        { t: 'h2', x: 'Spanien, Türkei und andere Ziele' },
        { t: 'p', x: 'Viele deutsche Rentner, Dauergäste und Urlauber nutzen den Weg über das Internet, weil er ohne Montage auskommt. In Spanien oder der Türkei hängt der Erfolg vor allem am WLAN der Unterkunft. Ein Router mit LAN-Anschluss und ein Kabel zum Fernseher bringen mehr als jedes andere Zubehör.' },
        { t: 'h2', x: 'Erst testen, dann entscheiden' },
        { t: 'p', x: 'Wenn Sie deutsches Fernsehen im Ausland dauerhaft nutzen möchten, fragen Sie zuerst den [kostenlosen Test](/iptv-test-kostenlos/) an und prüfen Sie ihn am Ort, an dem Sie schauen. Zurück zur Startseite: [Deutschland: IPTV für jedes Gerät](/). Die Tarife stehen bei den [Laufzeiten und Preisen des IPTV-Abos](/iptv-abo-preise/).' },
      ] },
    ],
    cta: { title: 'Vor Ort testen', text: 'Fragen Sie den Test an und prüfen Sie ihn dort, wo Sie schauen.', waText: 'Guten Tag, ich möchte IPTV Germany VIP im Ausland testen. Mein Land und mein Gerät sind: ', waLabel: 'Test anfragen' },
  },

  faq: {
    meta: 'faq',
    crumbs: [home, C('Häufige Fragen', '/faq/')],
    h1: 'IPTV Fragen und Antworten zu Test, Geräten, Zahlung und Rückerstattung',
    lead: 'Hier beantworten wir die IPTV Fragen, die wir am häufigsten bekommen. Finden Sie Ihre Frage nicht, schreiben Sie uns auf WhatsApp.',
    faq: true,
    sections: [
      { narrow: true, blocks: [{ t: 'faq', items: faqItems }] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'IPTV Fragen, die hier fehlen' },
        { t: 'p', x: 'Die Preise finden Sie unter [IPTV Abo Preise](/iptv-abo-preise/), die Anleitungen unter [Geräteanleitungen](/iptv-einrichten/), Hilfe bei Technik im [Ratgeber rund um IPTV](/blog/). Haben Sie eine Frage, die hier fehlt, nutzen Sie die [Kontaktseite](/kontakt/).' },
      ] },
    ],
    cta: { title: 'IPTV Fragen offen geblieben?', text: 'Schreiben Sie uns, wir antworten auf Deutsch.', waText: 'Guten Tag, ich habe eine Frage zu IPTV Germany VIP: ', waLabel: 'Frage stellen' },
  },

  'ueber-uns': {
    meta: 'about',
    crumbs: [home, C('Über uns', '/ueber-uns/')],
    h1: 'Über uns: Das Support-Team hinter IPTV Germany VIP',
    lead: 'IPTV Germany VIP verkauft IPTV-Abos und erklärt, wie man sie einrichtet. Die Anleitungen und Beiträge auf dieser Seite schreibt das Support-Team, das auch Ihre WhatsApp-Nachrichten beantwortet.',
    sections: [
      { narrow: true, blocks: [
        { t: 'h2', x: 'Was wir tun' },
        { t: 'p', x: 'Wir bieten IPTV-Abos mit deutschen Sendern für ein, zwei oder drei Geräte an. Jede Laufzeit finden Sie mit allen Preisen unter [IPTV-Abo: alle Preise](/iptv-abo-preise/). Vor dem Kauf können Sie den Zugang im [kostenlosen Test](/iptv-test-kostenlos/) prüfen.' },
        { t: 'h2', x: 'Wie wir schreiben' },
        { t: 'ul', items: [
          'Menünamen stehen in Anführungszeichen, so wie sie auf dem Gerät erscheinen.',
          'Ein Schritt ist eine Handlung. Ändert sich ein System, passen wir die Anleitung an und tragen das Datum ein.',
          'Fakten zu Geräten und Apps prüfen wir vor dem Schreiben an öffentlichen Quellen und nennen Unsicherheiten offen, zum Beispiel bei wechselnden App-Stores.',
        ] },
        { t: 'h2', x: 'Zum Namen' },
        { t: 'p', x: 'Unser Name ist IPTV Germany VIP. Manche tippen ihn zusammen als IPTVGermanyVIP oder als Germany IPTV VIP, andere nur als IPTV Germany. Alle Schreibweisen führen auf diese Website.' },
        { t: 'h2', x: 'Kontakt und Anbieterangaben' },
        { t: 'p', x: 'Sie erreichen uns über [Kontakt](/kontakt/). Die Anbieterkennzeichnung steht im [Impressum](/impressum/). Wenn Sie vor der Einrichtung die [Geräteliste](/iptv-geraete-kompatibel/) ansehen möchten, finden Sie sie dort. Die Startseite beschreibt [Deutschland: IPTV für jedes Gerät](/) im Überblick, Hilfe bei Technik steht im [Ratgeber rund um IPTV](/blog/).' },
      ] },
    ],
    cta: { title: 'Fragen an das Team?', text: 'Schreiben Sie uns, Sie bekommen eine Antwort auf Deutsch.', waText: 'Guten Tag, ich habe eine Frage an das Team von IPTV Germany VIP: ', waLabel: 'Auf WhatsApp schreiben' },
  },

  kontakt: {
    meta: 'contact',
    crumbs: [home, C('Kontakt', '/kontakt/')],
    h1: 'Kontakt: So erreichen Sie IPTV Germany VIP',
    lead: 'Der schnellste Weg ist WhatsApp, rund um die Uhr. Für längere Fragen und Unterlagen steht die E-Mail-Adresse bereit.',
    sections: [
      { narrow: true, blocks: [
        { t: 'h2', x: 'WhatsApp und E-Mail' },
        { t: 'ul', items: [
          '**WhatsApp:** Über den Button unten öffnen Sie den Chat mit einer vorbereiteten Nachricht. Wir antworten auf Deutsch.',
          '**E-Mail:** [support@iptvgermanyvip.de](mailto:support@iptvgermanyvip.de) für längere Fragen.',
        ] },
        { t: 'h2', x: 'Diese Angaben helfen uns' },
        { t: 'ol', items: [
          'Ihr Gerät und, wenn bekannt, die Modellbezeichnung.',
          'Die App, die Sie nutzen.',
          'Der Schritt der Anleitung, an dem Sie hängen, oder die Fehlermeldung im Wortlaut.',
          'Bei Ruckeln: Sendername, Uhrzeit und ob Sie per WLAN oder Kabel verbunden sind.',
        ] },
        { t: 'h2', x: 'Vor der Frage' },
        { t: 'p', x: 'Viele Antworten stehen schon bei den [Fragen zu IPTV](/faq/) oder unter [IPTV einrichten: alle Geräte](/iptv-einrichten/). Zur Startseite mit [Deutschland: IPTV für jedes Gerät](/) geht es hier, Hilfe bei Bildproblemen steht im [Ratgeber rund um IPTV](/blog/). Bei Rückerstattung zählt: ' + terms.refund },
      ] },
    ],
    cta: { title: 'Direkt schreiben', text: 'Eine Nachricht genügt. Wir antworten auf Deutsch.', waText: 'Guten Tag, ich habe eine Frage zu IPTV Germany VIP: ', waLabel: 'WhatsApp öffnen' },
  },
};
// Upgrade 22. Dezember 2026: Bilder und Weiterlesen-Karten für bestehende Seiten
const addSections = (slug, ...secs) => basePages[slug].sections.push(...secs);
const posterNames = posters.map((p) => p.name);
addSections('deutsche-sender-iptv',
  { blocks: [
    { t: 'h2', x: 'Senderlogos der großen deutschen Gruppen' },
    { t: 'p', x: 'Die Logos zeigen Beispiele aus den Gruppen der Liste. Welche Sender Ihr Zugang genau enthält, sehen Sie im Test.' },
    { t: 'logos', items: ['das-erste-senderlogo', 'zdf-senderlogo', 'rtl-senderlogo', 'vox-senderlogo', 'kabel-eins-senderlogo', 'super-rtl-senderlogo', 'kika-senderlogo', 'dreisat-senderlogo', 'orf-eins-senderlogo', 'prosieben-senderlogo', 'n-tv-senderlogo', 'arte-senderlogo'], label: 'Logos deutscher Sender' },
  ] },
  { alt: true, blocks: [
    { t: 'h2', x: 'Filme und Serien neben dem Live-Programm' },
    { t: 'p', x: 'Neben den Sendern enthält die Mediathek-Ansicht Filme und Serien. Die Plakate sind Beispiele, die Auswahl wechselt.' },
    { t: 'posters', items: posterNames },
  ] },
  { narrow: true, blocks: [
    { t: 'h2', x: 'Sendergruppen einzeln ansehen' },
    { t: 'related', keys: ['ardzdf', 'rtl', 'pro7', 'news', 'kinder', 'at'] },
  ] },
);
addSections('iptv-test-kostenlos',
  { narrow: true, blocks: [
    { t: 'h2', x: 'Vor dem Test: Anbieter, Gerät und Abo einschätzen' },
    { t: 'related', keys: ['anbieter', 'kaufen', 'bestapp'] },
  ] },
);
addSections('iptv-geraete-kompatibel',
  { narrow: true, blocks: [
    { t: 'h2', x: 'Geräte, Boxen und Apps im Detail' },
    { t: 'related', keys: ['box', 'app', 'handy', 'mag', 'formuler', 'm3u'] },
  ] },
);
addSections('deutsches-fernsehen-im-ausland',
  { narrow: true, blocks: [
    { t: 'h2', x: 'Deutsche Sender im Ausland: Länder und Technik' },
    { t: 'related', keys: ['at', 'ch', 'vpn'] },
  ] },
);
export const pages = { ...basePages, ...morePages };
export const slugs = Object.keys(pages);

// Impressum, Datenschutz, AGB und Widerruf. Betreiberdaten NUR aus src/lib/legal.js, Preise NUR aus src/lib/plans.js.
// Leere Felder erscheinen nicht. Entwurf: Inhaber oder Rechtsanwalt prüfen (IMPRESSUM-TODO.md).
import { legal, addressLines } from '@/lib/legal';
import { activePlans, screenOptions, eur, planName } from '@/lib/plans';
import { terms } from '@/config/site';
import { deDate } from '@/lib/format';

const STAND = '2026-12-21';
const stand = { t: 'p', x: `Stand: ${deDate(STAND)}` };
const addr = () => addressLines();
const operatorText = () => (addr().length ? addr().join(', ') : 'Betreiber dieser Website');
const priceLines = () => activePlans.map((p) => `**${planName(p.months)}:** ` + screenOptions.map((n) => `${n} ${n === 1 ? 'Gerät' : 'Geräte'} ${eur(p.prices[n])}`).join(', ') + '.');

export const legalPages = {
  impressum: () => ({
    meta: 'impressum',
    h1: 'Impressum',
    lead: 'Anbieterangaben zu IPTV Germany VIP.',
    blocks: [
      { t: 'h2', x: 'Anbieter' },
      { t: 'p', x: 'Diese Website und das IPTV-Angebot, das Sie hier bestellen können, tragen den Namen IPTV Germany VIP.' },
      ...(addr().length ? [{ t: 'ul', items: addr() }] : []),
      { t: 'h2', x: 'Kontakt' },
      { t: 'ul', items: [`E-Mail: [${legal.email}](mailto:${legal.email})`, `WhatsApp: [Chat öffnen](${legal.whatsappUrl})`] },
      ...(legal.vatId ? [{ t: 'h2', x: 'Umsatzsteuer-Identifikationsnummer' }, { t: 'p', x: legal.vatId }] : []),
      ...(legal.responsibleForContent ? [{ t: 'h2', x: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV' }, { t: 'p', x: legal.responsibleForContent }] : []),
      { t: 'p', x: 'Weitere Informationen finden Sie in der [Datenschutzerklärung](/datenschutz/), den [AGB](/agb/) und der [Widerrufsbelehrung](/widerruf/).' },
      stand,
    ],
  }),

  datenschutz: () => ({
    meta: 'datenschutz',
    h1: 'Datenschutzerklärung',
    lead: 'Hier steht, welche Daten bei der Nutzung dieser Website und bei Ihrer Anfrage verarbeitet werden.',
    blocks: [
      { t: 'h2', x: 'Verantwortlicher' },
      { t: 'p', x: `Verantwortlich ist: ${operatorText()}. E-Mail: ${legal.email}.` },
      { t: 'h2', x: 'Hosting und Server-Logdateien' },
      { t: 'p', x: 'Die Website wird bei einem Hosting-Dienstleister ausgeliefert (Vercel Inc., USA). Beim Aufruf verarbeitet der Server technisch notwendige Daten, etwa IP-Adresse, Zeitpunkt, aufgerufene Seite und Browser-Angaben, um die Seite auszuliefern und den Betrieb zu schützen. Grundlage ist unser berechtigtes Interesse am Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO).' },
      { t: 'h2', x: 'Cookies und Analyse' },
      { t: 'p', x: 'Diese Website setzt keine Tracking-Cookies und verwendet keine Analyse- oder Werbedienste. Schriften werden von unserer eigenen Domain geladen.' },
      { t: 'h2', x: 'Kontakt per WhatsApp und E-Mail' },
      { t: 'p', x: 'Wenn Sie uns über WhatsApp oder E-Mail schreiben, verarbeiten wir Ihre Nachricht und die Kontaktdaten (zum Beispiel Telefonnummer oder E-Mail-Adresse), um Ihre Anfrage zu beantworten, einen Testzugang einzurichten oder Ihre Bestellung abzuwickeln. Grundlage ist Art. 6 Abs. 1 lit. b DSGVO (Vertrag und vorvertragliche Maßnahmen) und, bei allgemeinen Fragen, lit. f. Für WhatsApp gelten zusätzlich die Datenschutzhinweise des Messenger-Anbieters. Der Button auf dieser Website öffnet WhatsApp erst, wenn Sie ihn anklicken.' },
      { t: 'h2', x: 'Bestellung, Zugangsdaten und Zahlung' },
      { t: 'p', x: 'Für die Bestellung verarbeiten wir Ihre Angaben zum Tarif, Ihre Zustimmung zum sofortigen Leistungsbeginn und die Zugangsdaten, die wir Ihnen zuweisen. Zahlungsdaten werden vom jeweiligen Zahlungsdienstleister bei der Zahlung verarbeitet. Wir speichern diese Angaben, solange es für Vertrag, Support und gesetzliche Aufbewahrungspflichten nötig ist.' },
      { t: 'h2', x: 'Speicherdauer' },
      { t: 'p', x: 'Anfragen ohne Vertrag löschen wir, wenn sie erledigt sind und keine Aufbewahrungspflicht besteht. Vertragsdaten bewahren wir so lange auf, wie das Gesetz es verlangt.' },
      { t: 'h2', x: 'Ihre Rechte' },
      { t: 'ul', items: [
        'Auskunft über die gespeicherten Daten',
        'Berichtigung unrichtiger Daten',
        'Löschung und Einschränkung der Verarbeitung',
        'Datenübertragbarkeit',
        'Widerspruch gegen Verarbeitung auf Grundlage berechtigter Interessen',
        'Beschwerde bei einer Datenschutz-Aufsichtsbehörde',
      ] },
      { t: 'p', x: `Schreiben Sie dazu an ${legal.email}.` },
      stand,
    ],
  }),

  agb: () => ({
    meta: 'agb',
    h1: 'Allgemeine Geschäftsbedingungen',
    lead: 'Diese Bedingungen gelten für Bestellungen bei IPTV Germany VIP.',
    blocks: [
      { t: 'h2', x: '1. Geltungsbereich und Anbieter' },
      { t: 'p', x: `Anbieter ist ${operatorText()}. Kontakt: ${legal.email}. Diese AGB gelten für alle Verträge über IPTV-Zugänge, die Sie über unsere Website und WhatsApp schließen.` },
      { t: 'h2', x: '2. Leistung' },
      { t: 'p', x: 'Wir stellen Ihnen für die gebuchte Laufzeit einen IPTV-Zugang mit Zugangsdaten für Xtream Codes und M3U bereit. Der Zugang umfasst eine Senderliste mit 40.000+ Live-Sendern und 200.000+ Filmen und Serien, in 4K und Full HD, mit TV-Programm (EPG). Einzelne Sender und Titel können wechseln. Die Senderliste ändert sich, ein bestimmter Sender ist nicht zugesagt. Die genannte Server-Verfügbarkeit von 99,9 % bezieht sich auf unsere Server, nicht auf Ihren Internetanschluss, Ihr Gerät oder Apps von Dritten.' },
      { t: 'h2', x: '3. Vertragsschluss per WhatsApp' },
      { t: 'p', x: 'Die Darstellung der Tarife auf der Website ist kein verbindliches Angebot. Sie geben Ihr Angebot ab, indem Sie über den Bestell-Button eine WhatsApp-Nachricht mit Tarif, Laufzeit und Zahl der Geräte senden. Der Vertrag kommt zustande, wenn wir die Bestellung bestätigen oder den Zugang freischalten. Die Bestätigung mit Ihrer Zustimmung zum sofortigen Leistungsbeginn senden wir Ihnen per WhatsApp oder E-Mail.' },
      { t: 'h2', x: '4. Kostenloser Test' },
      { t: 'p', x: 'Einen kostenlosen Testzugang erhalten Sie auf Anfrage über WhatsApp. Der Test ist unverbindlich und führt nicht zu einem Abo. Dauer und Umfang nennen wir bei der Freischaltung.' },
      { t: 'h2', x: '5. Laufzeit und Preise' },
      { t: 'p', x: 'Die Laufzeit beträgt 3, 6 oder 12 Monate ab Freischaltung. Eine Verlängerung erfolgt durch eine neue Bestellung. Alle Preise gelten in Euro, für die gewählte Laufzeit insgesamt:' },
      { t: 'ul', items: priceLines() },
      { t: 'p', x: 'Maßgeblich ist der Preis, der bei Ihrer Bestellung bei den [Preisen für das IPTV-Abo](/iptv-abo-preise/) steht.' },
      { t: 'h2', x: '6. Zahlung' },
      { t: 'p', x: 'Die Zahlung erfolgt vor der Freischaltung. Die verfügbaren Zahlungsarten nennen wir Ihnen im WhatsApp-Chat bei der Bestellung.' },
      { t: 'h2', x: '7. Leistungsbeginn und Widerruf' },
      { t: 'p', x: `Als Verbraucher haben Sie ein gesetzliches Widerrufsrecht von 14 Tagen. Es erlischt vorzeitig, wenn die Voraussetzungen erfüllt sind, die in der [Widerrufsbelehrung](/widerruf/) stehen. ${terms.consent} Die [Einzelheiten zum Widerruf](/widerruf/) stehen in der Belehrung.` },
      { t: 'h2', x: '8. Rückerstattung innerhalb von 5 Tagen' },
      { t: 'p', x: `${terms.refund} Das ist eine freiwillige Zusage von uns, die zum gesetzlichen Widerrufsrecht hinzukommt und es nicht ersetzt. So gehen Sie vor: Melden Sie das Problem innerhalb der 5 Tage nach Kauf auf WhatsApp, beschreiben Sie es und geben Sie uns die Möglichkeit, es mit Ihnen zu lösen. Gelingt das nicht, erstatten wir den Betrag.` },
      { t: 'h2', x: '9. Pflichten des Kunden' },
      { t: 'p', x: 'Bitte geben Sie Ihre Zugangsdaten nicht an Dritte weiter. Sie dürfen den Zugang nur auf so vielen Geräten gleichzeitig nutzen, wie Ihr Tarif vorsieht: ein, zwei oder drei Geräte.' },
      { t: 'h2', x: '10. Haftung' },
      { t: 'p', x: 'Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper und Gesundheit und nach dem Produkthaftungsgesetz. Bei leicht fahrlässiger Verletzung einer wesentlichen Vertragspflicht haften wir begrenzt auf den vorhersehbaren, vertragstypischen Schaden. Im Übrigen ist die Haftung ausgeschlossen.' },
      { t: 'h2', x: '11. Schlussbestimmungen' },
      { t: 'p', x: 'Es gilt das Recht der Bundesrepublik Deutschland. Zwingende Verbraucherschutzvorschriften des Staates, in dem Sie Ihren gewöhnlichen Aufenthalt haben, bleiben unberührt. Sind einzelne Bestimmungen unwirksam, bleiben die übrigen wirksam.' },
      stand,
    ],
  }),

  widerruf: () => ({
    meta: 'widerruf',
    h1: 'Widerrufsbelehrung',
    lead: 'Als Verbraucher können Sie Ihren Vertrag innerhalb von 14 Tagen widerrufen. Unten steht, wann dieses Recht vorzeitig erlischt, und wie sich unsere Rückerstattung innerhalb von 5 Tagen dazu verhält.',
    blocks: [
      { t: 'h2', x: 'Widerrufsrecht' },
      { t: 'p', x: 'Sie haben das Recht, binnen 14 Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt 14 Tage ab dem Tag des Vertragsschlusses.' },
      { t: 'p', x: `Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (${operatorText()}, E-Mail: ${legal.email}) mittels einer eindeutigen Erklärung über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren, zum Beispiel per E-Mail. Sie können das unten stehende Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist. Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.` },
      { t: 'h2', x: 'Folgen des Widerrufs' },
      { t: 'p', x: 'Wenn Sie den Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen 14 Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf bei uns eingegangen ist. Für die Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart. In keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.' },
      { t: 'p', x: 'Haben Sie verlangt, dass die Dienstleistung während der Widerrufsfrist beginnen soll, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.' },
      { t: 'h2', x: 'Vorzeitiges Erlöschen des Widerrufsrechts' },
      { t: 'p', x: 'Der IPTV-Zugang ist ein digitales Angebot. Ihr Widerrufsrecht erlischt mit Beginn der Leistung, wenn alle drei Voraussetzungen erfüllt sind:' },
      { t: 'ol', items: [
        'Sie haben vor der Zahlung ausdrücklich zugestimmt, dass wir sofort mit der Leistung beginnen, noch vor Ablauf der Widerrufsfrist.',
        'Sie haben bestätigt, dass Sie wissen, dass Sie dadurch Ihr Widerrufsrecht mit Beginn der Leistung verlieren.',
        'Wir haben Ihnen den Vertrag mit dieser Zustimmung auf einem dauerhaften Datenträger bestätigt, zum Beispiel per WhatsApp oder E-Mail nach der Bestellung.',
      ] },
      { t: 'p', x: `Sie geben Zustimmung und Bestätigung mit dem Absenden der Bestell-Nachricht ab. Sie lautet: „${terms.consentOrder}“ Neben jedem Bestell-Button steht dazu der Hinweis: ${terms.consent}` },
      { t: 'h2', x: 'Unsere Rückerstattung innerhalb von 5 Tagen' },
      { t: 'p', x: `${terms.refund} Diese Zusage gilt zusätzlich und unabhängig vom gesetzlichen Widerrufsrecht. Sie ersetzt es nicht und schränkt es nicht ein. Die Bedingungen stehen in Punkt 8 der [AGB](/agb/).` },
      { t: 'h2', x: 'Muster-Widerrufsformular' },
      { t: 'p', x: '(Wenn Sie den Vertrag widerrufen wollen, füllen Sie bitte dieses Formular aus und senden Sie es zurück.)' },
      { t: 'ul', items: [
        `An ${operatorText()}, E-Mail: ${legal.email}`,
        'Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden Dienstleistung: ____',
        'Bestellt am (*) / erhalten am (*): ____',
        'Name des/der Verbraucher(s): ____',
        'Anschrift des/der Verbraucher(s): ____',
        'Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier): ____',
        'Datum: ____',
      ] },
      { t: 'p', x: '(*) Unzutreffendes streichen.' },
      stand,
    ],
  }),
};

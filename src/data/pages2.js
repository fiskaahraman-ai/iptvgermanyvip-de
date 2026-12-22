// Weitere Inhaltsseiten (Upgrade 22. Dezember 2026). Fakten und Quellen: research-notes/iptvgermanyvip-de.md
import { terms } from '@/config/site';
import { activePlans, screenOptions, eur, perMonth, included } from '@/lib/plans';

const C = (label, href) => ({ label, href });
const home = C('Startseite', '/');
const priceRows = activePlans.map((p) => [`${p.months} Monate`, ...screenOptions.map((n) => `${eur(p.prices[n])} gesamt`)]);
const consent = { t: 'note', x: `${terms.consent} ${terms.refund}` };
const testCta = (extra = '') => ({ title: 'Erst testen, dann entscheiden', text: `Schreiben Sie uns Ihr Gerät, wir schicken den Testzugang.${extra}`, waText: 'Guten Tag, ich möchte IPTV Germany VIP kostenlos testen. Mein Gerät ist: ', waLabel: 'Test auf WhatsApp anfragen' });

export const morePages = {
  // ---------- Kaufen und Abo ----------
  'iptv-anbieter-deutschland': {
    meta: 'anbieter',
    crumbs: [home, C('IPTV Anbieter Deutschland', '/iptv-anbieter-deutschland/')],
    h1: 'IPTV Anbieter Deutschland: So prüfen Sie einen Anbieter, bevor Sie zahlen',
    lead: 'Wer einen IPTV Anbieter Deutschland sucht, findet viele Angebote und wenig Vergleichbares. Mit fünf Prüfpunkten beurteilen Sie jeden Anbieter selbst: Test, Senderliste, Abendbetrieb, Support und klare Preise.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-anbieter-deutschland-vergleich-sofa' },
        { t: 'h2', x: 'Fünf Prüfpunkte für den IPTV Anbieter Deutschland' },
        { t: 'cards', cols: 3, items: [
          { title: 'Test vor dem Kauf', body: 'Gibt es einen Testzugang, den Sie auf Ihrem eigenen Gerät ausprobieren dürfen?' },
          { title: 'Senderliste ansehen', body: 'Sind die deutschen Sender, die Sie schauen, in der Liste und nach Gruppen sortiert?' },
          { title: 'Ruhiges Bild am Abend', body: 'Läuft das Bild auch zur Hauptsendezeit ruhig, wenn das Heimnetz voll ist?' },
          { title: 'Hilfe auf Deutsch', body: 'Antwortet der Support verständlich und wann? Stellen Sie im Test eine Frage.' },
          { title: 'Preise ohne Rätsel', body: 'Stehen Laufzeit, Geräte und Gesamtpreis offen auf der Seite?' },
        ] },
      ] },
      { alt: true, blocks: [
        { t: 'h2', x: 'Prüftabelle: gute Antwort und Warnzeichen' },
        { t: 'table', caption: 'Fünf Prüfpunkte beim Anbieter', head: ['Prüfpunkt', 'Gute Antwort', 'Warnzeichen'], rows: [
          ['Test', 'Testzugang auf Anfrage, ohne Zahlung', 'Test nur gegen Vorkasse'],
          ['Senderliste', 'Liste im Test sichtbar, Gruppen klar benannt', 'Pauschale Zahlen ohne Einblick'],
          ['Abendbetrieb', 'Sie prüfen zur gewohnten Fernsehzeit', 'Test nur vormittags erlaubt'],
          ['Support', 'Antwort auf Deutsch, Schritt für Schritt', 'Nur Vorlagen auf Englisch'],
          ['Preise', 'Alle Tarife mit Euro-Betrag sichtbar', 'Preis erst nach der Anfrage'],
        ] },
        { t: 'img', name: 'iptv-anbieter-kriterien-pruefschema-diagramm' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Wie IPTV Germany VIP die fünf Punkte beantwortet' },
        { t: 'ul', items: [
          'Kostenloser Test auf Anfrage über WhatsApp, siehe [IPTV Test kostenlos](/iptv-test-kostenlos/).',
          'Deutsche Sender nach Kategorien, nachzulesen in der [Senderübersicht](/deutsche-sender-iptv/).',
          'Hilfe auf Deutsch per WhatsApp, rund um die Uhr.',
          'Alle neun Preise offen sichtbar unter [IPTV Abo Preise erklärt](/iptv-abo-preise/).',
          `${terms.refund}`,
        ] },
        { t: 'h2', x: 'Der nächste Schritt' },
        { t: 'p', x: 'Ob wir für Sie der richtige IPTV Anbieter Deutschland sind, zeigt am besten der Test auf Ihrem Gerät. Gehen Sie die Prüftabelle dabei Zeile für Zeile durch.' },
        { t: 'related', keys: ['kaufen', 'abo', 'test'] },
      ] },
    ],
    cta: testCta(),
  },

  'iptv-kaufen': {
    meta: 'kaufen',
    crumbs: [home, C('IPTV kaufen', '/iptv-kaufen/')],
    h1: 'IPTV kaufen: Der Ablauf von der Anfrage bis zu den Zugangsdaten',
    lead: 'Wenn Sie IPTV kaufen möchten, läuft das bei uns in fünf Schritten über WhatsApp: Test anfragen, Zugang prüfen, Laufzeit wählen, bestellen und die Zugangsdaten erhalten. Bezahlt wird erst, wenn der Test Sie überzeugt hat.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-kaufen-ablauf-test-bis-zugang-diagramm' },
        { t: 'h2', x: 'IPTV kaufen in fünf Schritten' },
        { t: 'steps', items: [
          { title: 'Test anfragen', body: 'Schreiben Sie uns auf [WhatsApp](wa:trial), welches Gerät Sie haben.' },
          { title: 'Zugang prüfen', body: 'Richten Sie das Gerät mit der [Anleitung zum Einrichten](/iptv-einrichten/) ein und prüfen Sie Sender, Bild und TV-Programm.' },
          { title: 'Laufzeit wählen', body: 'Wählen Sie 3, 6 oder 12 Monate und die Zahl der Geräte in der [Preisübersicht](/iptv-abo-preise/).' },
          { title: 'Bestellung senden', body: 'Der Bestellbutton öffnet WhatsApp mit einer vorbereiteten Nachricht. Vor dem Senden gilt die Zustimmung unten.' },
          { title: 'Zugangsdaten erhalten', body: 'Die Zahlung erfolgt vor der Freischaltung, die Zahlungsarten nennen wir im Chat. Danach schicken wir die Zugangsdaten auf WhatsApp.' },
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Zustimmung zum sofortigen Start und Rückerstattung' },
        consent,
        { t: 'h2', x: 'Was Sie vor dem Kauf bereithalten sollten' },
        { t: 'ul', items: [
          'Ihr Gerät und die Modellbezeichnung, damit wir die passende Anleitung nennen.',
          'Eine Vorstellung, wie viele Geräte gleichzeitig schauen sollen.',
          'Einen Blick auf die Leitung: Für 4K lesen Sie [IPTV 4K](/iptv-4k/).',
        ] },
        { t: 'img', name: 'iptv-kaufen-vorbereitung-wohnzimmer' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Häufige Fehler beim Kauf' },
        { t: 'table', caption: 'Drei typische Fehler und die Lösung', head: ['Fehler', 'Folge', 'Besser'], rows: [
          ['Ohne Test bestellen', 'Das Gerät passt nicht zur App', 'Erst den [kostenlosen Test](/iptv-test-kostenlos/) nutzen'],
          ['Zu wenige Geräte gewählt', 'Zweiter Fernseher bleibt schwarz', 'Gleichzeitige Nutzer vorab zählen'],
          ['Nur auf den Preis schauen', 'Gute Technik wird übersehen', '[IPTV Anbieter Deutschland](/iptv-anbieter-deutschland/) nach fünf Punkten prüfen'],
        ] },
        { t: 'p', x: 'Wer IPTV kaufen will, spart sich Ärger mit diesem Ablauf. Die Details zu Laufzeit und Geräten stehen beim Thema [IPTV Abo](/iptv-abo/).' },
        { t: 'related', keys: ['abo', 'preise', 'anbieter'] },
      ] },
    ],
    cta: testCta(),
  },

  'iptv-abo': {
    meta: 'abo',
    crumbs: [home, C('IPTV Abo', '/iptv-abo/')],
    h1: 'IPTV Abo: Laufzeit, Geräte und was in jedem Tarif enthalten ist',
    lead: `Ein IPTV Abo besteht aus drei Entscheidungen: Laufzeit (3, 6 oder 12 Monate), Zahl der Geräte (1, 2 oder 3) und dem Gerät, auf dem Sie schauen. Der niedrigste Monatspreis liegt bei ${perMonth(activePlans[2].prices[1], 12)} im 12-Monats-Tarif für ein Gerät.`,
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-abo-fernsehabend-sofa-laufzeit' },
        { t: 'h2', x: 'Das IPTV Abo in drei Laufzeiten' },
        { t: 'cards', cols: 3, items: activePlans.map((p) => ({ title: `Laufzeit ${p.months} Monate im Überblick`, body: `${eur(p.prices[1])} für ein Gerät, das sind ${perMonth(p.prices[1], p.months)} im Monat.` })) },
        { t: 'img', name: 'iptv-abo-monatspreis-vergleich-balken-diagramm' },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Alle Preise nach Laufzeit und Geräten' },
        { t: 'table', caption: 'Preise des IPTV Abos in Euro', head: ['Laufzeit', '1 Gerät', '2 Geräte', '3 Geräte'], rows: priceRows },
        { t: 'p', x: 'Zwei Geräte kosten das Doppelte eines Geräts abzüglich 10 %, drei Geräte das 2,5-Fache. Die Karten mit Umschalter stehen unter [IPTV Abo Preise erklärt](/iptv-abo-preise/).' },
        { t: 'h2', x: 'Was jedes Abo enthält' },
        { t: 'ul', items: included },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'So wählen Sie die passende Laufzeit' },
        { t: 'ul', items: [
          '**3 Monate:** zum Einstieg, wenn Sie nach dem Test noch Zeit zum Eingewöhnen brauchen.',
          '**6 Monate:** wenn Sie sicher sind, dass Gerät und Leitung passen.',
          '**12 Monate:** der niedrigste Monatspreis, sinnvoll für den dauerhaften Einsatz.',
        ] },
        { t: 'h2', x: 'Häufige Fragen vor der Wahl der Laufzeit' },
        { t: 'faq', items: [
          { q: 'Wie lange läuft ein Abo, und verlängert es sich selbst?', a: 'Die Laufzeit beträgt 3, 6 oder 12 Monate. Nach Ablauf endet der Zugang, sofern Sie nicht erneut bestellen. Eine stille Verlängerung gibt es nicht.' },
          { q: 'Kann ich später mehr Geräte dazubuchen?', a: 'Ja. Schreiben Sie uns auf [WhatsApp](wa:general), welche Zahl an Geräten Sie brauchen, wir nennen Ihnen den Preis für die Restlaufzeit.' },
          { q: 'Muss ich vorher testen?', a: 'Nein, aber wir raten dazu. Der Test zeigt, ob Gerät, Leitung und Senderliste zu Ihnen passen, und kostet nichts.' },
        ] },
        consent,
        { t: 'p', x: 'Wer das IPTV Abo wählt, bestellt über WhatsApp. Der Weg dorthin steht unter [IPTV kaufen](/iptv-kaufen/), die Vertragsbedingungen in den [AGB](/agb/).' },
        { t: 'related', keys: ['kaufen', 'preise', 'vier'] },
      ] },
    ],
    cta: testCta(),
  },

  'iptv-4k': {
    meta: 'vier',
    crumbs: [home, C('IPTV 4K', '/iptv-4k/')],
    h1: 'IPTV 4K: Was Ihr Fernseher und Ihre Leitung für Ultra HD brauchen',
    lead: 'IPTV 4K klappt, wenn drei Dinge stimmen: ein Fernseher mit 4K-Anzeige, ein Gerät mit 4K-Wiedergabe und eine Leitung, die den Datenstrom trägt. Netflix nennt für 4K 15 Mbit/s je Stream, für Full HD 5 Mbit/s. Das gilt als Richtwert auch für IPTV.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-4k-ultra-hd-fernseher-bild' },
        { t: 'h2', x: 'IPTV 4K: Checkliste für Fernseher und Gerät' },
        { t: 'steps', items: [
          { title: 'Fernseher prüfen', body: 'Das Datenblatt nennt „4K“ oder „Ultra HD“. Der HDMI-Eingang, an dem das Gerät hängt, muss 4K annehmen.' },
          { title: 'Wiedergabegerät prüfen', body: 'Stick, Box oder Fernseher-App müssen 4K ausgeben. Ein Fire TV Stick 4K oder eine Android-Box mit 4K sind Beispiele.' },
          { title: 'Leitung messen', body: 'Messen Sie die Geschwindigkeit am Gerät, nicht am Router, und rechnen Sie mit Reserve.' },
          { title: 'Sender in 4K suchen', body: 'Welche Sender 4K liefern, zeigt die Liste im [Testzugang](/iptv-test-kostenlos/).' },
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Bandbreite für 4K: ein Rechenbeispiel' },
        { t: 'img', name: 'iptv-4k-bandbreite-balken-diagramm' },
        { t: 'table', caption: 'Rechenbeispiel für einen Haushalt', head: ['Situation', 'Rechnung', 'Ergebnis'], rows: [
          ['Ein 4K-Stream', '15 Mbit/s', '15 Mbit/s'],
          ['Zwei 4K-Streams zugleich', '2 x 15 Mbit/s', '30 Mbit/s'],
          ['Zwei 4K-Streams und ein Full-HD-Stream', '2 x 15 + 5 Mbit/s', '35 Mbit/s'],
        ] },
        { t: 'p', x: 'Dazu kommt Reserve für andere Geräte im Haus. Die vollständige Rechnung steht im Beitrag [IPTV Bandbreite 4K erklärt](/blog/iptv-bandbreite-4k/).' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Wenn das 4K-Bild stockt' },
        { t: 'ul', items: [
          'Gerät per LAN-Kabel anschließen statt per WLAN.',
          'In der Player-App die Auflösung eines Senders testweise senken und prüfen, ob es hilft.',
          'Die [Prüfliste gegen Ruckeln](/blog/iptv-ruckelt/) abarbeiten.',
        ] },
        { t: 'img', name: 'iptv-4k-senderkacheln-uhd-oberflaeche' },
        { t: 'p', x: 'IPTV 4K ist kein Schalter, sondern ein Zusammenspiel von Anzeige, Gerät und Leitung. Prüfen Sie es im Test, bevor Sie ein [IPTV Abo erklärt](/iptv-abo/) wählen.' },
        { t: 'related', keys: ['bandbreite', 'box', 'preise'] },
      ] },
    ],
    cta: testCta(),
  },

  'm3u-liste-deutsch': {
    meta: 'm3u',
    crumbs: [home, C('M3U Liste deutsch', '/m3u-liste-deutsch/')],
    h1: 'M3U Liste deutsch: So lesen und prüfen Sie Ihre Wiedergabeliste',
    lead: 'Eine M3U Liste deutsch ist eine Textdatei, die Sender mit ihrer Stream-Adresse und ihrer Gruppe auflistet. Dieser Beitrag zeigt, wie so eine Liste aufgebaut ist, wie Sie die deutschen Sender darin finden und wie Sie Fehler erkennen.',
    sections: [
      { blocks: [
        { t: 'img', name: 'm3u-liste-deutsch-aufbau-wiedergabeliste' },
        { t: 'h2', x: 'Aufbau einer M3U Liste deutsch' },
        { t: 'p', x: 'M3U ist laut Wikipedia eine einfache Textdatei mit Wiedergabelisten-Einträgen. Jeder Sender belegt zwei Zeilen: eine Beschreibung und eine Adresse. Das Beispiel nutzt Platzhalter, keine echten Daten.' },
        { t: 'code', x: '#EXTM3U\n#EXTINF:-1 tvg-id="" group-title="Deutschland",Beispielsender Eins\nhttp://server.example/live/BENUTZER/PASSWORT/1001.ts' },
        { t: 'table', caption: 'Die Teile eines M3U-Eintrags', head: ['Teil', 'Bedeutung'], rows: [
          ['#EXTM3U', 'Kennzeichnet die Datei als erweiterte Wiedergabeliste'],
          ['#EXTINF', 'Beschreibung des Senders: Laufzeit, Gruppe, Name'],
          ['group-title', 'Die Gruppe, zum Beispiel „Deutschland“'],
          ['Adresse', 'Der Stream, bei Zugängen mit Benutzername und Passwort darin'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Deutsche Sender in der Liste finden' },
        { t: 'ol', items: [
          'Öffnen Sie die Liste in einer Player-App oder in VLC, siehe [IPTV PC einrichten](/iptv-einrichten/iptv-pc-mac/).',
          'Suchen Sie die Gruppe „Deutschland“ oder eine ähnlich benannte Gruppe.',
          'Prüfen Sie, ob ARD, ZDF, RTL, ProSieben, Sat.1 und VOX darin stehen.',
          'Öffnen Sie zwei Sender und prüfen Sie Bild, Ton und das TV-Programm.',
        ] },
        { t: 'img', name: 'm3u-adresse-in-der-app-eintragen-diagramm' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Fehler in der Liste erkennen' },
        { t: 'table', caption: 'Typische Fehler und die Lösung', head: ['Beobachtung', 'Mögliche Ursache', 'Lösung'], rows: [
          ['Liste bleibt leer', 'Adresse unvollständig kopiert', 'Ganze Zeile ohne Leerzeichen einfügen'],
          ['Sender ohne Programm', 'EPG nicht geladen', 'Liste neu laden, siehe [IPTV EPG](/blog/iptv-epg/)'],
          ['Einzelner Sender startet nicht', 'Problem bei genau diesem Stream', 'Name und Uhrzeit dem Support melden'],
        ] },
        { t: 'note', x: 'Die Adresse enthält Ihre Zugangsdaten. Geben Sie sie nicht weiter und stellen Sie sie nicht in Foren.' },
        { t: 'p', x: 'Mit der eigenen M3U Liste deutsch können Sie jeden Player nutzen. Den Unterschied zu Xtream Codes erklärt der Beitrag [M3U Playlist IPTV oder Xtream Codes](/blog/m3u-playlist-iptv-xtream-codes/).' },
        { t: 'related', keys: ['xtream', 'epg', 'app'] },
      ] },
    ],
    cta: testCta(),
  },

  'iptv-box': {
    meta: 'box',
    crumbs: [home, C('IPTV Box', '/iptv-box/')],
    h1: 'IPTV Box: Welche Box zu Ihrem Fernseher passt und wie Sie sie anschließen',
    lead: 'Eine IPTV Box macht aus jedem Fernseher mit HDMI-Anschluss ein IPTV-Gerät. Es gibt drei Arten: die Android-Box, die MAG Box mit Portal und die Formuler Box mit eigener App. Die Tabelle zeigt, welche zu welchem Zugang passt.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-box-set-top-box-fernbedienung' },
        { t: 'h2', x: 'Drei Arten von IPTV Box im Vergleich' },
        { t: 'table', caption: 'Box-Arten und passende Zugangsart', head: ['Box', 'Zugangsart', 'Anleitung'], rows: [
          ['Android Box', 'Xtream Codes oder M3U in einer App', '[IPTV Android Box einrichten](/iptv-einrichten/iptv-android-box/)'],
          ['MAG Box', 'Portal-Adresse, vorher klären', '[IPTV MAG Box einrichten](/iptv-einrichten/iptv-mag-box/)'],
          ['Formuler', 'Xtream Codes oder M3U in MYTVOnline', '[IPTV Formuler einrichten](/iptv-einrichten/iptv-formuler/)'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'So schließen Sie die Box an' },
        { t: 'img', name: 'iptv-box-anschluss-router-hdmi-diagramm' },
        { t: 'steps', items: [
          { title: 'HDMI-Kabel einstecken', body: 'Verbinden Sie die Box mit einem freien HDMI-Eingang des Fernsehers und wählen Sie den Eingang per Fernbedienung.' },
          { title: 'Netzwerk herstellen', body: 'Ein LAN-Kabel zum Router ist stabiler als WLAN. Ohne Kabel wählen Sie das 5-GHz-Netz.' },
          { title: 'Strom anschließen', body: 'Nutzen Sie das mitgelieferte Netzteil und warten Sie, bis der Startbildschirm erscheint.' },
          { title: 'App und Zugang einrichten', body: 'Weiter mit der Anleitung zu Ihrer Boxart, siehe Tabelle oben.' },
        ] },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Worauf Sie vor dem Kauf einer IPTV Box achten' },
        { t: 'ul', items: [
          'Die Box hat einen App-Store, damit eine Player-App aufspielbar ist.',
          'Sie unterstützt 4K, wenn Ihr Fernseher es kann, siehe [IPTV 4K erklärt](/iptv-4k/).',
          'Sie hat einen LAN-Anschluss, nicht nur WLAN.',
        ] },
        { t: 'img', name: 'iptv-box-hdmi-anschluss-regal' },
        { t: 'p', x: 'Eine IPTV Box ist die ruhigste Lösung für ältere Fernseher. Wer lieber einen Stick möchte, liest die [Fire-TV-Anleitung](/iptv-einrichten/iptv-fire-tv-stick/).' },
        { t: 'related', keys: ['geraete', 'app', 'vier'] },
      ] },
    ],
    cta: testCta(),
  },

  // ---------- App-Übersicht ----------
  'iptv-app': {
    meta: 'app',
    crumbs: [home, C('IPTV App', '/iptv-app/')],
    h1: 'IPTV App: Vier Player im Vergleich, mit Stores und Anmeldeart',
    lead: 'Eine IPTV App ist ein Player, der Ihre Zugangsdaten annimmt und die Sender anzeigt. Sie bringt selbst keine Sender mit. Die Tabelle vergleicht vier Apps, die wir geprüft haben, mit dem Stand der Quellen vom 22. Dezember 2026.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-app-startbildschirm-player-auswahl' },
        { t: 'h2', x: 'Vier IPTV Apps auf einen Blick' },
        { t: 'table', caption: 'IPTV Apps im Vergleich, Stand 22. Dezember 2026', head: ['App', 'Geräte', 'Anmeldung', 'Kosten'], rows: [
          ['IPTV Smarters Pro', 'iPhone, iPad, Apple TV laut App-Store-Eintrag', 'M3U- und JSON-Playlists, Xtream Codes je Version', 'Kostenlos mit In-App-Kauf'],
          ['TiviMate', 'Android-basierte Geräte, etwa Android TV und Fire TV', 'Xtream Codes oder M3U', 'Kostenlos, Premium zusätzlich'],
          ['IBO Player', 'Samsung und LG Fernseher', 'Geräte-ID und Device Key, Liste im Webportal', 'Testzeit, dann Aktivierung'],
          ['Smart IPTV', 'Samsung, LG, Android, Fire TV', 'MAC-Adresse oder Geräte-ID, Liste im Webportal', 'Beträge beim Hersteller prüfen'],
        ] },
        { t: 'note', x: 'Store-Angebote ändern sich, und sie unterscheiden sich je nach Land und Gerät. Wenn eine App fehlt, ist das kein Fehler Ihres Geräts: Wählen Sie eine andere Player-App mit Xtream-Codes- oder M3U-Unterstützung.' },
      ] },
      { alt: true, blocks: [
        { t: 'h2', x: 'Die vier Anleitungen zu den IPTV Apps' },
        { t: 'cards', cols: 2, items: [
          { title: 'IPTV Smarters Pro für Apple-Geräte', body: 'Für iPhone, iPad und Apple TV, mit Stores und Kosten im Überblick.', href: '/iptv-app/iptv-smarters-pro-einrichten/', linkText: 'Anleitung: IPTV Smarters Pro einrichten' },
          { title: 'TiviMate für Android TV und Fire TV', body: 'Für Android TV und Fire TV, mit kostenloser Version und Premium.', href: '/iptv-app/tivimate-einrichten/', linkText: 'Anleitung: TiviMate einrichten' },
          { title: 'IBO Player für Samsung und LG', body: 'Für Samsung und LG, Anmeldung über Geräte-ID und Webportal.', href: '/iptv-app/ibo-player-einrichten/', linkText: 'Anleitung: IBO Player einrichten' },
          { title: 'Smart IPTV für Samsung, LG und Android', body: 'Für Samsung, LG und Android, mit Versionen nach System.', href: '/iptv-app/smart-iptv-einrichten/', linkText: 'Anleitung: Smart IPTV einrichten' },
        ] },
        { t: 'img', name: 'iptv-app-bedienung-auf-dem-handy' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Was Sie vor dem Download klären' },
        { t: 'cards', cols: 3, items: [
          { title: 'Welches System hat Ihr Gerät', body: 'Tizen bei Samsung, webOS bei LG, Android TV bei Sony und Philips, Fire OS beim Stick von Amazon, tvOS beim Apple TV. Jedes System hat einen eigenen Store.' },
          { title: 'Wie melden Sie sich an', body: 'Mit Xtream Codes tragen Sie drei Felder ein, mit M3U eine Adresse, bei Webportalen nur eine Geräte-ID. Ihr Zugang unterstützt die ersten beiden.' },
          { title: 'Was darf die Lösung kosten', body: 'Manche Player sind kostenlos, andere verlangen einen Einmalbetrag oder ein Premium-Abo. Den aktuellen Preis zeigt immer der Store, nicht diese Seite.' },
        ] },
        { t: 'h2', x: 'So wählen Sie die IPTV App für Ihr Gerät' },
        { t: 'ol', items: [
          'Prüfen Sie, welches System Ihr Gerät hat: Tizen, webOS, Android TV, Fire OS oder tvOS.',
          'Öffnen Sie den Store des Geräts und suchen Sie die App.',
          'Prüfen Sie, ob die App Xtream Codes oder M3U unterstützt.',
          'Testen Sie sie mit dem kostenlosen [Testzugang](/iptv-test-kostenlos/).',
        ] },
        { t: 'p', x: 'Eine IPTV App ist nur so gut wie ihr Zusammenspiel mit dem Zugang. Eine Entscheidungshilfe steht im Beitrag [Beste IPTV App](/blog/beste-iptv-app/).' },
        { t: 'related', keys: ['bestapp', 'xtream', 'geraete'] },
      ] },
    ],
    cta: testCta(),
  },

  // ---------- Sendergruppen ----------
  'ard-zdf-iptv': {
    meta: 'ardzdf',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/'), C('ARD ZDF IPTV', '/ard-zdf-iptv/')],
    h1: 'ARD ZDF IPTV: Die öffentlichen Sender und was sich 2027 ändert',
    lead: 'Mit ARD ZDF IPTV schauen Sie Das Erste, die Dritten Programme, das ZDF und die gemeinsamen Sender wie 3sat, arte, KiKA und phoenix. Zum Jahreswechsel 2026/2027 ändern sich mehrere Digitalkanäle: Wir zeigen, welche, mit Stand 22. Dezember 2026.',
    sections: [
      { blocks: [
        { t: 'img', name: 'ard-zdf-iptv-fernsehabend-vollprogramm' },
        { t: 'h2', x: 'ARD ZDF IPTV: Sender im Überblick' },
        { t: 'logos', items: ['das-erste-senderlogo', 'zdf-senderlogo', 'dreisat-senderlogo', 'kika-senderlogo', 'arte-senderlogo', 'phoenix-senderlogo'], label: 'Logos von Das Erste, ZDF, 3sat, KiKA, arte und phoenix' },
        { t: 'table', caption: 'Öffentliche Sender nach Träger', head: ['Gruppe', 'Sender', 'Träger'], rows: [
          ['Vollprogramm', 'Das Erste, ZDF', 'ARD und ZDF'],
          ['Dritte Programme', 'Etwa WDR, NDR, BR, SWR und MDR', 'Landesrundfunkanstalten der ARD'],
          ['Gemeinsame Sender', '3sat, arte, KiKA, phoenix', 'ARD und ZDF, 3sat auch mit SRF und ORF'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Änderungen zum Jahreswechsel 2026 auf 2027' },
        { t: 'img', name: 'ard-zdf-aenderung-jahreswechsel-zeitstrahl-diagramm' },
        { t: 'table', caption: 'Geplante Änderungen laut Medienberichten, Stand 22. Dezember 2026', head: ['Sender', 'Was geschieht'], rows: [
          ['ARD alpha, tagesschau24, ONE', 'Enden Ende 2026 als lineare Sender'],
          ['ZDFneo, ZDFinfo', 'Laufen ab Januar 2027 als gemeinsame Sender „neo“ und „info“'],
          ['phoenix', 'Wird umgebaut, die Leitung geht an die ARD'],
          ['3sat, arte, KiKA', 'Bleiben im Programm 2027'],
        ] },
        { t: 'note', x: 'Die Einzelheiten können sich noch ändern. Was in Ihrer Senderliste steht, sehen Sie im Test, wir versprechen keinen einzelnen Sender.' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'So finden Sie ARD und ZDF in der App' },
        { t: 'ol', items: [
          'Öffnen Sie die Gruppe „Deutschland“ in Ihrer Player-App.',
          'Suchen Sie „Das Erste“ oder „ZDF“ mit der Suchfunktion.',
          'Öffnen Sie das TV-Programm, um laufende Sendungen zu sehen, siehe [IPTV EPG erklärt](/blog/iptv-epg/).',
        ] },
        { t: 'p', x: 'ARD ZDF IPTV lässt sich im Test gründlich ansehen. Weitere Gruppen finden Sie bei [RTL Sender IPTV erklärt](/rtl-sender-iptv/) und [ProSieben IPTV erklärt](/prosieben-iptv/).' },
        { t: 'related', keys: ['sender', 'news', 'kinder'] },
      ] },
    ],
    cta: testCta(),
  },

  'rtl-sender-iptv': {
    meta: 'rtl',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/'), C('RTL Sender IPTV', '/rtl-sender-iptv/')],
    h1: 'RTL Sender IPTV: Die Sender der RTL-Gruppe im Überblick',
    lead: 'Unter RTL Sender IPTV fallen RTL, RTL Zwei, VOX, n-tv, Super RTL, Nitro und die kleineren Ableger RTLup, Toggo plus und VOXup. Die Übersicht nennt jeden Sender mit seinem Startdatum, damit Sie die Gruppen in der Liste besser einordnen.',
    sections: [
      { blocks: [
        { t: 'img', name: 'rtl-sender-iptv-senderkacheln-sofa' },
        { t: 'h2', x: 'RTL Sender IPTV: alle Free-TV-Sender der Gruppe' },
        { t: 'logos', items: ['rtl-senderlogo', 'vox-senderlogo', 'n-tv-senderlogo', 'super-rtl-senderlogo'], label: 'Logos von RTL, VOX, n-tv und Super RTL' },
        { t: 'table', caption: 'Free-TV-Sender von RTL Deutschland mit Startdatum (Wikipedia, Stand 11. Dezember 2026)', head: ['Sender', 'Start', 'Schwerpunkt'], rows: [
          ['RTL Television', '2. Januar 1984', 'Vollprogramm'],
          ['VOX', '25. Januar 1993', 'Vollprogramm'],
          ['RTL Zwei', '6. März 1993', 'Vollprogramm'],
          ['n-tv', '30. November 1992', 'Nachrichten'],
          ['Super RTL', '28. April 1995', 'Kinderprogramm'],
          ['Nitro', '1. April 2012', 'Spartensender'],
          ['RTLup, Toggo plus, VOXup', '2016 und 2019', 'Ableger der Gruppe'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Was die Gruppen in der Liste bedeuten' },
        { t: 'cards', cols: 2, items: [
          { title: 'Vollprogramme der RTL-Gruppe', body: 'RTL, VOX und RTL Zwei als Einstieg in den Fernsehabend.' },
          { title: 'Nachrichten und Kinder', body: 'n-tv für Nachrichten, Super RTL und Toggo plus für Kinder, siehe [Kinder Sender IPTV](/kinder-sender-iptv/).' },
        ] },
        { t: 'note', x: 'Welche dieser Sender in Ihrem Zugang liegen, zeigt der Testzugang. Wir nennen hier die Gruppe, versprechen aber keinen einzelnen Sender.' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'RTL-Sender prüfen: drei Punkte im Test' },
        { t: 'ul', items: [
          'Öffnen Sie RTL und VOX zur Hauptsendezeit und achten Sie auf ruhiges Bild.',
          'Öffnen Sie n-tv und prüfen Sie, ob das TV-Programm angezeigt wird.',
          'Schalten Sie zwischen den Sendern hin und her und messen Sie die Wartezeit.',
        ] },
        { t: 'img', name: 'iptv-epg-fehlerbild-ok-gegen-fehler' },
        { t: 'p', x: 'RTL Sender IPTV gehört zur [Senderübersicht](/deutsche-sender-iptv/). Für ARD und ZDF lesen Sie [ARD ZDF IPTV erklärt](/ard-zdf-iptv/).' },
        { t: 'related', keys: ['pro7', 'news', 'test'] },
      ] },
    ],
    cta: testCta(),
  },

  'prosieben-iptv': {
    meta: 'pro7',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/'), C('ProSieben IPTV', '/prosieben-iptv/')],
    h1: 'ProSieben IPTV: Die Sender der ProSiebenSat.1-Gruppe im Überblick',
    lead: 'Mit ProSieben IPTV meinen die meisten die ganze Senderfamilie: ProSieben, Sat.1, kabel eins und vier Spartensender. Die Übersicht ordnet sie nach Schwerpunkt und nennt, was für 2027 angekündigt ist.',
    sections: [
      { blocks: [
        { t: 'img', name: 'prosieben-iptv-abendprogramm-fernseher' },
        { t: 'h2', x: 'ProSieben IPTV: die sieben Free-TV-Sender' },
        { t: 'logos', items: ['prosieben-senderlogo', 'kabel-eins-senderlogo', 'kabel-eins-doku-senderlogo'], label: 'Logos von ProSieben, kabel eins und kabel eins Doku' },
        { t: 'table', caption: 'Free-TV-Sender der ProSiebenSat.1-Gruppe (Wikipedia, Stand 31. Dezember 2025)', head: ['Sender', 'Schwerpunkt'], rows: [
          ['ProSieben', 'Hauptsender der Gruppe'],
          ['Sat.1', 'Hauptsender der Gruppe'],
          ['kabel eins', 'Hauptsender der Gruppe'],
          ['sixx', 'Spartensender'],
          ['ProSieben MAXX', 'Spartensender'],
          ['Sat.1 Gold', 'Spartensender'],
          ['kabel eins Doku', 'Spartensender für Dokumentationen'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Neu angekündigt für 2027' },
        { t: 'p', x: 'Die Gruppe hat für 2027 einen weiteren Sender mit dem Namen Sat.2 angekündigt, der sich auf bekannte deutsche Serienklassiker konzentrieren soll (Quelle: Joyn und TV Movie, Juli 2026). Ob und wann er in Ihrer Senderliste erscheint, zeigen wir Ihnen dann.' },
        { t: 'note', x: 'Wir versprechen keine einzelnen Sender. Maßgeblich ist die Liste, die Sie im Test sehen.' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'ProSieben und Sat.1 im Test prüfen' },
        { t: 'ol', items: [
          'Öffnen Sie in der App die Gruppe „Deutschland“.',
          'Suchen Sie die Sender der Tabelle nach Namen.',
          'Prüfen Sie zur gewohnten Sendezeit Bild und TV-Programm.',
        ] },
        { t: 'img', name: 'iptv-epg-quellen-zeitleiste-diagramm' },
        { t: 'p', x: 'ProSieben IPTV und die Schwesterkanäle sehen Sie im [Testzugang](/iptv-test-kostenlos/). Weitere Familien: [Mehr zu RTL Sender IPTV](/rtl-sender-iptv/) und [ARD ZDF IPTV erklärt](/ard-zdf-iptv/).' },
        { t: 'related', keys: ['sender', 'kinder', 'epg'] },
      ] },
    ],
    cta: testCta(),
  },

  'nachrichtensender-iptv': {
    meta: 'news',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/'), C('Nachrichtensender IPTV', '/nachrichtensender-iptv/')],
    h1: 'Nachrichtensender IPTV: Nachrichten und Dokumentationen im Überblick',
    lead: 'Mit Nachrichtensender IPTV sehen Sie die Nachrichten rund um die Uhr: n-tv, tagesschau24 (noch bis Ende 2026), phoenix und die Informationskanäle von ARD und ZDF. Dokumentationen kommen von kabel eins Doku, 3sat, arte und dem neuen Sender „info“.',
    sections: [
      { blocks: [
        { t: 'img', name: 'nachrichtensender-iptv-morgen-wohnzimmer' },
        { t: 'h2', x: 'Nachrichtensender IPTV: wer sendet was' },
        { t: 'logos', items: ['n-tv-senderlogo', 'phoenix-senderlogo', 'kabel-eins-doku-senderlogo', 'arte-senderlogo'], label: 'Logos von n-tv, phoenix, kabel eins Doku und arte' },
        { t: 'cards', cols: 3, items: [
          { title: 'Nachrichten rund um die Uhr', body: 'n-tv, tagesschau24 (bis Ende 2026) und phoenix für Ereignisse und Debatten.' },
          { title: 'Dokumentationen und Wissen', body: 'kabel eins Doku, 3sat und arte für Wissen, Kultur und Geschichte.' },
          { title: 'Neu ab 2027', body: 'ZDFinfo wird als gemeinsamer Sender „info“ von ARD und ZDF fortgesetzt.' },
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Nachrichten und Dokus im Vergleich' },
        { t: 'table', caption: 'Informationskanäle, Stand 22. Dezember 2026', head: ['Sender', 'Träger', 'Hinweis'], rows: [
          ['n-tv', 'RTL Deutschland', 'Nachrichtensender, seit 1992'],
          ['tagesschau24', 'ARD', 'Endet Ende 2026 als linearer Sender, das Angebot zieht ins Internet'],
          ['phoenix', 'ARD und ZDF', 'Wird umgebaut, die Leitung geht an die ARD'],
          ['ZDFinfo, ab 2027 „info“', 'ARD und ZDF', 'Dokumentationen und Wissen, bündelt laut Berichten die phoenix-Dokus'],
          ['kabel eins Doku', 'ProSiebenSat.1', 'Dokumentationen'],
        ] },
        { t: 'img', name: 'ard-zdf-aenderung-jahreswechsel-zeitstrahl-diagramm' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'So nutzen Sie Nachrichten per IPTV' },
        { t: 'ul', items: [
          'Legen Sie zwei bis drei Nachrichtensender als Favoriten an.',
          'Nutzen Sie das TV-Programm, um Sendezeiten der Hauptausgaben zu finden.',
          'Prüfen Sie nach dem Jahreswechsel, ob ein Sender in Ihrer Liste umbenannt wurde.',
        ] },
        { t: 'p', x: 'Nachrichtensender IPTV eignet sich als schneller Einstieg in den Test. Mehr zu den öffentlichen Sendern steht unter [Mehr zu ARD ZDF IPTV](/ard-zdf-iptv/), zu den Privatsendern bei [RTL Sender IPTV Schritt für Schritt](/rtl-sender-iptv/).' },
        { t: 'related', keys: ['ardzdf', 'sender', 'ausland'] },
      ] },
    ],
    cta: testCta(),
  },

  'kinder-sender-iptv': {
    meta: 'kinder',
    crumbs: [home, C('Deutsche Sender', '/deutsche-sender-iptv/'), C('Kinder Sender IPTV', '/kinder-sender-iptv/')],
    h1: 'Kinder Sender IPTV: KiKA, Super RTL und weitere Kinderkanäle',
    lead: 'Mit Kinder Sender IPTV finden Familien Kinderprogramm in einer eigenen Gruppe: KiKA von ARD und ZDF, Super RTL und Toggo plus von der RTL-Gruppe. Dazu kommen Tipps, wie Sie in der App eine Kindersperre einrichten.',
    sections: [
      { blocks: [
        { t: 'img', name: 'kinder-sender-iptv-familie-sofa' },
        { t: 'h2', x: 'Kinder Sender IPTV: die Sender im Überblick' },
        { t: 'logos', items: ['kika-senderlogo', 'super-rtl-senderlogo'], label: 'Logos von KiKA und Super RTL' },
        { t: 'table', caption: 'Kinderkanäle nach Träger, Stand 22. Dezember 2026', head: ['Sender', 'Träger', 'Hinweis'], rows: [
          ['KiKA', 'ARD und ZDF', 'Bleibt im Programm 2027'],
          ['Super RTL', 'RTL Deutschland', 'Kinderprogramm, seit 1995'],
          ['Toggo plus', 'RTL Deutschland', 'Ableger der Gruppe, seit 2016'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Kindersperre in der Player-App einrichten' },
        { t: 'p', x: 'Viele Player-Apps bieten einen Jugendschutz mit PIN. Im Eintrag von iPlayTV im Apple App Store ist eine Kindersicherung („parental controls“) als Funktion genannt. Ob Ihre App eine Sperre hat, sehen Sie in den Einstellungen unter einem Punkt wie „Jugendschutz“ oder „Kindersicherung“.' },
        { t: 'steps', items: [
          { title: 'Einstellungen öffnen', body: 'Öffnen Sie die App-Einstellungen am Gerät.' },
          { title: 'Sperre suchen', body: 'Suchen Sie „Jugendschutz“ oder „Kindersicherung“.' },
          { title: 'PIN festlegen', body: 'Vergeben Sie eine PIN, die nur Erwachsene kennen.' },
        ] },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Kinderkanäle im Test prüfen' },
        { t: 'ul', items: [
          'Öffnen Sie die Gruppe für Kinder und prüfen Sie, ob die Namen der Sender erkennbar sind.',
          'Schauen Sie ein Programm vormittags und eines am späten Nachmittag.',
          'Legen Sie die Lieblingssender der Kinder als Favoriten an.',
        ] },
        { t: 'img', name: 'iptv-vpn-weltkarte-verbindung-ausland' },
        { t: 'p', x: 'Kinder Sender IPTV sehen Sie am besten gemeinsam im Test. Weitere Gruppen: [ARD ZDF IPTV Schritt für Schritt](/ard-zdf-iptv/) und die [Senderübersicht](/deutsche-sender-iptv/).' },
        { t: 'related', keys: ['rtl', 'ardzdf', 'geraete'] },
      ] },
    ],
    cta: testCta(),
  },

  // ---------- DACH ----------
  'iptv-oesterreich': {
    meta: 'at',
    crumbs: [home, C('IPTV Österreich', '/iptv-oesterreich/')],
    h1: 'IPTV Österreich: ORF, deutsche Sender und was beim Streamen zählt',
    lead: 'Für IPTV Österreich gilt: Sie schauen über das Internet, deutsche Sender liegen in der Liste neben österreichischen. Der ORF betreibt ORF 1, ORF 2, ORF III und ORF Sport +. Seine Mediathek ist weitgehend auf Österreich begrenzt.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-oesterreich-deutsche-sender-fernseher' },
        { t: 'h2', x: 'IPTV Österreich: Sender und Mediathek im Überblick' },
        { t: 'logos', items: ['orf-eins-senderlogo', 'orf-2-senderlogo', 'das-erste-senderlogo', 'zdf-senderlogo'], label: 'Logos von ORF 1, ORF 2, Das Erste und ZDF' },
        { t: 'table', caption: 'ORF Sender und Mediathek, Stand 22. Dezember 2026', head: ['Angebot', 'Hinweis'], rows: [
          ['ORF 1 und ORF 2', 'Die Vollprogramme des ORF'],
          ['ORF III', 'Kultur und Information'],
          ['ORF Sport +', 'Sportkanal des ORF'],
          ['ORF ON', 'Mediathek, meist auf Österreich begrenzt'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Österreich: Privatsender und deutsche Programme' },
        { t: 'img', name: 'iptv-oesterreich-orf-sender-schema-diagramm' },
        { t: 'p', x: 'Die ProSiebenSat.1-Gruppe betreibt in Österreich zusätzlich Puls 4, Puls 24 und ATV (Quelle: derStandard). Deutsche Vollprogramme wie ARD, ZDF und RTL schauen viele Haushalte in Österreich ohnehin. Wie die Gruppen in Ihrem Zugang liegen, zeigt der Test.' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Praxis: Fernseher und Leitung in Österreich' },
        { t: 'ul', items: [
          'Die Anleitungen für Fire TV Stick, Smart TV und Box gelten in Österreich ohne Änderung.',
          'Prüfen Sie die Leitung am Fernseher, besonders im Ferienhaus oder in der Berghütte.',
          'Verlassen Sie sich bei der ORF Mediathek nicht auf Aufrufe von außerhalb: Sie ist meist auf Österreich begrenzt.',
        ] },
        { t: 'p', x: 'IPTV Österreich richten Sie mit der gleichen [Einrichtungsanleitung](/iptv-einrichten/) ein wie in Deutschland. Nachbarland: [IPTV Schweiz](/iptv-schweiz/).' },
        { t: 'related', keys: ['ch', 'ausland', 'ardzdf'] },
      ] },
    ],
    cta: testCta(),
  },

  'iptv-schweiz': {
    meta: 'ch',
    crumbs: [home, C('IPTV Schweiz', '/iptv-schweiz/')],
    h1: 'IPTV Schweiz: SRF, RTS, RSI und deutsche Sender',
    lead: 'Mit IPTV Schweiz verbinden Sie drei Sprachregionen: Die SRG SSR sendet als SRF auf Deutsch, als RTS auf Französisch und als RSI auf Italienisch. Deutsche Sender stehen daneben in der Liste. Die Einrichtung ist dieselbe wie in Deutschland.',
    sections: [
      { blocks: [
        { t: 'img', name: 'iptv-schweiz-fernsehen-wohnzimmer-abend' },
        { t: 'h2', x: 'IPTV Schweiz: die Sender der drei Sprachregionen' },
        { t: 'logos', items: ['srf-1-senderlogo', 'das-erste-senderlogo', 'zdf-senderlogo'], label: 'Logos von SRF 1, Das Erste und ZDF' },
        { t: 'table', caption: 'Sender der SRG SSR nach Sprachregion, Stand 22. Dezember 2026', head: ['Sprache', 'Sender', 'Sender-Typ'], rows: [
          ['Deutsch (SRF)', 'SRF 1, SRF zwei', 'Vollprogramme'],
          ['Deutsch (SRF)', 'SRF info', 'Nachrichtensender'],
          ['Französisch (RTS)', 'RTS 1, RTS 2, RTS Info', 'Vollprogramme und Nachrichten'],
          ['Italienisch (RSI)', 'RSI La 1, RSI La 2', 'Vollprogramme'],
        ] },
      ] },
      { alt: true, narrow: true, blocks: [
        { t: 'h2', x: 'Schweiz: deutsche Sender in der Liste' },
        { t: 'img', name: 'iptv-schweiz-srf-rts-rsi-sender-diagramm' },
        { t: 'p', x: 'Viele Haushalte in der deutschsprachigen Schweiz schauen neben SRF auch ARD, ZDF und die Sender der RTL- und ProSieben-Gruppe. Ob ein Sender in der Liste steht, klären Sie im [Testzugang](/iptv-test-kostenlos/).' },
      ] },
      { narrow: true, blocks: [
        { t: 'h2', x: 'Praxis: Einrichten in der Schweiz' },
        { t: 'ul', items: [
          'Die Anleitungen für Samsung, LG und Apple TV gelten in der Schweiz unverändert.',
          'Im Schweizer App Store können Preise und Währung (CHF) abweichen. Zum Beispiel nennt der Eintrag von Smarters Pro dort einen In-App-Kauf für 5,00 CHF.',
          'Die Bezahlung des Abos läuft in Euro, wie auf der Preisseite genannt.',
        ] },
        { t: 'p', x: 'IPTV Schweiz funktioniert über jede stabile Internetleitung. Alle Geräte stehen unter [IPTV Geräte kompatibel](/iptv-geraete-kompatibel/), das Nachbarland unter [IPTV Österreich](/iptv-oesterreich/).' },
        { t: 'related', keys: ['at', 'preise', 'app'] },
      ] },
    ],
    cta: testCta(),
  },
};

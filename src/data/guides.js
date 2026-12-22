// Einrichtungsanleitungen. Menünamen wie auf dem Gerät, ein Schritt = eine Handlung. Fakten: research-notes/iptvgermanyvip-de.md
import { moreGuides } from './guides2.js';

const baseGuides = [
  {
    key: 'fire-tv-stick', group: 'device', pick: true,
    gallery: [{ name: 'iptv-fire-tv-stick-menuepfad-diagramm', caption: 'Der Weg zu den Entwickleroptionen im Überblick.' }, { name: 'iptv-testzugang-schritte-fernseher', caption: 'Stick, Fernseher und Fernbedienung: mehr braucht der Start nicht.' }],
    device: 'Fire TV Stick',
    pickHint: 'Amazon Fire TV Stick mit Fire OS', anchor: 'IPTV auf dem Fire TV Stick einrichten', kw: 'IPTV Fire TV Stick einrichten',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'fire-tv-stick-iptv-einrichten',
    h1: 'IPTV Fire TV Stick einrichten: Ihre Anleitung mit den echten Menünamen',
    lead: 'So können Sie IPTV Fire TV Stick einrichten: Gerät prüfen, Entwickleroptionen öffnen, Downloader installieren, Player-App laden und Zugangsdaten eintragen. Rechnen Sie mit etwa einer Viertelstunde, wenn Sie die Zugangsdaten schon per WhatsApp erhalten haben.',
    need: [
      'Einen **Fire TV Stick mit Fire OS**. Auf Geräten mit Vega OS, zum Beispiel dem Fire TV Stick 4K Select von 2025, ist Sideloading nicht möglich: Dort lassen sich nur Apps aus dem Amazon Appstore installieren.',
      'Ihre Zugangsdaten für IPTV Germany VIP. Sie bekommen sie nach der Bestellung oder für den Test auf WhatsApp.',
      'Eine stabile Internetverbindung. Für 4K nennt Netflix mindestens 15 Mbit/s je Stream, mehr dazu im Beitrag [Bandbreite für IPTV in 4K](/blog/iptv-bandbreite-4k/).',
    ],
    steps: [
      { title: 'Fire OS oder Vega OS prüfen', body: 'Öffnen Sie „Einstellungen“ > „Mein Fire TV“ > „Info“. Notieren Sie den Gerätenamen. Steht dort ein Stick mit Vega OS, brauchen Sie ein anderes Gerät. Wie Sie dann [IPTV auf der Android Box einrichten](/iptv-einrichten/iptv-android-box/), steht in der zugehörigen Anleitung.', short: 'Unter „Einstellungen“ > „Mein Fire TV“ > „Info“ den Gerätenamen prüfen. Vega-OS-Geräte erlauben keine Installation fremder Apps.' },
      { title: 'Entwickleroptionen öffnen', body: 'Gehen Sie zu „Einstellungen“ > „Mein Fire TV“ > „Entwickleroptionen“. Ist der Punkt nicht zu sehen, öffnen Sie „Info“ und drücken mehrfach auf den Gerätenamen, bis die Meldung erscheint, dass Sie jetzt Entwickler sind.', short: '„Einstellungen“ > „Mein Fire TV“ > „Entwickleroptionen“ öffnen. Fehlt der Punkt, in „Info“ mehrfach auf den Gerätenamen drücken.' },
      { title: 'Downloader installieren', body: 'Wählen Sie oben im Startbildschirm die Lupe, suchen Sie „Downloader“ und wählen Sie „Herunterladen“. Das Programm bleibt danach unter „Meine Apps“.', short: 'Über die Lupe nach „Downloader“ suchen und „Herunterladen“ wählen.' },
      { title: 'Installation unbekannter Apps erlauben', body: 'Öffnen Sie in den „Entwickleroptionen“ den Punkt „Apps unbekannter Herkunft“ oder „Unbekannte Apps installieren“, je nach Fire-OS-Version, und schalten Sie „Downloader“ ein.', short: 'In „Entwickleroptionen“ bei „Apps unbekannter Herkunft“ oder „Unbekannte Apps installieren“ den „Downloader“ einschalten.' },
      { title: 'Player-App installieren', body: 'Installieren Sie eine Player-App, die Xtream Codes oder M3U unterstützt. Welche App gerade verfügbar ist und woher Sie sie laden, ändert sich: Fragen Sie uns auf [WhatsApp](wa:help) nach der aktuellen Bezugsquelle für Ihr Gerät.', short: 'Eine Player-App mit Xtream-Codes- oder M3U-Unterstützung laden. Die aktuelle Bezugsquelle nennt Ihnen das Support-Team.' },
      { title: 'Zugangsdaten eintragen', body: 'Starten Sie die App und wählen Sie die Anmeldung mit Xtream Codes. Tragen Sie Benutzername, Passwort und Server-Adresse genau so ein, wie wir sie Ihnen geschickt haben. Groß- und Kleinschreibung zählt. Mehr zu den beiden Zugangsarten: [M3U Playlist IPTV oder Xtream Codes](/blog/m3u-playlist-iptv-xtream-codes/).', short: 'In der App die Xtream-Codes-Anmeldung wählen und Benutzername, Passwort und Server-Adresse eintragen.' },
      { title: 'Senderliste und TV-Programm prüfen', body: 'Warten Sie, bis die Senderliste geladen ist. Öffnen Sie einen der [deutschen Sender im IPTV-Zugang](/deutsche-sender-iptv/) und prüfen Sie Bild, Ton und das TV-Programm (EPG).', short: 'Senderliste laden lassen und einen deutschen Sender samt TV-Programm testen.' },
    ],
    fails: [
      ['Schritt 2', '„Entwickleroptionen“ fehlt', 'Unter „Mein Fire TV“ > „Info“ mehrfach auf den Gerätenamen drücken, dann zurückgehen.'],
      ['Schritt 4', '„Downloader“ fehlt in der Liste der unbekannten Apps', 'AFTVnews beschreibt einen Fehler einiger Fire-OS-Versionen. Stick neu starten, auf ein Systemupdate prüfen und danach die Liste erneut öffnen.'],
      ['Schritt 6', 'Meldung „Anmeldung fehlgeschlagen“', 'Server-Adresse, Benutzername und Passwort noch einmal vergleichen, ohne Leerzeichen am Ende. Bleibt der Fehler, schreiben Sie uns auf WhatsApp.'],
      ['Schritt 7', 'Bild ruckelt', 'LAN-Adapter statt WLAN testen und die [Prüfliste gegen Ruckeln](/blog/iptv-ruckelt/) abarbeiten.'],
    ],
    related: 'Weiter mit den [Preisen für das IPTV-Abo](/iptv-abo-preise/), der [Geräteliste](/iptv-geraete-kompatibel/) oder dem [kostenlosen Test](/iptv-test-kostenlos/). Auf einem Fernseher mit eingebautem System hilft die Anleitung [IPTV Smart TV einrichten](/iptv-einrichten/iptv-smart-tv/).',
    extra: {
      title: 'Welcher Fire TV Stick eignet sich?',
      intro: 'Entscheidend ist das Betriebssystem, nicht die Stick-Bezeichnung. Prüfen Sie es unter „Einstellungen“ > „Mein Fire TV“ > „Info“.',
      head: ['Betriebssystem', 'Fremde Apps installierbar', 'Weg für IPTV'],
      rows: [
        ['Fire OS (Android-basiert)', 'Ja, über „Apps unbekannter Herkunft“ und Downloader', 'Diese Anleitung'],
        ['Vega OS (zum Beispiel Fire TV Stick 4K Select, 2025)', 'Nein, nur Apps aus dem Amazon Appstore', 'Anderes Gerät nutzen, siehe [Android-Box-Anleitung](/iptv-einrichten/iptv-android-box/)'],
      ],
      caption: 'Fire OS und Vega OS im Vergleich',
    },
  },
  {
    key: 'smart-tv', group: 'device', pick: true,
    gallery: [{ name: 'iptv-samsung-tv-app-suchen-menuepfad-diagramm', caption: 'Beispiel Samsung: Der Weg zum App-Store.' }, { name: 'iptv-lg-tv-content-store-menuepfad-diagramm', caption: 'Beispiel LG: Der Weg zum Content Store.' }],
    device: 'Smart TV',
    pickHint: 'Samsung, LG und Android TV', anchor: 'IPTV am Smart TV einrichten', kw: 'IPTV Smart TV einrichten',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'smart-tv-iptv-einrichten-fernseher',
    h1: 'IPTV Smart TV einrichten: Anleitung für Samsung, LG und Android TV',
    lead: 'Wer IPTV Smart TV einrichten möchte, braucht zuerst Klarheit über das System des Fernsehers: Samsung nutzt Tizen, LG webOS, viele andere Marken Android TV oder Google TV. Danach sind die Schritte kurz: App im Store suchen, Zugangsdaten eintragen, Senderliste laden.',
    need: [
      'Ein Fernseher mit Internetzugang und Zugriff auf den App-Store des Herstellers.',
      'Ihre Zugangsdaten von IPTV Germany VIP, per WhatsApp zum Test oder nach der Bestellung.',
      'Etwas Geduld bei der Appsuche: Welche Player-Apps in den Stores der Hersteller zu finden sind, hängt von Modell, Baujahr und Land ab.',
    ],
    steps: [
      { title: 'System des Fernsehers bestimmen', body: 'Samsung-Geräte nutzen Tizen, LG-Geräte webOS. Bei Sony, Philips, TCL und anderen steht meist Android TV oder Google TV in den Einstellungen unter „Info“ oder „Über“.', short: 'Samsung ist Tizen, LG ist webOS, viele andere Marken laufen mit Android TV oder Google TV.' },
      { title: 'Den App-Store öffnen', body: 'Samsung: „Apps“ im Startmenü. LG: „LG Content Store“. Android TV und Google TV: „Google Play Store“. Suchen Sie dort nach einer IPTV-Player-App.', short: 'Samsung: „Apps“, LG: „LG Content Store“, Android TV: „Google Play Store“ öffnen und nach einer IPTV-Player-App suchen.' },
      { title: 'App installieren oder Ausweg wählen', body: 'Finden Sie eine passende App, wählen Sie „Installieren“. Finden Sie keine, steckt am HDMI-Anschluss ein [Fire TV Stick](/iptv-einrichten/iptv-fire-tv-stick/) oder eine [Android Box](/iptv-einrichten/iptv-android-box/) die zuverlässigere Lösung.', short: 'App installieren. Gibt es keine, ist ein Stick oder eine Android Box am HDMI-Anschluss der Ausweg.' },
      { title: 'Zugangsdaten eintragen', body: 'Starten Sie die App. Wählen Sie die Anmeldung mit Xtream Codes oder die Wiedergabelisten-Adresse (M3U), je nachdem, was die App anbietet, und tragen Sie die Daten aus unserer Nachricht ein.', short: 'In der App Xtream Codes oder M3U wählen und die Daten aus der WhatsApp-Nachricht eintragen.' },
      { title: 'Liste laden und prüfen', body: 'Lassen Sie die Senderliste laden. Prüfen Sie einen der [deutschen Sender im IPTV-Zugang](/deutsche-sender-iptv/) und das TV-Programm. Läuft alles, merken Sie sich die App als Favorit im Startmenü.', short: 'Senderliste laden, einen deutschen Sender und das TV-Programm testen.' },
    ],
    fails: [
      ['Schritt 2', 'Keine IPTV-Player-App im Store', 'Der Store hängt vom Modell und Baujahr ab. Nutzen Sie einen Stick oder eine Box am HDMI-Anschluss.'],
      ['Schritt 4', 'App verlangt eine Wiedergabelisten-Adresse statt Xtream Codes', 'Fragen Sie uns auf [WhatsApp](wa:help) nach der M3U-Adresse zu Ihrem Zugang.'],
      ['Schritt 5', 'Liste lädt sehr lange', 'Fernseher per LAN-Kabel verbinden oder den Router näher stellen, danach die App neu starten.'],
    ],
    related: 'Mehr zur Technik hinter den Zugängen im Beitrag [M3U-Playlist oder Xtream Codes bei IPTV](/blog/m3u-playlist-iptv-xtream-codes/). Alle unterstützten Gerätearten finden Sie in der Tabelle [IPTV Geräte: welche sind kompatibel](/iptv-geraete-kompatibel/).',
    extra: {
      title: 'Welche Anmeldeart passt zu welchem System?',
      intro: 'Die Stores ändern sich, deshalb gilt die Tabelle als Orientierung. Entscheidend ist, was die gewählte App anbietet.',
      head: ['System', 'App-Store', 'Typische Anmeldung'],
      rows: [
        ['Samsung (Tizen)', '„Apps“', 'Wiedergabelisten-Adresse (M3U), je nach App auch Xtream Codes'],
        ['LG (webOS)', '„LG Content Store“', 'Wiedergabelisten-Adresse (M3U), je nach App auch Xtream Codes'],
        ['Android TV und Google TV', '„Google Play Store“', 'Xtream Codes oder M3U'],
      ],
      caption: 'Smart-TV-Systeme und ihre App-Stores',
    },
  },
  {
    key: 'android-box', group: 'device', pick: true,
    gallery: [{ name: 'iptv-box-anschluss-router-hdmi-diagramm', caption: 'So hängt die Box an Router und Fernseher.' }, { name: 'iptv-box-hdmi-anschluss-regal', caption: 'Die Box passt neben den Fernseher ins Regal.' }],
    device: 'Android Box',
    pickHint: 'TV-Box mit Android TV', anchor: 'IPTV auf der Android Box einrichten', kw: 'IPTV Android Box einrichten',
    published: '2026-12-21', updated: '2026-12-21',
    image: 'android-box-iptv-einrichten-geraet',
    h1: 'IPTV Android Box einrichten: So läuft Ihre TV-Box in wenigen Schritten',
    lead: 'Mit einer TV-Box können Sie IPTV Android Box einrichten, ohne den Fernseher zu wechseln: HDMI anschließen, Netzwerk wählen, Player-App laden, Zugangsdaten eintragen. Die Box ist oft die stabilste Lösung für ältere Fernseher.',
    need: [
      'Eine Android-TV- oder Google-TV-Box mit HDMI-Kabel und Netzteil.',
      'Möglichst ein LAN-Kabel: Das Kabel ist bei 4K zuverlässiger als WLAN, siehe [Bandbreite für IPTV in 4K](/blog/iptv-bandbreite-4k/).',
      'Ein Google-Konto für den „Google Play Store“, falls die App dort verfügbar ist.',
    ],
    steps: [
      { title: 'Box anschließen', body: 'Verbinden Sie die Box per HDMI mit dem Fernseher, stecken Sie das Netzteil ein und wählen Sie am Fernseher den passenden HDMI-Eingang.', short: 'Box per HDMI anschließen, Netzteil einstecken, HDMI-Eingang am Fernseher wählen.' },
      { title: 'Netzwerk einrichten', body: 'Wählen Sie unter „Einstellungen“ > „Netzwerk und Internet“ Ihr WLAN oder stecken Sie das LAN-Kabel ein. Ein Kabel erkennt die Box von selbst.', short: 'Unter „Einstellungen“ > „Netzwerk und Internet“ das WLAN wählen oder das LAN-Kabel einstecken.' },
      { title: 'Player-App installieren', body: 'Öffnen Sie den „Google Play Store“ und suchen Sie eine Player-App mit Xtream-Codes- oder M3U-Anmeldung. Ist keine zu finden, nennen wir Ihnen auf [WhatsApp](wa:help) eine Bezugsquelle für Ihr Gerät.', short: 'Im „Google Play Store“ eine Player-App mit Xtream-Codes- oder M3U-Anmeldung suchen.' },
      { title: 'Zugangsdaten eintragen', body: 'Starten Sie die App und tragen Sie Benutzername, Passwort und Server-Adresse ein. Bei einer Wiedergabelisten-Anmeldung fügen Sie stattdessen die M3U-Adresse ein.', short: 'Benutzername, Passwort und Server-Adresse eintragen, oder die M3U-Adresse einfügen.' },
      { title: 'Senderliste laden und prüfen', body: 'Warten Sie auf die Liste, öffnen Sie einen deutschen Sender und prüfen Sie Bild, Ton und TV-Programm. Aktivieren Sie in der App bei Bedarf die automatische Aktualisierung der Liste.', short: 'Liste laden, einen deutschen Sender und das TV-Programm testen.' },
    ],
    fails: [
      ['Schritt 2', 'Box findet das WLAN nicht', 'Box näher an den Router stellen oder per LAN-Kabel verbinden.'],
      ['Schritt 3', 'Keine passende App im Store', 'Schreiben Sie uns auf [WhatsApp](wa:help), wir nennen die Bezugsquelle für Ihr Modell.'],
      ['Schritt 5', 'Bild stockt oder friert ein', 'Prüfen Sie Ursachen in der Reihenfolge der [Prüfliste gegen Ruckeln](/blog/iptv-ruckelt/).'],
    ],
    related: 'Zum Vergleich: die Anleitung für [IPTV auf dem Fire TV Stick einrichten](/iptv-einrichten/iptv-fire-tv-stick/) und die [Übersicht aller Geräte](/iptv-einrichten/). Laufzeiten stehen bei den [Preisen für das IPTV-Abo](/iptv-abo-preise/).',
    extra: {
      title: 'Worauf Sie beim Kauf einer Box achten',
      intro: 'Diese Punkte entscheiden im Alltag mehr als die Prozessor-Bezeichnung.',
      head: ['Merkmal', 'Warum es zählt', 'Empfehlung'],
      rows: [
        ['LAN-Anschluss', 'Ein Kabel hält 4K-Streams stabiler als WLAN', 'Vorhanden'],
        ['Android TV oder Google TV', 'Zugriff auf den „Google Play Store“', 'Systemname im Datenblatt prüfen'],
        ['Speicher', 'Player-Apps und die Senderliste brauchen Platz', 'Freien Speicher in „Einstellungen“ ansehen'],
      ],
      caption: 'Kaufkriterien für eine Android Box',
    },
  },
];

export const guides = [...baseGuides, ...moreGuides];
export const guideByKey = (key) => guides.find((g) => g.key === key);
export const guidePath = (g) => (g.group === 'app' ? `/iptv-app/${g.key}-einrichten/` : `/iptv-einrichten/iptv-${g.key}/`);
export const deviceGuides = guides.filter((g) => g.group !== 'app');
export const appGuides = guides.filter((g) => g.group === 'app');

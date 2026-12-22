// Bildregister. Quellen liegen in assets/source (aus der Bibliothek des Inhabers, kopiert, neu zugeschnitten, umgefärbt, umbenannt).
// scripts/images.mjs schreibt public/img/<name>-<breite>.webp und src/data/image-manifest.json. Herkunft: image-sources.md
// Fotos: { name, source, crop?, widths, hue?, sat?, bright?, contain?, alt }. Diagramme (selbst gezeichnet, als "Diagramm" beschriftet): { name, diagram: {...}, alt }.

const P = (name, source, alt, o = {}) => ({ name, source, alt, widths: [480, 760], ...o });
const D = (name, diagram, alt) => ({ name, diagram, alt, widths: [480, 760] });
// kleine Produktfotos (Quelle unter 300 px breit): ein Bild, 400 Pixel, auf dunkler Karte
const S = (name, source, alt, o = {}) => ({ name, source, alt, widths: [400], contain: true, bright: 0.95, sat: 1, ...o });

const path = (title, steps, foot) => ({ kind: 'path', title, steps, foot });
const cred = (title, fields, foot) => ({ kind: 'cred', title, fields, foot });
const bars = (title, rows, foot, max) => ({ kind: 'bars', title, rows, foot, max });

export const images = [
  // bestehende Bilder (unverändert)
  P('fire-tv-stick-iptv-einrichten', 's-stick.webp', 'Fire TV Stick und Fernbedienung: IPTV Fire TV Stick einrichten über Apps und Browser', { crop: { left: 120, top: 60, width: 1360, height: 765 }, hue: -88 }),
  P('smart-tv-iptv-einrichten-fernseher', 's-two-tv.webp', 'Zwei Fernseher mit Wiedergabeliste: IPTV Smart TV einrichten bei Samsung und LG', { crop: { left: 0, top: 80, width: 1600, height: 760 }, hue: -88 }),
  P('android-box-iptv-einrichten-geraet', 's-box.png', 'Android Box mit Fernbedienung auf einem Holzschrank: IPTV Android Box einrichten', { crop: { left: 60, top: 230, width: 900, height: 506 }, sat: 0.85 }),
  P('iptv-testzugang-schritte-fernseher', 's-steps.webp', 'Fernseher, Stick und Fernbedienung über den Schritten zum IPTV Test kostenlos', { crop: { left: 0, top: 0, width: 1120, height: 630 }, hue: -88 }),
  P('iptv-ruckelt-pruefliste-fernseher', 's-buffer.webp', 'Fernseher mit Ladekreis und Prüfliste: wenn IPTV ruckelt, hilft die Reihenfolge', { crop: { left: 40, top: 0, width: 1120, height: 630 }, hue: -88 }),
  P('m3u-playlist-xtream-codes-zugang', 's-login.webp', 'Anmeldeformular und Wiedergabelisten-Datei: M3U Playlist IPTV oder Xtream Codes', { crop: { left: 0, top: 0, width: 1120, height: 630 }, hue: -88 }),
  P('iptv-bandbreite-ethernet-wlan-vergleich', 's-eth.webp', 'LAN-Kabel und WLAN im Vergleich für die IPTV Bandbreite 4K', { crop: { left: 0, top: 25, width: 800, height: 450 }, hue: -175 }),
  P('deutsches-fernsehen-ausland-wohnzimmer', 's-family.webp', 'Familie schaut abends fern im Wohnzimmer: deutsches Fernsehen im Ausland', { crop: { left: 220, top: 0, width: 1463, height: 823 }, sat: 0.8, bright: 0.95 }),

  // Geräte-Anleitungen: Gerätefoto
  S('samsung-neo-qled-fernseher-iptv-einrichten', 's-samsung.png', 'IPTV Samsung TV einrichten: Samsung Neo QLED Fernseher mit Standfuß von vorn'),
  S('lg-oled-fernseher-webos-iptv-einrichten', 's-lg.jpg', 'IPTV LG TV einrichten: LG OLED Fernseher mit durchsichtigem Bildschirm im Regal'),
  S('apple-tv-4k-box-iptv-einrichten', 's-appletv.jpg', 'IPTV Apple TV einrichten: Apple TV 4K Box mit Siri Remote'),
  S('mag-box-set-top-box-iptv-einrichten', 's-mag.png', 'IPTV MAG Box einrichten: MAG 522 Set-Top-Box mit Tastatur-Fernbedienung'),
  S('laptop-windows-iptv-pc-einrichten', 's-laptop.png', 'IPTV PC einrichten: Windows Laptop mit geöffnetem Player-Fenster'),
  S('iphone-15-iptv-handy-einrichten', 's-iphone.png', 'IPTV Handy einrichten: iPhone 15 von hinten und vorn'),
  S('ipad-pro-iptv-tablet-app', 's-ipad.png', 'iPad Pro als Tablet für die IPTV App im Querformat'),
  P('google-tv-chromecast-iptv-android-tv', 's-chromecast.png', 'IPTV Android TV einrichten: Google-TV-Stick mit Fernbedienung und Netzteil', { crop: { left: 120, top: 120, width: 800, height: 450 }, bright: 0.95 }),
  P('formuler-box-wohnzimmer-iptv-einrichten', 's-box.png', 'IPTV Formuler einrichten: TV-Box mit Fernbedienung auf dem Wohnzimmerregal', { crop: { left: 120, top: 380, width: 800, height: 450 }, hue: 0, sat: 0.85, bright: 0.8 }),
  P('iptv-box-set-top-box-fernbedienung', 's-box.png', 'IPTV Box: kompakte Android-TV-Box mit Fernbedienung vor dunklem Hintergrund', { crop: { left: 40, top: 100, width: 960, height: 540 }, hue: 0, sat: 0.9, bright: 0.9 }),
  P('iptv-box-hdmi-anschluss-regal', 's-box.png', 'TV-Box im Holzregal neben dem Fernseher mit LED-Streifen', { crop: { left: 380, top: 200, width: 640, height: 360 }, hue: 0, sat: 0.85, bright: 0.85 }),

  // Apps
  P('iptv-app-startbildschirm-player-auswahl', 's-apps.webp', 'IPTV App: Startbildschirm mit IPTV Player, Playlist und Einstellungen auf dem Fernseher', { crop: { left: 30, top: 20, width: 1080, height: 590 }, hue: -88, bright: 0.85 }),
  P('iptv-app-bedienung-auf-dem-handy', 's-phone-tap.jpg', 'Zwei Hände bedienen ein Smartphone über einem Holztisch, ein Finger tippt aufs Display', { crop: { left: 0, top: 1080, width: 1600, height: 900 }, hue: 0, sat: 0.9, bright: 0.9 }),
  P('iptv-smarters-pro-ipad-iphone-app', 's-phone-landscape.jpg', 'IPTV Smarters Pro einrichten: iPhone im Querformat mit laufendem Film in beiden Händen', { crop: { left: 300, top: 200, width: 1300, height: 731 }, hue: 0, sat: 0.9, bright: 0.92 }),
  P('tivimate-einrichten-google-tv-stick-fernseher', 's-chromecast.png', 'TiviMate einrichten: Google-TV-Stick, Kabel und Fernbedienung auf dunklem Schiefer', { crop: { left: 0, top: 380, width: 1024, height: 576 }, bright: 0.95 }),
  P('ibo-player-einrichten-lg-samsung-fernseher', 's-two-tv.webp', 'IBO Player einrichten: Fernseher von Samsung und LG mit dem Startbildschirm der Wiedergabeliste', { crop: { left: 60, top: 0, width: 1500, height: 844 }, hue: -88 }),
  P('smart-iptv-einrichten-smart-tv-wohnzimmer', 's-life7.webp', 'Smart IPTV einrichten: Fernseher mit Senderkacheln in einem dunklen Wohnzimmer', { crop: { left: 0, top: 20, width: 1120, height: 630 }, bright: 0.85 }),

  // Kaufen, Abo, 4K, Anbieter
  P('iptv-anbieter-deutschland-vergleich-sofa', 's-couple-remote.jpg', 'IPTV Anbieter Deutschland vergleichen: Paar auf gelbem Sofa, er richtet die Fernbedienung auf den Fernseher', { crop: { left: 0, top: 90, width: 1800, height: 1012 }, sat: 0.9, bright: 0.88 }),
  P('iptv-anbieter-checkliste-haken', 's-list.webp', 'Checkliste mit Haken und Kreuzen als Prüfhilfe für die Wahl eines IPTV Anbieters', { crop: { left: 0, top: 0, width: 1672, height: 941 }, hue: -88, bright: 0.85 }),
  P('iptv-abo-fernsehabend-sofa-laufzeit', 's-life3.png', 'Ein Sofa, ein großer Fernseher und Senderkacheln am Abend für Ihr IPTV Abo', { crop: { left: 0, top: 40, width: 1536, height: 864 }, bright: 0.85 }),
  P('iptv-kaufen-vorbereitung-wohnzimmer', 's-life1.png', 'IPTV kaufen: Frau im Wohnzimmer prüft Handy und Laptop vor dem Fernseher', { crop: { left: 0, top: 180, width: 1024, height: 576 }, bright: 0.85 }),
  P('iptv-4k-ultra-hd-fernseher-bild', 's-friends-match.jpg', 'IPTV 4K: Freunde jubeln auf dem Sofa bei einem Fußballspiel, auf dem Tisch Pizza und Snacks', { crop: { left: 0, top: 0, width: 1800, height: 1012 }, sat: 0.9, bright: 0.85 }),
  P('iptv-4k-senderkacheln-uhd-oberflaeche', 's-tiles.webp', 'Player-Oberfläche mit Kacheln für Sender und Filme, die in hoher Auflösung laufen', { crop: { left: 0, top: 0, width: 1200, height: 630 }, hue: -88, bright: 0.85 }),
  P('m3u-liste-deutsch-aufbau-wiedergabeliste', 's-m3u.webp', 'M3U Liste deutsch: Wiedergabeliste mit Gruppen Nachrichten und Bildung auf dem Fernseher', { crop: { left: 0, top: 0, width: 1200, height: 675 }, hue: -88, bright: 0.8 }),

  // Sender, DACH
  P('deutsche-sender-iptv-senderliste-kacheln', 's-tiles.webp', 'Deutsche Sender IPTV als Kacheln in der Senderliste eines Players auf dem Fernseher', { crop: { left: 200, top: 40, width: 900, height: 506 }, hue: -88, bright: 0.85 }),
  P('ard-zdf-iptv-fernsehabend-vollprogramm', 's-evening-popcorn.jpg', 'ARD ZDF IPTV: älteres Paar sitzt abends mit einem Becher Popcorn auf dem grauen Sofa', { crop: { left: 0, top: 150, width: 1800, height: 1012 }, sat: 0.92, bright: 0.88 }),
  P('rtl-sender-iptv-senderkacheln-sofa', 's-life2.png', 'RTL Sender IPTV: Paar auf dem Sofa vor einem Fernseher mit bunten Senderkacheln', { crop: { left: 0, top: 150, width: 1024, height: 576 }, bright: 0.85 }),
  P('prosieben-iptv-abendprogramm-fernseher', 's-life3.png', 'ProSieben IPTV: Sofa, Couchtisch und Fernseher mit Programmkacheln am Abend', { crop: { left: 200, top: 100, width: 1200, height: 675 }, hue: 12, bright: 0.85 }),
  P('nachrichtensender-iptv-morgen-wohnzimmer', 's-family.webp', 'Nachrichtensender IPTV: Familie im Wohnzimmer vor einem Fernseher mit Nachrichten', { crop: { left: 0, top: 0, width: 1463, height: 823 }, sat: 0.8, bright: 0.95, hue: 8 }),
  P('kinder-sender-iptv-familie-sofa', 's-family.webp', 'Kinder Sender IPTV: Eltern und Kinder sehen gemeinsam fern auf dem Sofa', { crop: { left: 400, top: 60, width: 1463, height: 823 }, sat: 0.85, bright: 0.95 }),
  P('iptv-oesterreich-deutsche-sender-fernseher', 's-life7.webp', 'IPTV Österreich: Fernseher mit Programmübersicht in einem Wohnzimmer mit Soundbar', { crop: { left: 80, top: 0, width: 1120, height: 630 }, hue: 20, bright: 0.85 }),
  P('iptv-schweiz-fernsehen-wohnzimmer-abend', 's-life1.png', 'IPTV Schweiz: Frau sitzt auf dem Sofa vor dem Fernseher mit Handy in der Hand', { crop: { left: 0, top: 0, width: 1024, height: 576 }, bright: 0.85 }),

  // Blog
  P('iptv-epg-tv-programm-uebersicht-fernseher', 's-epg.webp', 'IPTV EPG: TV-Programm als Zeitleiste auf dem Fernseher mit Sendungen je Sender', { crop: { left: 0, top: 0, width: 1200, height: 675 }, hue: -88, bright: 0.85 }),
  P('iptv-vpn-netzwerk-geraete-router-schema', 's-net.webp', 'IPTV VPN: Router, Handy, Fernseher und Server als Netzwerk-Schema mit Ladekreis', { crop: { left: 0, top: 0, width: 800, height: 450 }, hue: -175, bright: 0.9 }),
  P('iptv-vpn-weltkarte-verbindung-ausland', 's-world.webp', 'Leuchtende Weltkarte als Sinnbild für Verbindungen ins Ausland per Internet', { crop: { left: 0, top: 0, width: 1672, height: 941 }, hue: -88, bright: 0.8 }),
  P('beste-iptv-app-vergleich-geraete-tisch', 's-laptopdesk.webp', 'Beste IPTV App: Hände tippen auf einem Laptop, um Apps im Store zu vergleichen', { crop: { left: 0, top: 80, width: 1600, height: 900 }, bright: 0.85 }),
  P('iptv-epg-fehlerbild-ok-gegen-fehler', 's-check.webp', 'Fernseher mit Häkchen links und gestörtem Bild mit Fehler rechts als Vergleich', { crop: { left: 0, top: 0, width: 1672, height: 941 }, bright: 0.85 }),

  // Diagramme (selbst gezeichnet)
  D('iptv-fire-tv-stick-menuepfad-diagramm', path('Fire TV Stick: Weg zu den Entwickleroptionen', ['Einstellungen', 'Mein Fire TV', 'Entwickleroptionen', 'Apps unbekannter Herkunft'], 'Menünamen wie auf dem Gerät, je nach Fire-OS-Version leicht abweichend'), 'Diagramm: Menüpfad auf dem Fire TV Stick von Einstellungen bis Apps unbekannter Herkunft'),
  D('iptv-samsung-tv-app-suchen-menuepfad-diagramm', path('Samsung TV: App im Store suchen', ['Taste "Smart Hub"', 'Reiter "Apps"', 'Lupe oben rechts', 'App wählen', '"Installieren"'], 'Quelle: Samsung Support, Stand 22. Dezember 2026'), 'Diagramm: Menüpfad auf dem Samsung Fernseher von Smart Hub über Apps bis Installieren'),
  D('iptv-samsung-tv-zugangsdaten-eintragen-diagramm', cred('Zugangsdaten in der Player-App', [['Anmeldeart', 'Xtream Codes'], ['Server-Adresse', 'aus der WhatsApp-Nachricht'], ['Benutzername', 'aus der WhatsApp-Nachricht'], ['Passwort', 'aus der WhatsApp-Nachricht']], 'Groß- und Kleinschreibung zählt, keine Leerzeichen am Ende'), 'Diagramm: Felder für Anmeldeart, Server-Adresse, Benutzername und Passwort am Samsung Fernseher'),
  D('iptv-lg-tv-content-store-menuepfad-diagramm', path('LG TV: App im LG Content Store suchen', ['Taste "Home"', '"LG Content Store"', 'Kategorie "APPS"', 'Suche oben rechts', '"Installieren"'], 'Quelle: LG Deutschland, Stand 22. Dezember 2026'), 'Diagramm: Menüpfad auf dem LG Fernseher vom Content Store bis zur Installation einer App'),
  D('iptv-lg-tv-geraete-id-und-playlist-diagramm', path('LG TV: Anmeldung über Wiedergabeliste', ['App öffnen', 'Geräte-ID notieren', 'Adresse im Browser eintragen', 'App neu starten'], 'Bei Apps mit Webportal wird die Liste nicht am Fernseher getippt'), 'Diagramm: Ablauf auf dem LG Fernseher von der App über die Geräte-ID bis zum Neustart'),
  D('iptv-android-tv-play-store-menuepfad-diagramm', path('Android TV: Player-App aus dem Play Store', ['Startseite', '"Apps"', '"Google Play Store"', 'Suche', '"Installieren"'], 'Android TV und Google TV, Google-Konto nötig'), 'Diagramm: Menüpfad auf Android TV vom Startbildschirm über den Play Store bis zur Installation'),
  D('iptv-android-tv-anmeldung-xtream-diagramm', cred('Anmeldung mit Xtream Codes auf Android TV', [['Anmeldeart', 'Xtream Codes'], ['Server-Adresse', 'wie in der Nachricht'], ['Benutzername', 'wie in der Nachricht'], ['Passwort', 'wie in der Nachricht']], 'Danach "Weiter" wählen und die Senderliste laden lassen'), 'Diagramm: Anmeldefelder für Xtream Codes auf einem Android-TV-Gerät'),
  D('iptv-apple-tv-app-store-menuepfad-diagramm', path('Apple TV: App aus dem App Store laden', ['Startbildschirm', '"App Store"', 'Suche', 'App wählen', '"Laden"'], 'Quelle: App-Store-Einträge von iPlayTV und Smarters Pro, 22. Dezember 2026'), 'Diagramm: Menüpfad auf der Apple TV Box vom App Store bis zum Laden einer IPTV App'),
  D('iptv-apple-tv-zugang-hinzufuegen-diagramm', cred('Zugang in einer Apple-TV-App hinzufügen', [['Quelle', 'Xtream Codes oder M3U'], ['Name', 'frei wählbar'], ['Daten', 'aus der WhatsApp-Nachricht'], ['TV-Programm', 'EPG der App aktivieren']], 'Die Begriffe unterscheiden sich je nach App'), 'Diagramm: Felder beim Hinzufügen eines Zugangs in einer Apple-TV-App'),
  D('iptv-mag-box-portal-menuepfad-diagramm', path('MAG Box: Portal-Adresse eintragen', ['"System settings"', '"Servers"', '"Portals"', 'Portal 1 URL eintragen', 'Speichern und neu starten'], 'Quelle: Infomir Wiki, Stand 22. Dezember 2026'), 'Diagramm: Menüpfad auf der MAG Box von System settings über Servers bis Portals'),
  D('iptv-mag-box-portal-adresse-diagramm', cred('Was die MAG Box braucht', [['Portal-URL', 'nur falls für Ihren Zugang bereitgestellt'], ['MAC-Adresse', 'steht auf dem Gerät'], ['Neustart', 'nach dem Speichern'], ['Alternative', 'M3U in einer App']], 'Fragen Sie vor der Bestellung nach, ob ein Portal für Ihre MAG Box vorgesehen ist'), 'Diagramm: Angaben, die eine MAG Box für den Portalzugang benötigt'),
  D('iptv-formuler-mytvonline-menuepfad-diagramm', path('Formuler: Zugang in MYTVOnline 2 anlegen', ['"Menu"', '"Connections"', '"Add Portal"', 'Daten eintragen', 'Speichern'], 'Quelle: Formuler Support, Stand 22. Dezember 2026'), 'Diagramm: Menüpfad in der Formuler App MYTVOnline 2 von Menu über Connections bis Add Portal'),
  D('iptv-formuler-xtream-oder-m3u-diagramm', cred('Formuler: Xtream Codes oder M3U wählen', [['"Add Portal"', 'Xtream Codes mit Name, URL, Benutzer, Passwort'], ['"Add Playlist"', 'M3U-Adresse einfügen'], ['Anmeldung', '"Is the login required?" aktivieren'], ['Z11-Serie', 'nutzt laut Übersichten MYTVOnline 3']], 'Prüfen Sie zuerst, welche App-Version installiert ist'), 'Diagramm: Auswahl zwischen Add Portal für Xtream Codes und Add Playlist für M3U bei Formuler'),
  D('iptv-handy-play-store-app-store-menuepfad-diagramm', path('Handy: Player-App laden', ['Store öffnen', 'Suche', 'Player-App wählen', 'Laden', 'Zugang eintragen'], 'Android: Google Play Store, iPhone: App Store'), 'Diagramm: Weg auf dem Handy vom Store über die Suche bis zum Eintragen des Zugangs'),
  D('iptv-handy-app-anmeldung-diagramm', cred('Handy: Anmeldung in der Player-App', [['Anmeldeart', 'Xtream Codes oder M3U'], ['Server-Adresse', 'wie in der Nachricht'], ['Benutzername', 'wie in der Nachricht'], ['WLAN', 'für 4K besser 5 GHz']], 'Mobilfunk verbraucht Datenvolumen, WLAN ist für längere Sendungen die bessere Wahl'), 'Diagramm: Anmeldefelder in einer IPTV App auf dem Handy'),
  D('iptv-pc-vlc-netzwerkstream-menuepfad-diagramm', path('PC und Mac: Adresse im VLC öffnen', ['VLC starten', 'Menü "Medien"', '"Netzwerkstream öffnen"', 'M3U-Adresse einfügen', '"Wiedergabe"'], 'VLC läuft unter Windows, macOS und Linux (Quelle: Wikipedia, 22. Dezember 2026)'), 'Diagramm: Menüpfad im VLC Player von Medien über Netzwerkstream öffnen bis zur Wiedergabe'),
  D('iptv-pc-player-auswahl-windows-mac-diagramm', cred('PC und Mac: drei Wege im Überblick', [['VLC', 'M3U-Adresse öffnen, kostenlos'], ['Player-App', 'Xtream Codes, falls angeboten'], ['Browser', 'nur bei Seiten mit Webplayer'], ['Netzwerk', 'LAN-Kabel für 4K']], 'Wählen Sie den Weg, der zu Ihrem Zugang passt'), 'Diagramm: Drei Wege, IPTV am Windows PC und Mac zu schauen, im Überblick'),

  D('iptv-smarters-pro-anmeldung-menuepfad-diagramm', path('Smarters Pro: Zugang hinzufügen', ['App starten', 'Nutzer hinzufügen', 'Anmeldung wählen', 'Zugangsdaten eintragen', '"Hinzufügen"'], 'Die Menütexte hängen von App-Version und Sprache ab'), 'Diagramm: Menüpfad in der App Smarters Pro vom Start bis zum Hinzufügen eines Nutzers'),
  D('iptv-smarters-pro-plattformen-ueberblick-diagramm', cred('Smarters Pro: Wo die App im Store steht', [['Apple App Store', 'iPhone, iPad und Apple TV, gelistet'], ['Google Play Store', 'Quellen widersprechen sich, im Store prüfen'], ['Amazon Appstore', 'Quellen widersprechen sich, im Store prüfen'], ['In-App-Kauf', 'im Apple-Eintrag "Premium"']], 'Stand 22. Dezember 2026, Quelle: Apple-App-Store-Eintrag'), 'Diagramm: Verfügbarkeit der App Smarters Pro in den Stores von Apple, Google und Amazon'),
  D('iptv-tivimate-playlist-hinzufuegen-menuepfad-diagramm', path('TiviMate: Playlist hinzufügen', ['App starten', '"Playlist hinzufügen"', 'Xtream Codes oder M3U', 'Daten eintragen', 'Senderliste laden'], 'Die kostenlose Version lädt eine Playlist, Premium mehrere'), 'Diagramm: Menüpfad in TiviMate vom Start über Playlist hinzufügen bis zum Laden der Senderliste'),
  D('iptv-tivimate-kostenlos-gegen-premium-diagramm', cred('TiviMate: kostenlos gegen Premium', [['Kostenlos', 'eine Playlist, Grundfunktionen'], ['Premium', 'mehrere Playlists, Aufnahmen'], ['Aufnahmen', 'USB-Speicher oder Netzwerkspeicher'], ['Preis', 'im Store nachsehen']], 'Preise ändern sich je nach Land, wir nennen deshalb keinen Betrag'), 'Diagramm: Unterschied zwischen der kostenlosen und der Premium-Version von TiviMate'),
  D('iptv-ibo-player-geraete-id-und-key-diagramm', path('IBO Player: Anmeldung über das Webportal', ['App öffnen', 'Geräte-ID und Device Key notieren', 'Webportal auf dem Handy öffnen', 'Playlist hinzufügen', 'App neu starten'], 'Die Liste wird nicht am Fernseher getippt, sondern im Portal gespeichert'), 'Diagramm: Ablauf bei IBO Player von der Geräte-ID über das Webportal bis zum Neustart der App'),
  D('iptv-ibo-player-store-und-aktivierung-diagramm', cred('IBO Player: was Sie bereithalten', [['Samsung', '"Apps" im Smart Hub'], ['LG', '"LG Content Store"'], ['Daten', 'Geräte-ID und Device Key'], ['Kosten', 'Betrag auf der Seite des Herstellers prüfen']], 'Testzeit und Aktivierungspreis nennen wir nicht, die Quellen widersprechen sich'), 'Diagramm: Übersicht der Stores und Angaben, die IBO Player auf Samsung und LG braucht'),
  D('iptv-smart-iptv-mac-adresse-ablauf-diagramm', path('Smart IPTV: Liste über die MAC-Adresse', ['App öffnen', 'MAC-Adresse ablesen', 'Portal im Browser öffnen', 'Adresse mit MAC speichern', 'App neu starten'], 'Bei LG webOS dient die Geräte-ID, Quelle: siptv.app, 22. Dezember 2026'), 'Diagramm: Ablauf bei Smart IPTV von der MAC-Adresse über das Portal bis zum Neustart'),
  D('iptv-smart-iptv-versionen-samsung-lg-android-diagramm', cred('Smart IPTV: Versionen nach System', [['Samsung', 'Version 3.1.3, Tizen 6.5 oder neuer'], ['LG', 'Version 3.1.3, webOS 3.0 oder neuer'], ['Android, Fire TV', 'Version 3.1.4'], ['Ältere LG', 'Version 2.1.56']], 'Quelle: siptv.app, Stand 22. Dezember 2026'), 'Diagramm: Versionen der App Smart IPTV für Samsung, LG und Android'),

  D('iptv-kaufen-ablauf-test-bis-zugang-diagramm', path('IPTV kaufen: der Ablauf in fünf Schritten', ['Test anfragen', 'Zugang prüfen', 'Laufzeit wählen', 'Bestellung auf WhatsApp', 'Zugangsdaten erhalten'], 'Die Zustimmung zum sofortigen Start steht neben dem Bestellbutton'), 'Diagramm: Ablauf beim IPTV kaufen vom Test bis zu den Zugangsdaten in fünf Schritten'),
  D('iptv-abo-monatspreis-vergleich-balken-diagramm', bars('Monatspreis bei einem Gerät', [['3 Monate', 8.33, '8,33 €'], ['6 Monate', 7.5, '7,50 €'], ['12 Monate', 4.58, '4,58 €']], 'Gesamtpreise: 24,99 €, 44,99 € und 54,99 €. Alle neun Preise stehen auf der Preisseite.', 9), 'Diagramm: Balken mit dem Monatspreis für 3, 6 und 12 Monate bei einem Gerät'),
  D('iptv-4k-bandbreite-balken-diagramm', bars('Mbit/s je Stream nach Netflix', [['Full HD', 5, '5 Mbit/s'], ['4K', 15, '15 Mbit/s']], 'Quelle: Netflix Hilfecenter. Für IPTV gilt dieselbe Größenordnung als Anhaltspunkt.', 16), 'Diagramm: Balken mit 5 Mbit/s für Full HD und 15 Mbit/s für 4K je Stream'),
  D('iptv-box-anschluss-router-hdmi-diagramm', path('IPTV Box anschließen', ['Router', 'LAN-Kabel', 'IPTV Box', 'HDMI-Kabel', 'Fernseher'], 'WLAN geht auch, ein Kabel ist stabiler'), 'Diagramm: Anschluss einer IPTV Box vom Router über LAN und HDMI bis zum Fernseher'),
  D('m3u-adresse-in-der-app-eintragen-diagramm', cred('M3U: eine Adresse statt drei Feldern', [['Anmeldeart', '"M3U" oder "Wiedergabeliste"'], ['Adresse', 'ganze Zeile aus der Nachricht'], ['Name', 'frei wählbar'], ['Danach', 'Liste laden, EPG prüfen']], 'Die Adresse enthält Ihre Zugangsdaten: nicht weitergeben'), 'Diagramm: Eintrag einer M3U-Adresse in einer Player-App statt drei einzelner Felder'),
  D('iptv-anbieter-kriterien-pruefschema-diagramm', path('IPTV Anbieter prüfen: die Reihenfolge', ['Test anfragen', 'Senderliste ansehen', 'Abendtest machen', 'Support fragen', 'Preise vergleichen'], 'Erst die Technik, dann der Preis'), 'Diagramm: Prüfreihenfolge für die Wahl eines IPTV Anbieters von Test bis Preisvergleich'),
  D('iptv-epg-quellen-zeitleiste-diagramm', path('So kommt das TV-Programm in die App', ['Programmdaten', 'Zuordnung zum Sender', 'Laden in der App', 'Anzeige als Zeitleiste'], 'Wenn ein Schritt fehlt, bleibt die Zeile leer'), 'Diagramm: Weg der EPG-Daten von den Programmdaten bis zur Zeitleiste in der App'),
  D('iptv-vpn-tunnel-geschwindigkeit-diagramm', path('Weg der Daten mit VPN', ['Ihr Gerät', 'Verschlüsselter Tunnel', 'VPN-Server', 'Internet', 'IPTV-Server'], 'Jede Station kostet etwas Zeit, die Länge des Wegs zählt'), 'Diagramm: Weg der Daten mit VPN vom Gerät über Tunnel und VPN-Server bis zum IPTV-Server'),
  D('beste-iptv-app-auswahl-kriterien-diagramm', cred('Beste IPTV App: Auswahl nach Gerät', [['Android TV, Fire TV', 'TiviMate oder Smarters Pro prüfen'], ['Samsung, LG', 'IBO Player oder Smart IPTV prüfen'], ['Apple TV', 'iPlayTV oder Smarters Pro'], ['Handy, PC', 'Smarters Pro oder VLC']], 'Verfügbarkeit im Store vorher nachsehen, sie ändert sich'), 'Diagramm: Empfohlene App-Auswahl nach Gerät für die beste IPTV App'),
  D('ard-zdf-aenderung-jahreswechsel-zeitstrahl-diagramm', path('ARD und ZDF: Änderungen zum Jahreswechsel', ['Ende 2026', 'ARD alpha, tagesschau24, ONE enden', 'Ab Januar 2027', '"neo" und "info" starten'], 'Stand 22. Dezember 2026 nach Medienberichten, Details können sich ändern'), 'Diagramm: Zeitstrahl der ARD-ZDF-Senderänderungen zum Jahreswechsel auf 2027'),
  D('iptv-oesterreich-orf-sender-schema-diagramm', cred('IPTV Österreich: ORF und Privatsender', [['ORF 1, ORF 2', 'öffentlich-rechtlich'], ['ORF III', 'Kultur und Information'], ['ORF Sport +', 'Sportkanal'], ['ORF ON', 'Mediathek, meist auf Österreich begrenzt']], 'Quelle: Wikipedia ORF, Stand 22. Dezember 2026'), 'Diagramm: ORF Sender und die Mediathek ORF ON im Überblick für IPTV Österreich'),
  D('iptv-schweiz-srf-rts-rsi-sender-diagramm', cred('IPTV Schweiz: die drei Sprachregionen', [['SRF', 'SRF 1, SRF zwei, SRF info'], ['RTS', 'RTS 1, RTS 2, RTS Info'], ['RSI', 'RSI La 1, RSI La 2'], ['Deutsche Sender', 'ARD, ZDF und weitere']], 'Quelle: Wikipedia SRG SSR, Stand 22. Dezember 2026'), 'Diagramm: SRF, RTS und RSI als Sender der Sprachregionen für IPTV Schweiz'),
];

// Kleine Logos der Sender (Wikimedia Commons, Originalfarben). Datei: assets/logos/<file>.svg -> public/img/<name>.webp, Höhe 48.
export const logos = [
  { name: 'das-erste-senderlogo', file: 'daserste', label: 'Das Erste' },
  { name: 'zdf-senderlogo', file: 'zdf', label: 'ZDF' },
  { name: 'dreisat-senderlogo', file: '3sat', label: '3sat' },
  { name: 'kika-senderlogo', file: 'kika', label: 'KiKA' },
  { name: 'rtl-senderlogo', file: 'rtl', label: 'RTL' },
  { name: 'vox-senderlogo', file: 'vox', label: 'VOX' },
  { name: 'super-rtl-senderlogo', file: 'superrtl', label: 'Super RTL' },
  { name: 'kabel-eins-senderlogo', file: 'kabeleins', label: 'kabel eins' },
  { name: 'orf-eins-senderlogo', file: 'orf1', label: 'ORF 1' },
  { name: 'orf-2-senderlogo', file: 'orf2', label: 'ORF 2' },
  { name: 'srf-1-senderlogo', file: 'srf1', label: 'SRF 1' },
  { name: 'prosieben-senderlogo', file: 'prosieben', label: 'ProSieben' },
  { name: 'kabel-eins-doku-senderlogo', file: 'kabeleinsdoku', label: 'kabel eins Doku' },
  { name: 'n-tv-senderlogo', file: 'ntv', label: 'n-tv' },
  { name: 'arte-senderlogo', file: 'arte', label: 'arte' },
  { name: 'phoenix-senderlogo', file: 'phoenix', label: 'phoenix' },
];

// Kleine Filmplakate für den Streifen (aus der Bibliothek, mit Genehmigung des Inhabers für diese Seite): Datei -> Titel
export const posters = [
  { name: 'filmplakat-michael', file: 'p1.jpg', title: 'Michael' },
  { name: 'filmplakat-project-hail-mary', file: 'p2.jpg', title: 'Project Hail Mary' },
  { name: 'filmplakat-toy-story-5', file: 'p3.jpg', title: 'Toy Story 5' },
  { name: 'filmplakat-the-odyssey', file: 'p4.jpg', title: 'The Odyssey' },
  { name: 'filmplakat-spider-man-brand-new-day', file: 'p5.jpg', title: 'Spider-Man Brand New Day' },
  { name: 'filmplakat-minions-und-monsters', file: 'p6.jpg', title: 'Minions und Monsters' },
  { name: 'filmplakat-super-mario-galaxy-movie', file: 'p7.jpg', title: 'The Super Mario Galaxy Movie' },
  { name: 'filmplakat-scream-vi', file: 'p8.png', title: 'Scream VI' },
  { name: 'filmplakat-kraven-the-hunter', file: 'p9.png', title: 'Kraven the Hunter' },
  { name: 'filmplakat-madame-web', file: 'p10.png', title: 'Madame Web' },
  { name: 'filmplakat-the-equalizer-3', file: 'p11.png', title: 'The Equalizer 3' },
];

export const imageAlt = Object.fromEntries([
  ...images.map((i) => [i.name, i.alt]),
  ...logos.map((l) => [l.name, `${l.label} Logo`]),
  ...posters.map((p) => [p.name, `Filmplakat ${p.title}`]),
]);

export const stage = {
  flat: 'geraete-buehne-iptv-deutschland',
  tv: 'bildschirm-fernseher-zugangsdaten',
  tablet: 'bildschirm-tablet-player-start',
  phone: 'bildschirm-handy-app-kacheln',
  alt: 'Fernseher, Tablet und Smartphone zeigen IPTV Deutschland und IPTV Germany VIP auf jedem Gerät',
};

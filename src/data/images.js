// Bildregister. Quellen liegen in assets/source (aus der Bibliothek des Inhabers, kopiert, neu zugeschnitten, umgefärbt, umbenannt).
// scripts/images.mjs schreibt public/img/<name>-<breite>.webp und src/data/image-manifest.json. Herkunft: image-sources.md
export const images = [
  { name: 'fire-tv-stick-iptv-einrichten', source: 's-stick.webp', crop: { left: 120, top: 60, width: 1360, height: 765 }, widths: [480, 760], hue: -88 },
  { name: 'smart-tv-iptv-einrichten-fernseher', source: 's-two-tv.webp', crop: { left: 0, top: 80, width: 1600, height: 760 }, widths: [480, 760], hue: -88 },
  { name: 'android-box-iptv-einrichten-geraet', source: 's-box.png', crop: { left: 60, top: 230, width: 900, height: 506 }, widths: [480, 760], sat: 0.85 },
  { name: 'iptv-testzugang-schritte-fernseher', source: 's-steps.webp', crop: { left: 0, top: 0, width: 1120, height: 630 }, widths: [480, 760], hue: -88 },
  { name: 'iptv-ruckelt-pruefliste-fernseher', source: 's-buffer.webp', crop: { left: 40, top: 0, width: 1120, height: 630 }, widths: [480, 760], hue: -88 },
  { name: 'm3u-playlist-xtream-codes-zugang', source: 's-login.webp', crop: { left: 0, top: 0, width: 1120, height: 630 }, widths: [480, 760], hue: -88 },
  { name: 'iptv-bandbreite-ethernet-wlan-vergleich', source: 's-eth.webp', crop: { left: 0, top: 25, width: 800, height: 450 }, widths: [480, 760], hue: -175 },
  { name: 'deutsches-fernsehen-ausland-wohnzimmer', source: 's-family.webp', crop: { left: 220, top: 0, width: 1463, height: 823 }, widths: [480, 760], sat: 0.8, bright: 0.95 },
];

export const imageAlt = {
  'fire-tv-stick-iptv-einrichten': 'Fire TV Stick und Fernbedienung: IPTV Fire TV Stick einrichten über Apps und Browser',
  'smart-tv-iptv-einrichten-fernseher': 'Zwei Fernseher mit Wiedergabeliste: IPTV Smart TV einrichten bei Samsung und LG',
  'android-box-iptv-einrichten-geraet': 'Android Box mit Fernbedienung auf einem Holzschrank: IPTV Android Box einrichten',
  'iptv-testzugang-schritte-fernseher': 'Fernseher, Stick und Fernbedienung über den Schritten zum IPTV Test kostenlos',
  'iptv-ruckelt-pruefliste-fernseher': 'Fernseher mit Ladekreis und Prüfliste: wenn IPTV ruckelt, hilft die Reihenfolge',
  'm3u-playlist-xtream-codes-zugang': 'Anmeldeformular und Wiedergabelisten-Datei: M3U Playlist IPTV oder Xtream Codes',
  'iptv-bandbreite-ethernet-wlan-vergleich': 'LAN-Kabel und WLAN im Vergleich für die IPTV Bandbreite 4K',
  'deutsches-fernsehen-ausland-wohnzimmer': 'Familie schaut abends fern im Wohnzimmer: deutsches Fernsehen im Ausland',
};

export const stage = {
  flat: 'geraete-buehne-iptv-deutschland',
  tv: 'bildschirm-fernseher-zugangsdaten',
  tablet: 'bildschirm-tablet-player-start',
  phone: 'bildschirm-handy-app-kacheln',
  alt: 'Fernseher, Tablet und Smartphone auf einer Bühne: IPTV Deutschland auf jedem Gerät',
};

// Zentrale Seitenfakten. Nur bestätigte Angaben (Playbook §4). Preise stehen in src/lib/plans.js, Betreiberdaten in src/lib/legal.js.
export const site = {
  name: 'IPTV Germany VIP',
  url: 'https://www.iptvgermanyvip.de',
  domain: 'iptvgermanyvip.de',
  email: 'support@iptvgermanyvip.de',
  alternateNames: ['IPTVGermanyVIP', 'Germany IPTV VIP', 'IPTV Germany'],
  whatsapp: '212753936672', // nur innerhalb von wa.me-Links, nie als Text
  published: '2026-12-21',
  updated: '2026-12-21',
  facts: {
    channels: '40.000+',
    vod: '200.000+',
    uptime: '99,9 %',
    refundDays: 5,
  },
};

export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const wa = {
  trial: 'Guten Tag, ich möchte IPTV Germany VIP kostenlos testen. Mein Gerät ist: ',
  help: 'Guten Tag, ich brauche Hilfe bei der Einrichtung. Mein Gerät ist: ',
  general: 'Guten Tag, ich habe eine Frage zu IPTV Germany VIP: ',
  refund: 'Guten Tag, ich möchte die 5-Tage-Rückerstattung wegen eines ungelösten technischen Problems nutzen. Mein Problem: ',
};

export const nav = {
  main: [
    { href: '/iptv-abo-preise/', label: 'Preise' },
    { href: '/iptv-einrichten/', label: 'Einrichten' },
    { href: '/deutsche-sender-iptv/', label: 'Deutsche Sender' },
    { href: '/iptv-geraete-kompatibel/', label: 'Geräte' },
    { href: '/blog/', label: 'Ratgeber' },
  ],
  more: [
    { href: '/iptv-test-kostenlos/', label: 'Kostenlos testen' },
    { href: '/deutsches-fernsehen-im-ausland/', label: 'Deutsches Fernsehen im Ausland' },
    { href: '/iptv-app/', label: 'IPTV App' },
    { href: '/iptv-anbieter-deutschland/', label: 'IPTV Anbieter prüfen' },
    { href: '/iptv-oesterreich/', label: 'IPTV Österreich' },
    { href: '/iptv-schweiz/', label: 'IPTV Schweiz' },
    { href: '/faq/', label: 'Häufige Fragen' },
    { href: '/ueber-uns/', label: 'Über uns' },
    { href: '/kontakt/', label: 'Kontakt' },
  ],
  legal: [
    { href: '/impressum/', label: 'Impressum' },
    { href: '/datenschutz/', label: 'Datenschutz' },
    { href: '/agb/', label: 'AGB' },
    { href: '/widerruf/', label: 'Widerruf' },
  ],
};

// Einheitliche Formulierungen für Bestellung, Widerruf und Rückerstattung (gleiche Worte auf Preisseite, AGB, Widerruf, FAQ).
export const terms = {
  consent: 'Mit Ihrer Bestellung verlangen Sie ausdrücklich, dass wir sofort mit der Leistung beginnen, und bestätigen, dass Ihr Widerrufsrecht damit mit Beginn der Leistung erlischt.',
  consentOrder: 'Ich verlange ausdrücklich, dass Sie sofort mit der Leistung beginnen, und bestätige, dass mein Widerrufsrecht damit mit Beginn der Leistung erlischt.',
  refund: 'Unabhängig vom gesetzlichen Widerrufsrecht erstatten wir den Betrag innerhalb von 5 Tagen nach Kauf, wenn ein technisches Problem trotz Hilfe nicht gelöst wird.',
};

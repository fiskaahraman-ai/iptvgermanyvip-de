// Betreiberangaben für Impressum, Datenschutz, AGB und Widerruf. Nur hier eintragen.
// Ein leeres Feld wird auf den Seiten nicht angezeigt (weder Zeile noch Bezeichnung).
export const legal = {
  operatorName: '',
  street: '',
  postalCode: '',
  city: '',
  country: '',
  vatId: '',
  responsibleForContent: '', // Verantwortlich nach § 18 Abs. 2 MStV
  email: 'support@iptvgermanyvip.de',
  whatsappUrl: 'https://wa.me/212753936672',
};

export const addressLines = () => {
  const l = [];
  if (legal.operatorName) l.push(legal.operatorName);
  if (legal.street) l.push(legal.street);
  const city = [legal.postalCode, legal.city].filter(Boolean).join(' ');
  if (city) l.push(city);
  if (legal.country) l.push(legal.country);
  return l;
};

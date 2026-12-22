// ALLE Preise der Seite stehen nur hier (EUR, brutto). 1 Gerät ist die Basis.
// 2 Geräte = 2 x Basis - 10 %, 3 Geräte = 2,5 x Basis (auf Cent gerundet, hier fest eingetragen).
// Herleitung: price-research.md. Seiten, Schema, AGB und Widerruf lesen von hier.
export const screenOptions = [1, 2, 3];

export const plans = [
  { id: '3m', months: 3, enabled: true, prices: { 1: 24.99, 2: 44.98, 3: 62.48 } },
  { id: '6m', months: 6, enabled: true, prices: { 1: 44.99, 2: 80.98, 3: 112.48 } },
  { id: '12m', months: 12, enabled: true, prices: { 1: 54.99, 2: 98.98, 3: 137.48 }, recommended: true },
];

export const activePlans = plans.filter((p) => p.enabled);

export const eur = (n) => n.toFixed(2).replace('.', ',') + ' €';
export const perMonth = (price, months) => eur(price / months);
export const planName = (m) => `${m} Monate`;
export const lowestMonthly = () => eur(Math.min(...activePlans.map((p) => p.prices[1] / p.months)));

// In jedem Tarif enthalten (bestätigte Angaben).
export const included = [
  '40.000+ Live-Sender',
  '200.000+ Filme und Serien',
  '4K und Full HD',
  'TV-Programm (EPG)',
  'Xtream Codes und M3U',
  '99,9 % Server-Verfügbarkeit',
  'Hilfe per WhatsApp rund um die Uhr',
  'Kostenloser Test auf Anfrage',
  '5 Tage Rückerstattung bei ungelösten technischen Problemen',
];

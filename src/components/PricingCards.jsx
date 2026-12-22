import Link from '@/components/Link';
import { activePlans, screenOptions, eur, perMonth, planName, included } from '@/lib/plans';
import { waLink, terms } from '@/config/site';
import { IconCheck } from './Icons';

const noun = (n) => (n === 1 ? 'Gerät' : 'Geräte');

// Server-Komponente ohne JavaScript: die Geräteauswahl ist eine Radiogruppe, CSS blendet die passende Preisvariante ein.
export default function PricingCards({ idPrefix = 'tarife', defaultScreens = 1, compact = false }) {
  const name = `${idPrefix}-geraete`;
  return (
    <div className="gv-plans">
      <div className="gv-switch-row">
        <p className="gv-switch-label" id={`${idPrefix}-label`}>Geräte, die gleichzeitig schauen</p>
        <div className="gv-switch" role="radiogroup" aria-labelledby={`${idPrefix}-label`}>
          {screenOptions.map((n) => (
            <input key={`i${n}`} className="gv-sw-in" type="radio" name={name} id={`${idPrefix}-${n}`} value={n} defaultChecked={n === defaultScreens} />
          ))}
          {screenOptions.map((n) => (
            <label key={`l${n}`} className={`gv-switch-opt gv-sw-l${n}`} htmlFor={`${idPrefix}-${n}`}>{n} {noun(n)}</label>
          ))}
        </div>
      </div>
      <div className="gv-plan-grid">
        {activePlans.map((p) => (
          <article key={p.id} className={`gv-plan${p.recommended ? ' gv-rec' : ''}`}>
            <div className="gv-plan-head">
              <h3>IPTV Abo für {planName(p.months)}</h3>
              {p.recommended && <span className="gv-badge">Niedrigster Monatspreis</span>}
            </div>
            {screenOptions.map((screens) => {
              const price = p.prices[screens];
              const msg = `Guten Tag, ich möchte das ${p.months}-Monats-Abo für ${screens} ${noun(screens)} (${eur(price)}) bestellen. ${terms.consentOrder}`;
              return (
                <div key={screens} className={`gv-var gv-v${screens}`}>
                  <p className="gv-plan-price"><span>{eur(price)}</span> gesamt</p>
                  <p className="gv-plan-month">{perMonth(price, p.months)} pro Monat</p>
                  <ul className="gv-plan-list">
                    <li><IconCheck />{screens} {noun(screens)} gleichzeitig</li>
                    {(compact ? included.slice(0, 5) : included).map((t) => <li key={t}><IconCheck />{t}</li>)}
                  </ul>
                  {p.recommended
                    ? <a className="gv-btn" href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Jetzt starten mit dem ${p.months}-Monats-Abo`}>Jetzt starten</a>
                    : <a className="gv-btn gv-btn--ghost" href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Paket wählen: ${p.months}-Monats-Abo`}>Paket wählen</a>}
                </div>
              );
            })}
            <p className="gv-consent">{terms.consent}</p>
          </article>
        ))}
      </div>
      <p className="gv-consent-link"><Link href="/widerruf/">Wie das Widerrufsrecht erlischt</Link></p>
    </div>
  );
}

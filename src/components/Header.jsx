'use client';
import Link from '@/components/Link';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { IconMenu, IconClose } from './Icons';
import { nav } from '@/config/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <header className={`gv-header${open ? ' is-open' : ''}`}>
      <div className="gv-wrap gv-header-row">
        <Link href="/" className="gv-logo-link" aria-label="IPTV Germany VIP, zur Startseite" onClick={close}><Logo /></Link>
        <nav className="gv-nav" aria-label="Hauptmenü">
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <Link href="/iptv-test-kostenlos/" className="gv-btn gv-btn--sm gv-header-cta">Kostenlos testen</Link>
        <button type="button" className="gv-burger" aria-expanded={open} aria-controls="gv-mobile" aria-label={open ? 'Menü schließen' : 'Menü öffnen'} onClick={() => setOpen((o) => !o)}>
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>
      <div id="gv-mobile" className={`gv-mobile${open ? ' is-open' : ''}`}>
        <nav aria-label="Mobiles Menü">
          <Link href="/" onClick={close}>Startseite</Link>
          {[...nav.main, ...nav.more].map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}

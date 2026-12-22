import Link from '@/components/Link';
import Logo from './Logo';
import { nav } from '@/config/site';

export default function Footer() {
  return (
    <footer className="gv-footer">
      <div className="gv-wrap gv-footer-grid">
        <div className="gv-footer-brand">
          <Link href="/" className="gv-logo-link" aria-label="IPTV Germany VIP, zur Startseite"><Logo /></Link>
          <p>IPTV Germany VIP: IPTV mit deutschen Sendern, Anleitungen für jedes Gerät und Hilfe auf Deutsch per WhatsApp.</p>
        </div>
        <nav aria-label="Themen" className="gv-footer-col">
          <p className="gv-footer-title">Themen</p>
          {nav.main.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Mehr" className="gv-footer-col">
          <p className="gv-footer-title">Mehr</p>
          {nav.more.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <nav aria-label="Rechtliches" className="gv-footer-col">
          <p className="gv-footer-title">Rechtliches</p>
          {nav.legal.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
      </div>
      <div className="gv-wrap gv-footer-base">
        <p>&copy; 2026 IPTV Germany VIP. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  );
}

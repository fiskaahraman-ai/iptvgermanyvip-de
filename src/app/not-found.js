import Link from '@/components/Link';

export const metadata = { title: { absolute: 'Seite nicht gefunden | IPTV Germany VIP' }, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="gv-sec">
      <div className="gv-wrap gv-narrow">
        <h1>Diese Seite gibt es nicht</h1>
        <p className="gv-lead">Der Link ist veraltet oder falsch getippt. Hier geht es weiter:</p>
        <p><Link className="gv-btn" href="/">Zur Startseite</Link> <Link className="gv-btn gv-btn--ghost" href="/iptv-einrichten/">Anleitungen ansehen</Link></p>
      </div>
    </section>
  );
}

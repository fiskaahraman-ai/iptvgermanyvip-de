import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import Img from '@/components/Img';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { posts } from '@/data/posts';
import { meta } from '@/data/meta';
import { imageAlt } from '@/data/images';
import { deDate } from '@/lib/format';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const metadata = buildMetadata(meta.blog);
const crumbs = [{ label: 'Startseite', href: '/' }, { label: 'Ratgeber', href: '/blog/' }];

export default function BlogIndex() {
  const m = meta.blog;
  return (
    <>
      <JsonLd data={graph(organization(), website(), webpage({ path: m.path, title: m.title, description: m.description, updated: m.updated }), breadcrumb(crumbs))} />
      <PageHead crumbs={crumbs} h1="IPTV Ratgeber: Hilfe bei Technik, Zugängen und Bildproblemen" lead="Der IPTV Ratgeber sammelt sechs ausführliche Artikel: wenn das Bild ruckelt, wenn Sie zwischen M3U und Xtream Codes wählen müssen wenn Sie wissen wollen, wie viel Bandbreite 4K braucht, und zu TV-Programm, VPN und der Wahl der App." updated={m.updated} />
      <Section>
        <div className="gv-postlist">
          {posts.map((p) => (
            <article key={p.slug} className="gv-postcard">
              <Link href={`/blog/${p.slug}/`} className="gv-postcard-img"><Img name={p.image} alt={p.slug === posts[0].slug ? 'IPTV Ratgeber: Prüfliste mit Fernseher gegen Bildruckeln' : imageAlt[p.image]} sizes="(max-width: 800px) 92vw, 360px" /></Link>
              <div>
                <h2><Link href={`/blog/${p.slug}/`}>{p.h1}</Link></h2>
                <p>{p.lead}</p>
                <p className="gv-post-meta">Veröffentlicht am <time dateTime={p.published}>{deDate(p.published)}</time></p>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section alt narrow>
        <h2>Mehr Hilfe im IPTV Ratgeber</h2>
        <p>Schrittweise Anleitungen für Ihr Gerät finden Sie unter <Link href="/iptv-einrichten/">IPTV einrichten am Gerät</Link>, die Geräteübersicht unter <Link href="/iptv-geraete-kompatibel/">kompatible Geräte</Link>. Weitere Themen für den IPTV Ratgeber sind jederzeit willkommen: schreiben Sie uns.</p>
      </Section>
      <CtaBand title="Frage zum IPTV Ratgeber?" text="Schreiben Sie uns auf WhatsApp, wir antworten auf Deutsch." waText="Guten Tag, ich habe eine Frage zu einem Artikel von IPTV Germany VIP: " />
    </>
  );
}

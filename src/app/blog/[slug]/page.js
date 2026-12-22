import { notFound } from 'next/navigation';
import Link from '@/components/Link';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section, CtaBand } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { posts, postBySlug } from '@/data/posts';
import { deDate } from '@/lib/format';
import { buildMetadata, organization, website, webpage, breadcrumb, article, graph } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { plain } from '@/lib/rich';
import { faqPage } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  const m = buildMetadata({ path: `/blog/${p.slug}/`, title: p.title, description: p.description });
  m.openGraph.type = 'article';
  return m;
}

export default async function Post({ params }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}/`;
  const crumbs = [{ label: 'Startseite', href: '/' }, { label: 'Ratgeber', href: '/blog/' }, { label: p.h1.split(':')[0], href: path }];
  const faqBlock = p.blocks.find((b) => b.t === 'faq');
  const data = graph(
    organization(), website(),
    webpage({ path, title: p.title, description: p.description, updated: p.updated }),
    breadcrumb(crumbs),
    article(p, path, `/img/${p.image}-760.webp`, 'BlogPosting'),
    faqBlock && faqPage(faqBlock.items.map((i) => ({ q: i.q, a: plain(i.a) }))),
  );
  return (
    <>
      <JsonLd data={data} />
      <div className="gv-pagehead">
        <div className="gv-wrap gv-narrow">
          <Breadcrumbs crumbs={crumbs} />
          <h1>{p.h1}</h1>
          <p className="gv-lead">{p.lead}</p>
          <p className="gv-post-meta">
            <span>Von <Link href="/ueber-uns/">Support-Team</Link></span>
            <span>Veröffentlicht am <time dateTime={p.published}>{deDate(p.published)}</time></span>
            <span>Aktualisiert am <time dateTime={p.updated}>{deDate(p.updated)}</time></span>
          </p>
        </div>
      </div>
      <Section>
        <div className="gv-post-body gv-prose gv-narrow"><Blocks blocks={p.blocks} eagerFirst /></div>
      </Section>
      <CtaBand title="Auf dem eigenen Fernseher prüfen" text="Fragen Sie einen kostenlosen Test an und gehen Sie die Schritte des Artikels auf Ihrem Gerät durch." waText="Guten Tag, ich möchte IPTV Germany VIP kostenlos testen. Mein Gerät ist: " waLabel="Test auf WhatsApp anfragen" href="/blog/" hrefLabel="Weitere Beiträge" />
    </>
  );
}

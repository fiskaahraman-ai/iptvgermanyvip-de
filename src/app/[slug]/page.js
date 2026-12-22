import { notFound } from 'next/navigation';
import ContentPage from '@/components/ContentPage';
import JsonLd from '@/components/JsonLd';
import { PageHead, Section } from '@/components/Shell';
import { Blocks } from '@/components/Blocks';
import { pages } from '@/data/pages';
import { legalPages } from '@/data/legalPages';
import { meta } from '@/data/meta';
import { buildMetadata, organization, website, webpage, breadcrumb, graph } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => [...Object.keys(pages).filter((k) => k !== 'iptv-app'), ...Object.keys(legalPages)].map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (pages[slug]) return buildMetadata(meta[pages[slug].meta]);
  if (legalPages[slug]) return buildMetadata(meta[legalPages[slug]().meta]);
  return {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (pages[slug]) return <ContentPage page={pages[slug]} />;
  if (legalPages[slug]) {
    const p = legalPages[slug]();
    const m = meta[p.meta];
    const crumbs = [{ label: 'Startseite', href: '/' }, { label: p.h1, href: m.path }];
    return (
      <>
        <JsonLd data={graph(organization(), website(), webpage({ path: m.path, title: m.title, description: m.description, updated: m.updated }), breadcrumb(crumbs))} />
        <PageHead crumbs={crumbs} h1={p.h1} lead={p.lead} />
        <Section narrow><Blocks blocks={p.blocks} eagerFirst /></Section>
      </>
    );
  }
  notFound();
}

import { notFound } from 'next/navigation';
import GuideView from '@/components/GuideView';
import { deviceGuides, guideByKey, guidePath } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => deviceGuides.map((g) => ({ device: `iptv-${g.key}` }));
const find = (d) => { const g = guideByKey(d.replace(/^iptv-/, '')); return g && g.group !== 'app' ? g : null; };

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = find(device);
  if (!g) return {};
  return buildMetadata({ path: guidePath(g), ...guideMeta[g.key] });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = find(device);
  if (!g) notFound();
  return <GuideView g={g} />;
}

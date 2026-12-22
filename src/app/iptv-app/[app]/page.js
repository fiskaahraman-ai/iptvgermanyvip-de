import { notFound } from 'next/navigation';
import GuideView from '@/components/GuideView';
import { appGuides, guideByKey, guidePath } from '@/data/guides';
import { guideMeta } from '@/data/meta';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => appGuides.map((g) => ({ app: g.key + '-einrichten' }));
const find = (k) => { const g = guideByKey(String(k).replace(/-einrichten$/, '')); return g && g.group === 'app' ? g : null; };

export async function generateMetadata({ params }) {
  const { app } = await params;
  const g = find(app);
  if (!g) return {};
  return buildMetadata({ path: guidePath(g), ...guideMeta[g.key] });
}

export default async function AppGuidePage({ params }) {
  const { app } = await params;
  const g = find(app);
  if (!g) notFound();
  return <GuideView g={g} />;
}

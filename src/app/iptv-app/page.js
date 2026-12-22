import ContentPage from '@/components/ContentPage';
import { pages } from '@/data/pages';
import { meta } from '@/data/meta';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(meta.app);
export default function AppHub() { return <ContentPage page={pages['iptv-app']} />; }

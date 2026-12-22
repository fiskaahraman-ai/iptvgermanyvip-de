// Sitemaps werden bei jedem Build aus den Inhaltsdaten erzeugt. lastmod = Feld `updated` des Eintrags.
import { site } from '@/config/site';
import { meta } from '@/data/meta';
import { guides } from '@/data/guides';
import { posts } from '@/data/posts';

export function sitemapGroups() {
  const pages = Object.values(meta).filter((m) => m.path && !m.noindex).map((m) => ({ path: m.path, lastmod: m.updated }));
  const einrichten = guides.map((g) => ({ path: `/iptv-einrichten/iptv-${g.key}/`, lastmod: g.updated }));
  const blog = posts.map((p) => ({ path: `/blog/${p.slug}/`, lastmod: p.updated }));
  return { pages, guides: einrichten, posts: blog };
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xml = (body) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
const newest = (list) => list.map((e) => e.lastmod).filter(Boolean).sort().pop() || null;

export function urlsetResponse(group) {
  const list = sitemapGroups()[group];
  const rows = list.map((e) => `  <url><loc>${esc(site.url + e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`);
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>`);
}

export function indexResponse() {
  const g = sitemapGroups();
  const rows = Object.entries(g).filter(([, list]) => list.length).map(([name, list]) => `  <sitemap><loc>${esc(`${site.url}/sitemap-${name}.xml`)}</loc>${newest(list) ? `<lastmod>${newest(list)}</lastmod>` : ''}</sitemap>`);
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</sitemapindex>`);
}

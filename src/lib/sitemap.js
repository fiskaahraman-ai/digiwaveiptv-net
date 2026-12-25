// The three sitemaps are built from the same page list the routes are built from.
import { allPages } from '@/data/pages';
import { site } from '@/data/site';

const groups = { pages: ['core', 'fix'], guides: ['guide'], posts: ['post'] };
const rows = (name) => allPages.filter((p) => !p.noindex && groups[name].includes(p.kind));
const send = (body) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml' } });

export function urlset(name) {
  const list = rows(name).map((p) => `<url><loc>${site.url}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`);
  return send(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.join('\n')}\n</urlset>`);
}

export function sitemapIndex() {
  const list = Object.keys(groups).map((name) => {
    const newest = rows(name).map((p) => p.updated).sort().at(-1);
    return `<sitemap><loc>${site.url}/sitemap-${name}.xml</loc><lastmod>${newest}</lastmod></sitemap>`;
  });
  return send(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list.join('\n')}\n</sitemapindex>`);
}

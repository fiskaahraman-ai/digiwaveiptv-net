import { site, terms, priceFor } from '@/data/site';
import { pictures } from '@/data/pictures';
import { bare } from './rich';

export function metaFor(page) {
  const url = site.url + page.path;
  const img = `${site.url}/pics/${page.img || 'remote-aimed-soccer-match-night'}.webp`;
  return {
    title: page.title,
    description: page.meta,
    alternates: { canonical: url },
    robots: page.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: page.kind === 'post' ? 'article' : 'website', url, title: page.title, description: page.meta, siteName: site.name, locale: 'en_CA', images: [img] },
    twitter: { card: 'summary_large_image', title: page.title, description: page.meta, images: [img] },
  };
}

export function pageGraph(page) {
  const url = site.url + page.path;
  const org = { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/mark.svg`, alternateName: site.alternate };
  const web = { '@type': 'WebSite', '@id': `${site.url}/#web`, name: site.name, url: `${site.url}/`, inLanguage: 'en-CA', publisher: { '@id': org['@id'] } };
  const graph = [org, web];
  if (page.path !== '/') {
    const mid = page.kind === 'guide' ? ['Setup', '/setup/'] : page.kind === 'post' ? ['Articles', '/blog/'] : null;
    const chain = [['Home', '/'], ...(mid ? [mid] : []), [page.crumb, page.path]];
    graph.push({ '@type': 'BreadcrumbList', itemListElement: chain.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + p })) });
  }
  if (page.kind === 'guide' || page.kind === 'post') {
    graph.push({ '@type': page.kind === 'post' ? 'BlogPosting' : 'TechArticle', headline: page.h1, description: page.lead, mainEntityOfPage: url, datePublished: page.updated, dateModified: page.updated, image: `${site.url}/pics/${page.img}.webp`, author: { '@type': 'Organization', name: 'Digiwave IPTV Support team', url: `${site.url}/about/` }, publisher: { '@id': org['@id'] } });
  }
  if (page.path === '/pricing/') {
    graph.push({ '@type': 'Product', name: 'Digiwave IPTV subscription', description: bare(page.lead), image: `${site.url}/pics/${page.img}.webp`, brand: { '@type': 'Brand', name: site.name },
      offers: terms.map((t) => ({ '@type': 'Offer', name: `${t.months} months, 1 screen`, price: priceFor(t.price, 1), priceCurrency: 'CAD', url, availability: 'https://schema.org/InStock' })) });
  }
  if (page.faq) graph.push({ '@type': 'FAQPage', mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: bare(a) } })) });
  if (pictures[page.img]) graph.push({ '@type': 'ImageObject', contentUrl: `${site.url}/pics/${page.img}.webp`, caption: pictures[page.img].alt });
  return { '@context': 'https://schema.org', '@graph': graph };
}

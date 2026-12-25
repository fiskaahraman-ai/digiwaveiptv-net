import { notFound } from 'next/navigation';
import Page from '@/components/Page';
import { everyPage, byPath } from '@/data/pages';
import { metaFor } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => everyPage.map((p) => ({ slug: p.path.split('/').filter(Boolean) }));
const find = async (params) => {
  const { slug = [] } = await params;
  return byPath.get(slug.length ? `/${slug.join('/')}/` : '/');
};
export async function generateMetadata({ params }) {
  const page = await find(params);
  return page ? metaFor(page) : {};
}
export default async function Route({ params }) {
  const page = await find(params);
  if (!page) notFound();
  return <Page page={page} />;
}

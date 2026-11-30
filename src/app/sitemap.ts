export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { foods, nutrients, topics, articles } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://moulik.ciphertextlabs.com';
  const routes = [
    '',
    'foods',
    'nutrients',
    'health',
    'articles',
    'tools',
    'tools/bmi',
    'tools/plate-builder',
    'tools/compare',
    'tools/label-explorer',
    'myths',
    'habits',
    'safety',
    'safety/organic-claims',
    'seasonal',
    'about',
    'methodology',
    'editorial-policy',
    'privacy',
    'contact',
  ];
  const urls: string[] = [];
  for (const l of ['bn', 'en']) {
    urls.push(
      ...routes.map((r) => `${base}/${l}/${r ? `${r}/` : ''}`),
      ...foods.map((f) => `${base}/${l}/foods/${f.slug}/`),
      ...nutrients.map((n) => `${base}/${l}/nutrients/${n.slug}/`),
      ...topics.map((t) => `${base}/${l}/health/${t.slug}/`),
      ...articles.map((a) => `${base}/${l}/articles/${a.slug}/`),
    );
  }
  return urls.map((url) => ({ url, lastModified: new Date('2026-11-25') }));
}

import type { MetadataRoute } from 'next';
import { notFound } from 'next/navigation';
import { siteOrigin } from './shared/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) notFound();
  return [{ url: `${siteOrigin}/` }];
}

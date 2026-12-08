import type { MetadataRoute } from 'next';
import { siteOrigin } from './shared/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: siteOrigin && `${siteOrigin}/sitemap.xml`,
  };
}

import type { Metadata, Viewport } from 'next';
import { Anton, Space_Grotesk, Instrument_Serif, Pixelify_Sans } from 'next/font/google';
import { siteDescription, siteOrigin, siteTitle } from './shared/site';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin', 'vietnamese'],
  preload: false,
  variable: '--font-anton',
  display: 'swap',
});

const space = Space_Grotesk({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-space',
  display: 'swap',
});

const instrument = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  preload: false,
  variable: '--font-instrument',
  display: 'swap',
});

const pixelify = Pixelify_Sans({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-pixel',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: 'Anh Khoa' }],
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
  alternates: siteOrigin ? { canonical: siteOrigin } : undefined,
  openGraph: {
    type: 'website', locale: 'vi_VN', siteName: 'Anh Khoa Portfolio',
    title: siteTitle, description: siteDescription, url: siteOrigin,
    images: siteOrigin ? [{ url: '/projects/ai-study-hub.webp', width: 1897, height: 916, alt: 'Giao diện dự án AI Study Hub — MindSpace' }] : undefined,
  },
  twitter: { card: siteOrigin ? 'summary_large_image' : 'summary', title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${anton.variable} ${space.variable} ${instrument.variable} ${pixelify.variable}`}>
      <body>{children}</body>
    </html>
  );
}

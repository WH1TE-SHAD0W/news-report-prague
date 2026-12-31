import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/lib/content';
import './globals.css';

// Overpass: drawn after road sign lettering, like the signs that hang from the bridge. Self-hosted.
const overpass = localFont({
  src: [
    { path: '../node_modules/@fontsource-variable/overpass/files/overpass-latin-wght-normal.woff2', weight: '100 900' },
  ],
  variable: '--font-latin',
  display: 'swap',
});
const overpassExt = localFont({
  src: [{ path: '../node_modules/@fontsource-variable/overpass/files/overpass-latin-ext-wght-normal.woff2', weight: '100 900' }],
  variable: '--font-czech',
  display: 'swap',
  preload: false,
});

const image = { url: '/media/preview.jpg', width: 1200, height: 630, alt: 'Drawing: a train beside a red signal, tracks running on to a bridge.' };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  authors: [{ name: SITE.author }],
  alternates: { canonical: `${SITE.url}/` },
  openGraph: { title: SITE.title, description: SITE.description, url: `${SITE.url}/`, type: 'article', images: [image] },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: [image.url] },
};
export const viewport: Viewport = { themeColor: '#d3dbce' };

// Decides before the first paint whether the page moves: `live` pins the drawing, without it every beat is a finished picture.
// A link to #cause jumps past the first picture, so the one it needs is sent for at once.
const mode = `(function(d,m){d.classList.add('js');try{if(m('(prefers-reduced-motion: no-preference)').matches&&document.createElement('canvas').getContext('webgl2')){d.classList.add('live');if(location.hash==='#cause'){var l=document.createElement('link');l.rel='preload';l.as='image';l.href='/stills/wait-whatif-0-'+(m('(max-aspect-ratio: 9/10)').matches?'tall':'wide')+'.webp';document.head.appendChild(l)}}}catch(e){}})(document.documentElement,matchMedia)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${overpass.variable} ${overpassExt.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: mode }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

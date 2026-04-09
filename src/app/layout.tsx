// src/app/layout.tsx
import type { Metadata } from 'next';
import { Archivo_Black, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--F-disp',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--F-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kindness Carnival — 1st May 2026',
  description:
    'A community celebration organized by University of Surrey students, supporting Adoption UK. Free entry. The Front Room, Stag Hill Campus, GU2 7XH. 3:30–7:30 PM.',
  openGraph: {
    title: 'Kindness Carnival — 1st May 2026',
    description: 'Free community event supporting Adoption UK. University of Surrey.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${archivoBlack.variable} ${plusJakartaSans.variable}`}
            style={{ fontFamily: 'var(--F-body)' }}>
        {children}
        <SpeedInsights />
        <Script id="scroll-reveal" strategy="afterInteractive">{`
          const els = document.querySelectorAll('.reveal');
          const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
              if (e.isIntersecting) {
                e.target.classList.add('in');
                io.unobserve(e.target);
              }
            });
          }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
          els.forEach(el => io.observe(el));
        `}</Script>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Fraunces, Geist, Instrument_Sans, Noto_Sans_Devanagari } from 'next/font/google';

import '@/styles/base.css';
import '@/styles/header.css';
import '@/styles/hero.css';
import '@/styles/sections.css';
import '@/styles/footer.css';
import '@/styles/animations.css';
import '@/styles/responsive.css';

import IconSprite from '@/components/IconSprite';

const fraunces = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  variable: '--font-fraunces',
  display: 'swap',
});
const geist = Geist({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-geist', display: 'swap' });
const instrument = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-instrument', display: 'swap' });
const deva = Noto_Sans_Devanagari({ subsets: ['devanagari', 'latin'], weight: ['400', '500'], variable: '--font-deva', display: 'swap' });

export const metadata: Metadata = {
  title: 'Maharashtra Nav Udyojak Kendra — Small machine. Big beginning.',
  description:
    'Start a home-based manufacturing business in Maharashtra. Nine small machines from ₹40,000, hands-on training and buy-back support.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geist.variable} ${instrument.variable} ${deva.variable}`}>
      <body>
        <IconSprite />
        {children}
      </body>
    </html>
  );
}

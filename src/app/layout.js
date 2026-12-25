import { Geologica, Commissioner } from 'next/font/google';
import { TopBar, Foot } from '@/components/Frame';
import Bubble from '@/components/Bubble';
import { site } from '@/data/site';
import './globals.css';

const head = Geologica({ subsets: ['latin'], variable: '--f-head', display: 'swap' });
const text = Commissioner({ subsets: ['latin'], variable: '--f-text', display: 'swap' });

export const metadata = { metadataBase: new URL(site.url), applicationName: site.name };
export const viewport = { themeColor: '#14123a', width: 'device-width', initialScale: 1 };

export default function Root({ children }) {
  return (
    <html lang="en-CA" className={`${head.variable} ${text.variable}`}>
      <body>
        <TopBar />
        {children}
        <Foot />
        <Bubble />
      </body>
    </html>
  );
}

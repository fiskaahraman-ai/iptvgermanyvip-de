import { Urbanist, Albert_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

// Variable Schriften: keine Gewichtsliste angeben.
const display = Urbanist({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const body = Albert_Sans({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
    ],
  },
};
export const viewport = { themeColor: '#131316' };

export default function RootLayout({ children }) {
  return (
    <html lang="de-DE" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="gv-skip" href="#main">Zum Inhalt springen</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

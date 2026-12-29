import type { Metadata } from 'next';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { COMPANY_INFO } from '../lib/constants';

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.name}`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description: COMPANY_INFO.description,

  // ✅ Browser tab logo (favicon)
  icons: {
    icon: [
      { url: '/images/logo.png' },
      { url: '/images/logo.png', type: 'image/png', sizes: '32x32' },
      { url: '/images/logo.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/images/logo.png', sizes: '180x180' }],
    shortcut: ['/images/logo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-neutral-800">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

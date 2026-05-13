import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Cozy Couple Aesthetics | Romantic Bedroom Decor Finds',
  description: 'Shop cozy romantic bedroom decor, warm lighting, fairy lights, bedside lamps, lanterns, and Pinterest-style aesthetic room finds.',
  keywords: ['cozy bedroom decor', 'romantic bedroom ideas', 'warm bedroom lighting', 'Pinterest decor', 'Amazon affiliate decor'],
  openGraph: {
    title: 'Cozy Couple Aesthetics',
    description: 'Pinterest-style cozy bedroom decor finds for romantic spaces.',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="cozy-noise font-body">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

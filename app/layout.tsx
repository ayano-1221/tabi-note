import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Zen_Maru_Gothic } from 'next/font/google';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';

const zenMaruGothic = Zen_Maru_Gothic({
  variable: '--font-zen-maru-gothic',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TabiNote',
  description: '47都道府県の旅の記録',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body className={zenMaruGothic.className}>
        <ScrollToTop />
        <div className="layout">
          <Header />
          <main className="layoutMain">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

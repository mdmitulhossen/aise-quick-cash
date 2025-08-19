// File: app/layout.tsx (updated with Header and Footer)
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Footer from '../components/shared/Footer';
import Header from '../components/shared/Header';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Quick Cash - Fast. Fair. Fully Online.',
  description: 'Get up to 3 months to repay — first-time borrowers qualify in minutes with a simple online application.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
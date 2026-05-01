import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Olympus Titans Lacrosse',
  description: 'What did the ref just call? Lacrosse rules reference for Olympus Titans — Salt Lake City, UT.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} min-h-screen`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}

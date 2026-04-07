import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import '@/styles/globals.css';
import Navbar from '@/components/Navbar';
import { AuthProvider } from '@/lib/auth-context';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'AstraStream',
  description: 'Premium OTT streaming platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className={outfit.variable}>
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <footer className="px-[5%] py-16 text-center mt-24" style={{ borderTop: '1px solid var(--surface)', color: 'var(--text-secondary)' }}>
            <div className="text-2xl font-black bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent mb-4">ASTRA</div>
            <p className="text-sm">&copy; 2026 AstraStream. All rights reserved. Powered by NestJS + Next.js</p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}

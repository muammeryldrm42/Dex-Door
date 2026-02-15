import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dex Door - Browse Solana SPL Tokens',
  description: 'Explore and analyze all SPL tokens on the Solana blockchain with real-time prices and interactive charts.',
  keywords: ['Solana', 'SPL tokens', 'crypto', 'blockchain', 'DeFi', 'price charts'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <a href="/" className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">D</span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900">Dex Door</h1>
                </a>
                <nav className="text-sm text-gray-600">
                  Powered by Solana
                </nav>
              </div>
            </div>
          </header>
          <main>{children}</main>
          <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <p className="text-center text-gray-500 text-sm">
                © 2024 Dex Door. Built with Next.js & Solana. Data from CoinGecko & Solana Token List.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

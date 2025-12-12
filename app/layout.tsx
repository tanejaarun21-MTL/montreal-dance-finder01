// app/layout.tsx
import './globals.css';
import type { ReactNode } from 'react';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Montreal Dance Finder',
  description: 'Find salsa, bachata, kizomba and more in Montreal',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        {/* Use "anonymous" for crossOrigin to satisfy TypeScript */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white dark:bg-[#0b0b0f] text-slate-900 dark:text-slate-100 font-sans">
        <Navbar />
        <div className="min-h-screen">{children}</div>
        <footer className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Made with ❤️ for Montreal dancers
        </footer>
      </body>
    </html>
  );
}

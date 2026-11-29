import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'PARENTAL SCHOOL MONITOR | DOKTERJOHN MANTAPJIWA',
  description: 'Dashboard monitoring perkembangan siswa untuk sekolah dan orang tua.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>
        <header className="border-b border-pink-100 bg-white/90 px-4 py-3 shadow-sm">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-[0.2em] text-rose-600">YOUTUBE</span>
            <span className="text-sm font-black tracking-[0.18em] text-slate-900">DOKTERJOHN</span>
            <span className="text-xs font-bold tracking-[0.2em] text-purple-700">MANTAPJIWA</span>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}

import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Lumina Skincare | Redescubra sua Confiança',
  description: 'Cuidado inteligente para uma pele que transmite confiança e saúde.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body suppressHydrationWarning className="bg-[#fcfaf7] text-slate-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}

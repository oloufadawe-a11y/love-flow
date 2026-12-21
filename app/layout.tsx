import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LoveFlow — Cultivez une Complicité Éternelle',
  description: 'Site vitrine haut de gamme de LoveFlow. L’application relationnelle pour renforcer l’amour, planifier des moments magiques et grandir ensemble.',
  openGraph: {
    title: 'LoveFlow — Cultivez une Complicité Éternelle',
    description: 'L’application relationnelle pour renforcer l’amour, planifier des moments magiques et grandir ensemble.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LoveFlow — Cultivez une Complicité Éternelle',
    description: 'L’application relationnelle pour renforcer l’amour, planifier des moments magiques et grandir ensemble.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body suppressHydrationWarning className="bg-slate-950 text-slate-100 antialiased selection:bg-pink-500 selection:text-white font-sans">
        {children}
      </body>
    </html>
  );
}

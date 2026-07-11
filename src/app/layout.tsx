import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { CampaignNavbar } from '@/components/eres-unc/CampaignNavbar';
import { CampaignFooter } from '@/components/eres-unc/CampaignFooter';
import { SmoothScroll } from '@/components/animations';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Eres UNC 2026–2031',
    default: 'Eres UNC 2026–2031 | Liderando la Mejora Continua',
  },
  description:
    'Lista "Eres UNC" para las Elecciones de Rectorado 2026–2031. Conoce nuestro equipo, propuestas y trayectoria. Juntos construimos la universidad que merecemos.',
  keywords: ['Eres UNC', 'elecciones universitarias', 'rectorado UNC', '2026', 'candidatos'],
  metadataBase: new URL('https://campana.eresunc.edu.pe'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-unc-surface text-unc-navy transition-colors duration-200 eres-unc-scope">
        <SmoothScroll>
          <div className="flex-1 flex flex-col min-h-screen">
            <CampaignNavbar />
            <main className="flex-1">
              {children}
            </main>
            <CampaignFooter />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}

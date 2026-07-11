import type { Metadata } from 'next';
import { HeroSection } from '@/components/eres-unc/HeroSection';
import { TeamCarousel } from '@/components/eres-unc/TeamCarousel';
import { ProposalsSection } from '@/components/eres-unc/ProposalsSection';
import { TrackRecordSection } from '@/components/eres-unc/TrackRecordSection';

export const metadata: Metadata = {
  title: 'Eres UNC 2026–2031 | Inicio',
  description:
    'Lista "Eres UNC" para las Elecciones de Rectorado 2026–2031. Conoce nuestro equipo de candidatos, nuestras propuestas de gestión y trayectoria.',
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero — compacto (aprox. 60% del alto convencional) */}
      <HeroSection />

      {/* 2. Team Section — espaciado ajustado inmediatamente debajo del hero */}
      <section
        id="equipo"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white"
        aria-labelledby="team-heading"
      >
        <div className="mx-auto max-w-7xl">
          {/* Título de no más de 12 palabras */}
          <div className="text-center space-y-3 mb-10">
            <p className="text-unc-green font-bold text-sm tracking-widest uppercase">El Equipo</p>
            <h2
              id="team-heading"
              className="text-3xl sm:text-4xl font-black text-unc-navy tracking-tight max-w-2xl mx-auto leading-tight"
            >
              Conoce al equipo comprometido con el futuro de la UNC
            </h2>
          </div>

          {/* Carrusel interactivo */}
          <TeamCarousel />
        </div>
      </section>

      {/* 3. Propuestas por Ejes */}
      <ProposalsSection />

      {/* 4. Trayectoria y Resultados */}
      <TrackRecordSection />
    </>
  );
}

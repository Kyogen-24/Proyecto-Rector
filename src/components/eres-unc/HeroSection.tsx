import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { HummingbirdMascot } from '@/components/eres-unc/HummingbirdMascot';

export function HeroSection() {
  return (
    <section
      className="unc-hero-bg relative overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Decorative orbs */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-unc-green/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-unc-navy-light/30 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: Text content */}
          <div className="space-y-7 text-center lg:text-left">
            {/* Eyebrow pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white/90 text-xs font-semibold tracking-wider uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-unc-green-light" aria-hidden="true" />
              Elecciones Universitarias 2026
            </div>

            {/* H1 */}
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight"
            >
              Liderando la{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-unc-green-light to-emerald-300">
                Mejora Continua
              </span>{' '}
              en Tiempos de Cambio
            </h1>

            {/* Subheadline ≤ 20 words */}
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Únete al movimiento de renovación académica y descubre nuestras propuestas para 2026–2031.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
              {/* Primary CTA — dark navy, dominant */}
              <a
                href="#propuestas"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-unc-navy-dark text-white font-bold text-base hover:bg-unc-navy-dark/80 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-lg shadow-black/30 min-h-[44px]"
              >
                Conoce nuestra propuesta
              </a>
              {/* Secondary CTA — outlined */}
              <a
                href="#equipo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/50 text-white font-semibold text-base hover:bg-white/10 hover:border-white hover:scale-[1.03] active:scale-[0.97] transition-all min-h-[44px]"
              >
                Conoce al equipo
              </a>
            </div>
          </div>

          {/* Right: Mascot card */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="relative bg-white rounded-3xl shadow-2xl shadow-black/20 p-6 sm:p-8 max-w-[300px] sm:max-w-[340px] w-full"
              aria-label="Mascota colibrí de Eres UNC"
            >
              {/* Subtle gradient overlay inside the card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-50 to-emerald-50 opacity-60" aria-hidden="true" />

              <div className="relative z-10 flex flex-col items-center gap-3">
                <HummingbirdMascot className="w-full max-w-[240px]" pose="hero" />
                <div className="text-center">
                  <p className="font-black text-unc-navy text-xl tracking-tight">Eres UNC</p>
                  <p className="text-unc-text-muted text-sm font-medium">Lista 2026–2031</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

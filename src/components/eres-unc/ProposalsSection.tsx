import Link from 'next/link';
import {
  FlaskConical, Building2, Heart, Cpu, Award,
  ArrowRight
} from 'lucide-react';
import { eresUncPropuestas } from '@/data/eresUnc';

const ICONS: Record<string, React.ElementType> = {
  FlaskConical, Building2, Heart, Cpu, Award,
};

export function ProposalsSection() {
  return (
    <section
      id="propuestas"
      className="unc-section-alt py-20 px-4 sm:px-6 lg:px-8"
      aria-labelledby="proposals-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-3 mb-14">
          <p className="text-unc-green font-bold text-sm tracking-widest uppercase">Plan de Gobierno</p>
          <h2 id="proposals-heading" className="text-3xl sm:text-4xl font-black text-unc-navy tracking-tight">
            Nuestras Propuestas
          </h2>
          <p className="text-unc-text-muted max-w-xl mx-auto text-base leading-relaxed">
            Cinco ejes estratégicos que guiarán la transformación de la UNC durante el período 2026–2031.
          </p>
        </div>

        {/* Cards grid — 5 ejes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {eresUncPropuestas.map((prop) => {
            const Icon = ICONS[prop.icono] ?? Award;
            return (
              <article
                key={prop.id}
                className="unc-card p-6 flex flex-col gap-4 h-full"
              >
                {/* Icon */}
                <div className="h-12 w-12 rounded-2xl bg-unc-navy/8 flex items-center justify-center flex-shrink-0" aria-hidden="true"
                  style={{ backgroundColor: 'rgba(26,58,92,0.08)' }}
                >
                  <Icon className="h-6 w-6 text-unc-navy" strokeWidth={1.8} />
                </div>

                {/* Eje label */}
                <p className="text-xs font-bold text-unc-green tracking-widest uppercase">{prop.eje}</p>

                {/* Title */}
                <h3 className="text-lg font-black text-unc-navy leading-snug">{prop.titulo}</h3>

                {/* Summary — 1-2 lines max */}
                <p className="text-sm text-unc-text-muted leading-relaxed flex-1">{prop.resumen}</p>

                {/* Link */}
                <a
                  href={prop.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-unc-navy hover:text-unc-green transition-colors group mt-auto pt-2 border-t border-unc-navy/6"
                  style={{ borderColor: 'rgba(26,58,92,0.06)' }}
                >
                  Leer más
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

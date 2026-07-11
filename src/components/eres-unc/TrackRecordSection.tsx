import { Trophy, Globe, Shield, BookOpen, ExternalLink } from 'lucide-react';
import { eresUncTrayectoria } from '@/data/eresUnc';

const ICONS: Record<string, React.ElementType> = {
  Trophy, Globe, Shield, BookOpen,
};

export function TrackRecordSection() {
  return (
    <section
      id="trayectoria"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
      aria-labelledby="track-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-3 mb-14">
          <p className="text-unc-green font-bold text-sm tracking-widest uppercase">Resultados Probados</p>
          <h2 id="track-heading" className="text-3xl sm:text-4xl font-black text-unc-navy tracking-tight">
            Nuestra Trayectoria
          </h2>
          <p className="text-unc-text-muted max-w-xl mx-auto text-base leading-relaxed">
            Logros concretos y verificables que respaldan nuestra capacidad de gestión al más alto nivel.
          </p>
        </div>

        {/* Cards — same visual rhythm as proposals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {eresUncTrayectoria.map((item) => {
            const Icon = ICONS[item.icono] ?? Trophy;
            return (
              <article key={item.id} className="unc-card p-6 flex flex-col gap-4 h-full">
                {/* Icon + title row */}
                <div className="flex items-start gap-4">
                  <div
                    className="h-12 w-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'rgba(30,107,69,0.1)' }}
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6 text-unc-green" strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base font-black text-unc-navy leading-snug flex-1">{item.titulo}</h3>
                </div>

                {/* Impact description */}
                <p className="text-sm text-unc-text-muted leading-relaxed flex-1">{item.impacto}</p>

                {/* Evidence link */}
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-unc-navy hover:text-unc-green transition-colors group mt-auto pt-2 border-t"
                  style={{ borderColor: 'rgba(26,58,92,0.06)' }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.linkLabel} (abre en nueva pestaña)`}
                >
                  {item.linkLabel}
                  <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

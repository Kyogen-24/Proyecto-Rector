'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Eje, Lista, Propuesta } from '@/types';
import { useReducedMotionSafe } from '@/lib/utils';
import { ChevronRight, ArrowRightLeft, BookOpen, GraduationCap, Building2, FlaskConical, Landmark } from 'lucide-react';

type ComparadorInteractiveProps = {
  ejes: Eje[];
  listas: Lista[];
  propuestas: Propuesta[];
};

// Mapeador de iconos por ID de eje
const ejeIconMap: Record<string, any> = {
  'bienestar-estudiantil': GraduationCap,
  'calidad-academica': BookOpen,
  'infraestructura': Building2,
  'investigacion': FlaskConical,
  'gestion-transparente': Landmark,
};

export function ComparadorInteractive({ ejes, listas, propuestas }: ComparadorInteractiveProps) {
  const [activeEjeId, setActiveEjeId] = useState<string>(ejes[0]?.id || '');
  const isReducedMotion = useReducedMotionSafe();

  const activeEje = ejes.find((e) => e.id === activeEjeId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
      {/* Selector de Ejes (Columna Lateral) */}
      <div className="lg:col-span-1 space-y-2 bg-card border border-border p-4 rounded-3xl shadow-sm">
        <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-3 mb-4 flex items-center gap-1.5">
          <ArrowRightLeft className="h-3.5 w-3.5" /> Selecciona un Eje
        </h2>
        <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-2 lg:pb-0 scrollbar-none">
          {ejes.map((eje) => {
            const Icon = ejeIconMap[eje.id] || BookOpen;
            const isActive = activeEjeId === eje.id;

            return (
              <button
                key={eje.id}
                onClick={() => setActiveEjeId(eje.id)}
                className={`relative flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm font-semibold text-left transition-colors whitespace-nowrap lg:whitespace-normal w-full group ${
                  isActive
                    ? 'text-primary'
                    : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                }`}
              >
                {isActive && !isReducedMotion && (
                  <motion.span
                    layoutId="activeEjeTab"
                    className="absolute inset-0 bg-primary/10 rounded-2xl"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
                {isActive && isReducedMotion && (
                  <span className="absolute inset-0 bg-primary/10 rounded-2xl" />
                )}
                
                <span className="relative z-10 flex items-center gap-3">
                  <Icon className={`h-5 w-5 stroke-[1.8] flex-shrink-0 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="truncate lg:normal-case">{eje.nombre}</span>
                </span>
                
                <ChevronRight className={`hidden lg:block h-4 w-4 ml-auto stroke-[2.5] relative z-10 transition-transform ${
                  isActive ? 'text-primary translate-x-0.5' : 'text-muted-foreground/30 group-hover:translate-x-0.5'
                }`} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel de Comparación Cara a Cara */}
      <div className="lg:col-span-3 space-y-6">
        {/* Descripción del Eje Activo */}
        {activeEje && (
          <div className="p-6 rounded-3xl bg-card border border-border/80 shadow-sm space-y-2">
            <h3 className="text-xl font-bold text-foreground">{activeEje.nombre}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{activeEje.descripcion}</p>
          </div>
        )}

        {/* Grid de propuesta comparada (Symmetric) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listas.map((lista) => {
            // Filtrar las propuestas de esta lista para el eje activo
            const propuestasDeListaYEje = propuestas.filter(
              (p) => p.listaId === lista.slug && p.ejeId === activeEjeId
            );

            return (
              <div
                key={lista.slug}
                className="p-6 rounded-3xl bg-card border border-border hover:border-primary/30 transition-all duration-300 shadow-sm flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                <div className="space-y-4">
                  {/* Cabecera de la Lista */}
                  <div className="flex items-center space-x-3.5 pb-4 border-b border-border/60">
                    <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-muted border border-border flex-shrink-0">
                      <Image
                        src={lista.logoUrl}
                        alt={`Logo de ${lista.nombre}`}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground leading-tight">{lista.nombre}</h4>
                      <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mt-0.5">Propuesta Electoral</p>
                    </div>
                  </div>

                  {/* Detalle de las propuestas */}
                  <div className="space-y-4 min-h-[140px]">
                    {propuestasDeListaYEje.length > 0 ? (
                      propuestasDeListaYEje.map((propuesta) => (
                        <div key={propuesta.id} className="space-y-2">
                          <h5 className="text-sm font-bold text-foreground leading-snug">
                            {propuesta.titulo}
                          </h5>
                          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            {propuesta.descripcion}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground italic">Sin propuesta registrada en este eje.</p>
                    )}
                  </div>
                </div>

                {/* Enlace al plan completo */}
                <div className="pt-4 border-t border-border/40">
                  <a
                    href={`/listas/${lista.slug}`}
                    className="w-full inline-flex items-center justify-between text-xs font-semibold text-primary hover:underline group"
                  >
                    <span>Ver plan completo de {lista.nombre}</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

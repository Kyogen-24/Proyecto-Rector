'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useReducedMotionSafe } from '@/lib/utils';
import { eresUncEquipo } from '@/data/eresUnc';

const ROLE_CLASS: Record<string, string> = {
  navy:  'unc-role-navy',
  green: 'unc-role-green',
  teal:  'unc-role-teal',
  amber: 'unc-role-amber',
};

function getSlideDistance(index: number, selectedIndex: number, total: number): 'active' | 'adjacent' | 'far' {
  const diff = Math.abs(index - selectedIndex);
  const wrap = Math.min(diff, total - diff); // circular wrap
  if (wrap === 0) return 'active';
  if (wrap === 1) return 'adjacent';
  return 'far';
}

const scaleMap = { active: 1, adjacent: 0.91, far: 0.83 };
const shadowMap = {
  active:   '0 20px 60px rgba(26,58,92,0.22)',
  adjacent: '0 6px 20px rgba(26,58,92,0.10)',
  far:      '0 2px 8px rgba(26,58,92,0.05)',
};

export function TeamCarousel() {
  const isReduced = useReducedMotionSafe();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo   = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  const total = eresUncEquipo.length;

  return (
    <div className="w-full">
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef} aria-label="Carrusel del equipo Eres UNC" role="region">
        <div className="flex touch-pan-y select-none py-8">
          {eresUncEquipo.map((member, index) => {
            const distance = getSlideDistance(index, selectedIndex, total);
            const scale  = isReduced ? 1 : scaleMap[distance];
            const shadow = isReduced ? shadowMap.adjacent : shadowMap[distance];
            const isActive = distance === 'active';

            return (
              <div
                key={member.slug}
                className="flex-[0_0_85%] sm:flex-[0_0_60%] md:flex-[0_0_42%] lg:flex-[0_0_32%] min-w-0 px-3"
                aria-hidden={!isActive}
              >
                <motion.div
                  animate={{ scale, boxShadow: shadow }}
                  transition={isReduced ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 30 }}
                  className="unc-card overflow-hidden h-full flex flex-col"
                  style={{ transformOrigin: 'center bottom' }}
                >
                  {/* Photo — consistent 3:4 aspect ratio */}
                  <div className="relative w-full aspect-[3/4] bg-unc-surface overflow-hidden">
                    <Image
                      src={member.fotografia}
                      alt={`Fotografía de ${member.nombre}, ${member.rol}`}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 42vw, 32vw"
                      className="object-cover object-top"
                      draggable={false}
                    />
                    {/* Gradient overlay at bottom */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/90 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-5 gap-3">
                    {/* Role tag — color + text label (not color only) */}
                    <span
                      className={`inline-flex self-start items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${ROLE_CLASS[member.rolColor]}`}
                      aria-label={`Rol: ${member.rol}`}
                    >
                      {member.rol}
                    </span>

                    {/* Name */}
                    <h3 className="text-lg font-black text-unc-navy leading-tight">{member.nombre}</h3>

                    {/* Bio excerpt */}
                    <p className="text-sm text-unc-text-muted leading-relaxed line-clamp-3 flex-1">
                      {member.bio}
                    </p>

                    {/* Profile link */}
                    <Link
                      href={`/eres-unc/equipo/${member.slug}`}
                      tabIndex={isActive ? 0 : -1}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-unc-green hover:text-unc-navy transition-colors mt-1 group"
                      aria-label={`Ver perfil completo de ${member.nombre}`}
                    >
                      Ver perfil completo
                      <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: arrows + pill dots */}
      <div className="flex items-center justify-center gap-5 mt-6">
        {/* Left arrow */}
        <button
          onClick={scrollPrev}
          aria-label="Candidato anterior"
          className="flex items-center justify-center h-11 w-11 rounded-full bg-white border border-unc-navy/10 text-unc-navy shadow-sm hover:bg-unc-navy hover:text-white transition-all hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Pill dots */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Navegación del carrusel">
          {scrollSnaps.map((_, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={index}
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir a candidato ${index + 1} de ${scrollSnaps.length}`}
                onClick={() => scrollTo(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-6 bg-unc-navy'
                    : 'w-2.5 bg-unc-navy/25 hover:bg-unc-navy/50'
                }`}
              />
            );
          })}
        </div>

        {/* Right arrow */}
        <button
          onClick={scrollNext}
          aria-label="Candidato siguiente"
          className="flex items-center justify-center h-11 w-11 rounded-full bg-white border border-unc-navy/10 text-unc-navy shadow-sm hover:bg-unc-navy hover:text-white transition-all hover:scale-105 active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

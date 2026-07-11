'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HummingbirdMascot } from '@/components/eres-unc/HummingbirdMascot';

const navLinks = [
  { href: '#equipo', label: 'Equipo' },
  { href: '#propuestas', label: 'Propuestas' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#contacto', label: 'Contacto' },
];

export function CampaignNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-unc-navy/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/eres-unc" className="flex items-center gap-2.5 group" aria-label="Inicio — Eres UNC">
            <div className="h-9 w-9 flex-shrink-0">
              <HummingbirdMascot className="h-full w-full" />
            </div>
            <div className="leading-none">
              <p className="text-white font-black text-lg tracking-tight leading-none">Eres UNC</p>
              <p className="text-unc-green-light text-[10px] font-semibold tracking-widest uppercase leading-none mt-0.5">2026–2031</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Menú principal de campaña">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-unc-green focus-visible:ring-offset-2 focus-visible:ring-offset-unc-navy"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#propuestas"
              className="ml-2 px-5 py-2.5 rounded-full bg-unc-green text-white text-sm font-bold hover:bg-unc-green/90 transition-all hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-unc-navy"
            >
              Conoce nuestra propuesta
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-full text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-unc-green"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          id="mobile-menu"
          className="md:hidden bg-unc-navy border-t border-white/10 px-4 pb-4 pt-2 space-y-1"
          aria-label="Menú móvil"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center px-4 py-3 rounded-xl text-base font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all min-h-[44px]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#propuestas"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center mt-2 px-5 py-3 rounded-full bg-unc-green text-white text-base font-bold hover:bg-unc-green/90 transition-all min-h-[44px]"
          >
            Conoce nuestra propuesta
          </a>
        </nav>
      )}
    </header>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Vote, LayoutDashboard, GitCompare, Calendar, FileText, Users } from 'lucide-react';
import { useReducedMotionSafe } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Inicio', icon: LayoutDashboard },
  { href: '/listas', label: 'Listas', icon: Vote },
  { href: '/candidatos', label: 'Candidatos', icon: Users },
  { href: '/comparar', label: 'Comparador', icon: GitCompare },
  { href: '/cronograma', label: 'Cronograma', icon: Calendar },
  { href: '/normativa', label: 'Normativa', icon: FileText },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isReducedMotion = useReducedMotionSafe();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-opacity-20 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Branding */}
          <Link href="/" className="flex items-center space-x-2 text-primary font-bold text-lg sm:text-xl tracking-tight transition-transform hover:scale-[1.02] active:scale-95">
            <Vote className="h-6 w-6 stroke-[2.5]" />
            <span>Portal Electoral <span className="font-light text-foreground text-opacity-80">UNIV</span></span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-foreground/75 hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <span className="relative z-10 flex items-center space-x-1.5">
                    <item.icon className="h-4 w-4 stroke-[1.8]" />
                    <span>{item.label}</span>
                  </span>
                  {isActive && !isReducedMotion && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-primary/10 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {isActive && isReducedMotion && (
                    <span className="absolute inset-0 bg-primary/10 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label="Abrir menú"
            className="inline-flex md:hidden p-2 rounded-full hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
          >
            {isOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={isReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-opacity-10 bg-card border-border"
          >
            <div className="space-y-1 px-4 py-3">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-foreground/80 hover:bg-primary/5 hover:text-primary'
                    }`}
                  >
                    <item.icon className="h-5 w-5 stroke-[1.8]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import Link from 'next/link';
import { Vote, ShieldCheck, HelpCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-12 text-muted-foreground transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-foreground font-semibold">
              <Vote className="h-5 w-5 text-primary" />
              <span>Comité Electoral Universitario</span>
            </div>
            <p className="text-sm max-w-xs text-muted-foreground/80 leading-relaxed">
              Portal informativo transparente y neutral desarrollado para las elecciones de autoridades universitarias 2026.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground tracking-wider uppercase">Accesos Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/listas" className="hover:text-primary transition-colors">Listas Electorales</Link>
              </li>
              <li>
                <Link href="/candidatos" className="hover:text-primary transition-colors">Candidatos Registrados</Link>
              </li>
              <li>
                <Link href="/comparar" className="hover:text-primary transition-colors">Comparador de Propuestas</Link>
              </li>
              <li>
                <Link href="/normativa" className="hover:text-primary transition-colors">Reglamento Electoral</Link>
              </li>
            </ul>
          </div>

          {/* Neutrality and Compliance Statement */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground tracking-wider uppercase flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-primary" /> Compromiso de Neutralidad
            </h4>
            <p className="text-sm text-muted-foreground/80 leading-relaxed">
              Este portal presenta la información de manera simétrica y equitativa para todas las agrupaciones políticas inscritas. Todos los datos han sido validados por el Comité Electoral.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 border-t border-border/60 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Universidad Nacional. Todos los derechos reservados.</p>
          <div className="mt-4 sm:mt-0 flex space-x-4">
            <Link href="/normativa" className="hover:text-primary transition-colors flex items-center gap-1">
              <HelpCircle className="h-3 w-3" /> Soporte e Incidencias
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

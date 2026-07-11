'use client';

import { useState } from 'react';
import { NormativaArticulo } from '@/types';
import { Search, Filter, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionSafe } from '@/lib/utils';

type NormativaListProps = {
  articulos: NormativaArticulo[];
};

export function NormativaList({ articulos }: NormativaListProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const isReducedMotion = useReducedMotionSafe();

  // Obtener categorías únicas
  const categories = ['todos', ...Array.from(new Set(articulos.map((a) => a.categoria)))];

  // Filtrar
  const filtered = articulos.filter((a) => {
    const matchesSearch =
      a.titulo.toLowerCase().includes(search.toLowerCase()) ||
      a.contenido.toLowerCase().includes(search.toLowerCase()) ||
      a.numero.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'todos' || a.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Controles de Búsqueda y Filtro */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-card border border-border rounded-2xl shadow-sm">
        {/* Búsqueda */}
        <div className="relative sm:col-span-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar por artículo, título o palabras clave..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-muted/50 focus:bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 transition-all text-foreground"
          />
        </div>

        {/* Categoría */}
        <div className="relative sm:col-span-1">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 py-2.5 bg-muted/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all text-foreground appearance-none cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'todos' ? 'Todas las Categorías' : cat}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
            <Filter className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            filtered.map((art, idx) => (
              <motion.div
                key={art.id}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={isReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/20 transition-colors shadow-sm space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-4.5 w-4.5 text-primary stroke-[2]" />
                    <span className="text-sm font-extrabold text-primary uppercase tracking-wider">{art.numero}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-secondary/10 text-secondary capitalize">
                    {art.categoria}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground">{art.titulo}</h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{art.contenido}</p>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12 bg-card border border-border border-dashed rounded-2xl">
              <p className="text-muted-foreground text-sm font-medium">No se encontraron artículos con los criterios especificados.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

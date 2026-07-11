export const EJES = [
  {
    id: 'bienestar-estudiantil',
    nombre: 'Bienestar Estudiantil',
    descripcion: 'Políticas de becas, salud mental, comedores, deportes, transporte y apoyo integral al estudiante.',
  },
  {
    id: 'calidad-academica',
    nombre: 'Calidad e Innovación Académica',
    descripcion: 'Actualización curricular, acreditaciones, formación docente y herramientas tecnológicas para el aprendizaje.',
  },
  {
    id: 'infraestructura',
    nombre: 'Infraestructura y Campus Sostenible',
    descripcion: 'Mantenimiento de aulas, laboratorios, conectividad, áreas comunes y sustentabilidad ambiental.',
  },
  {
    id: 'investigacion',
    nombre: 'Investigación y Posgrado',
    descripcion: 'Financiamiento de proyectos, semilleros de investigación, publicaciones y becas de posgrado.',
  },
  {
    id: 'gestion-transparente',
    nombre: 'Gestión y Transparencia',
    descripcion: 'Rendición de cuentas, digitalización de trámites, simplificación administrativa y democracia interna.',
  },
] as const;

export type EjeId = typeof EJES[number]['id'];

export function getEjeById(id: string) {
  return EJES.find((eje) => eje.id === id);
}

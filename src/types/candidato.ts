export type Candidato = {
  slug: string;
  nombre: string;
  cargo: 'Rector' | 'Vicerrector Académico' | 'Vicerrector de Investigación' | string;
  listaSlug: string;
  fotoUrl: string;
};

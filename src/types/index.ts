export * from './lista';
export * from './candidato';
export * from './comparador';

export type CronogramaHito = {
  id: string;
  fecha: string; // Formato YYYY-MM-DD
  titulo: string;
  descripcion: string;
  completado: boolean;
};

export type NormativaArticulo = {
  id: string;
  numero: string;
  titulo: string;
  contenido: string;
  categoria: string;
};

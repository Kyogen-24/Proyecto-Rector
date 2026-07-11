import { z } from 'zod';

export const EjeSchema = z.object({
  id: z.string().min(3).regex(/^[a-z0-9-]+$/),
  nombre: z.string().min(3),
  descripcion: z.string().min(10),
});

export const PropuestaSchema = z.object({
  id: z.string().min(3),
  ejeId: z.string().min(3).regex(/^[a-z0-9-]+$/),
  listaId: z.string().min(3).regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  descripcion: z.string().min(10),
});

export type RawEje = z.infer<typeof EjeSchema>;
export type RawPropuesta = z.infer<typeof PropuestaSchema>;

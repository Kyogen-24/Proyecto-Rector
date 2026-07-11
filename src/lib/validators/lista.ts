import { z } from 'zod';

export const ListaSchema = z.object({
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  nombre: z.string().min(3),
  logoUrl: z.string().startsWith('/'),
  candidatosSlugs: z.array(z.string()),
  propuestasIds: z.array(z.string()),
});

export type RawLista = z.infer<typeof ListaSchema>;

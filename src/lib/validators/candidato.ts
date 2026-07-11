import { z } from 'zod';

export const CandidatoSchema = z.object({
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  nombre: z.string().min(3),
  cargo: z.string().min(3),
  listaSlug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  fotoUrl: z.string().startsWith('/'),
});

export type RawCandidato = z.infer<typeof CandidatoSchema>;

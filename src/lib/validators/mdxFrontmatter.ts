import { z } from 'zod';
import { EJES } from '@/config/ejes';

const validEjeIds = EJES.map((eje) => eje.id) as [string, ...string[]];

export const MdxFrontmatterSchema = z.object({
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/),
  titulo: z.string().min(3),
  resumen: z.string().min(10).max(160, 'El resumen debe tener un máximo de 160 caracteres'),
  fechaPublicacion: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Debe tener formato YYYY-MM-DD'),
  ejePrincipal: z.string().refine(
    (val) => (EJES.map((eje) => eje.id) as readonly string[]).includes(val),
    {
      message: 'El ejePrincipal debe ser uno de los ejes definidos en config/ejes.ts',
    }
  ),
  imagenPortada: z.string().startsWith('/'),
});

export type MdxFrontmatter = z.infer<typeof MdxFrontmatterSchema>;

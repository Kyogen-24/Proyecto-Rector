import { RawLista, RawCandidato, RawPropuesta, RawEje } from '@/lib/validators';
import { Lista, Candidato, Propuesta, Eje } from '@/types';

export function mapRawListaToDomain(raw: RawLista): Lista {
  return {
    slug: raw.slug,
    nombre: raw.nombre,
    logoUrl: raw.logoUrl,
    candidatosSlugs: [...raw.candidatosSlugs],
    propuestasIds: [...raw.propuestasIds],
  };
}

export function mapRawCandidatoToDomain(raw: RawCandidato): Candidato {
  return {
    slug: raw.slug,
    nombre: raw.nombre,
    cargo: raw.cargo,
    listaSlug: raw.listaSlug,
    fotoUrl: raw.fotoUrl,
  };
}

export function mapRawPropuestaToDomain(raw: RawPropuesta): Propuesta {
  return {
    id: raw.id,
    ejeId: raw.ejeId,
    listaId: raw.listaId,
    titulo: raw.titulo,
    descripcion: raw.descripcion,
  };
}

export function mapRawEjeToDomain(raw: RawEje): Eje {
  return {
    id: raw.id,
    nombre: raw.nombre,
    descripcion: raw.descripcion,
  };
}

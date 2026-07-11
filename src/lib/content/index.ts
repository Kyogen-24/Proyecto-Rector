import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { rawListas } from '@/data/listas';
import { rawCandidatos } from '@/data/candidatos';
import { rawPropuestas } from '@/data/propuestas';
import { rawCronograma } from '@/data/cronograma';
import { rawNormativa } from '@/data/normativa';
import { EJES } from '@/config/ejes';
import {
  ListaSchema,
  CandidatoSchema,
  PropuestaSchema,
  EjeSchema,
  MdxFrontmatterSchema,
  MdxFrontmatter,
} from '@/lib/validators';
import {
  mapRawListaToDomain,
  mapRawCandidatoToDomain,
  mapRawPropuestaToDomain,
  mapRawEjeToDomain,
} from '@/lib/mappers';
import { Lista, Candidato, Propuesta, Eje, CronogramaHito, NormativaArticulo } from '@/types';

// Directorio base para contenidos MDX
const CONTENT_DIR = path.join(process.cwd(), 'src/content');

// --- LISTAS ---

export async function getAllListas(): Promise<Lista[]> {
  return rawListas.map((raw) => {
    const validated = ListaSchema.parse(raw);
    return mapRawListaToDomain(validated);
  });
}

export async function getListaBySlug(slug: string): Promise<Lista | null> {
  const listas = await getAllListas();
  return listas.find((l) => l.slug === slug) || null;
}

export async function getListaMdxContent(slug: string): Promise<{ frontmatter: MdxFrontmatter; content: string } | null> {
  try {
    const filePath = path.join(CONTENT_DIR, 'listas', `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    const validatedFrontmatter = MdxFrontmatterSchema.parse(data);
    return {
      frontmatter: validatedFrontmatter,
      content,
    };
  } catch (error) {
    console.error(`Error al leer MDX de la lista ${slug}:`, error);
    throw error;
  }
}

// --- CANDIDATOS ---

export async function getAllCandidatos(): Promise<Candidato[]> {
  return rawCandidatos.map((raw) => {
    const validated = CandidatoSchema.parse(raw);
    return mapRawCandidatoToDomain(validated);
  });
}

export async function getCandidatoBySlug(slug: string): Promise<Candidato | null> {
  const candidatos = await getAllCandidatos();
  return candidatos.find((c) => c.slug === slug) || null;
}

export async function getCandidatoMdxContent(slug: string): Promise<{ frontmatter: MdxFrontmatter; content: string } | null> {
  try {
    const filePath = path.join(CONTENT_DIR, 'candidatos', `${slug}.mdx`);
    if (!fs.existsSync(filePath)) return null;

    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    const validatedFrontmatter = MdxFrontmatterSchema.parse(data);
    return {
      frontmatter: validatedFrontmatter,
      content,
    };
  } catch (error) {
    console.error(`Error al leer MDX del candidato ${slug}:`, error);
    throw error;
  }
}

// --- PROPUESTAS Y EJES ---

export async function getAllEjes(): Promise<Eje[]> {
  return EJES.map((raw) => {
    const validated = EjeSchema.parse(raw);
    return mapRawEjeToDomain(validated);
  });
}

export async function getAllPropuestas(): Promise<Propuesta[]> {
  return rawPropuestas.map((raw) => {
    const validated = PropuestaSchema.parse(raw);
    return mapRawPropuestaToDomain(validated);
  });
}

export async function getPropuestasByLista(listaSlug: string): Promise<Propuesta[]> {
  const propuestas = await getAllPropuestas();
  return propuestas.filter((p) => p.listaId === listaSlug);
}

// --- CRONOGRAMA ---

export async function getCronograma(): Promise<CronogramaHito[]> {
  return rawCronograma.map((hito) => {
    return {
      id: hito.id,
      fecha: hito.fecha,
      titulo: hito.titulo,
      descripcion: hito.descripcion,
      completado: hito.completado,
    };
  });
}

// --- NORMATIVA ---

export async function getNormativa(): Promise<NormativaArticulo[]> {
  return rawNormativa.map((norma) => {
    return {
      id: norma.id,
      numero: norma.numero,
      titulo: norma.titulo,
      contenido: norma.contenido,
      categoria: norma.categoria,
    };
  });
}

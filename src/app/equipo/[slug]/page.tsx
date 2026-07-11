import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ArrowLeft, ExternalLink, GraduationCap, Briefcase,
  FlaskConical, BookOpen, FolderOpen, Lightbulb, FileText, Award
} from 'lucide-react';
import { eresUncEquipo } from '@/data/eresUnc';

const ROLE_CLASS: Record<string, string> = {
  navy:  'unc-role-navy',
  green: 'unc-role-green',
  teal:  'unc-role-teal',
  amber: 'unc-role-amber',
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return eresUncEquipo.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = eresUncEquipo.find((m) => m.slug === slug);
  if (!member) return { title: 'Perfil no encontrado' };
  return {
    title: `${member.nombre} — ${member.rol}`,
    description: member.bio,
  };
}

function SectionBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5 pb-3 border-b border-unc-navy/8" style={{ borderColor: 'rgba(26,58,92,0.08)' }}>
        <div className="h-8 w-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'rgba(26,58,92,0.08)' }}>
          <Icon className="h-4 w-4 text-unc-navy" strokeWidth={1.8} aria-hidden="true" />
        </div>
        <h2 className="text-lg font-black text-unc-navy tracking-tight">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default async function CandidateProfilePage({ params }: Props) {
  const { slug } = await params;
  const member = eresUncEquipo.find((m) => m.slug === slug);
  if (!member) notFound();

  return (
    <div className="unc-section-alt min-h-screen">
      {/* Botón Volver */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8">
        <Link
          href="/#equipo"
          className="inline-flex items-center gap-2 text-sm font-semibold text-unc-navy hover:text-unc-green transition-colors group min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          Volver al equipo
        </Link>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* === COLUMNA IZQUIERDA: Foto + Datos rápidos === */}
          <aside className="lg:col-span-1 space-y-5">
            <div className="unc-card overflow-hidden">
              <div className="relative w-full aspect-[3/4] bg-unc-surface overflow-hidden">
                <Image
                  src={member.fotografia}
                  alt={`Fotografía de ${member.nombre}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="p-6 space-y-3">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${ROLE_CLASS[member.rolColor]}`}
                >
                  {member.rol}
                </span>
                <h1 className="text-2xl font-black text-unc-navy leading-tight">{member.nombre}</h1>
                <p className="text-sm text-unc-text-muted leading-relaxed">{member.bio}</p>
              </div>
            </div>

            {/* Evidencias */}
            <div className="unc-card p-5 space-y-3">
              <h2 className="text-sm font-black text-unc-navy tracking-wider uppercase flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-unc-green" aria-hidden="true" /> Documentos y Evidencias
              </h2>
              <ul className="space-y-2">
                {member.evidencias.map((ev) => (
                  <li key={ev.url}>
                    <a
                      href={ev.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-unc-navy hover:text-unc-green transition-colors min-h-[44px]"
                      aria-label={`${ev.label} (abre en nueva pestaña)`}
                    >
                      <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" aria-hidden="true" />
                      {ev.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* === COLUMNA DERECHA: Contenido detallado === */}
          <main className="lg:col-span-2 space-y-8">

            {/* Formación Académica */}
            <div className="unc-card p-6 sm:p-8">
              <SectionBlock icon={GraduationCap} title="Formación Académica">
                <ul className="space-y-2">
                  {member.formacion.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-unc-text-muted leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-unc-green flex-shrink-0" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

            {/* Docencia y Gestión */}
            <div className="unc-card p-6 sm:p-8">
              <SectionBlock icon={Briefcase} title="Docencia y Experiencia de Gestión">
                <ul className="space-y-2">
                  {member.docencia.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-unc-text-muted leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-unc-navy/60 flex-shrink-0" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

            {/* Líneas de Investigación */}
            <div className="unc-card p-6 sm:p-8">
              <SectionBlock icon={FlaskConical} title="Líneas de Investigación">
                <ul className="flex flex-wrap gap-2">
                  {member.investigacion.map((line, i) => (
                    <li
                      key={i}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: 'rgba(30,107,69,0.1)', color: '#14532d' }}
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

            {/* Publicaciones */}
            <div className="unc-card p-6 sm:p-8">
              <SectionBlock icon={BookOpen} title="Publicaciones Destacadas">
                <ul className="space-y-3">
                  {member.publicaciones.map((pub, i) => (
                    <li key={i} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-unc-navy leading-snug">{pub.titulo}</p>
                        <p className="text-xs text-unc-text-muted mt-0.5">{pub.anio}</p>
                      </div>
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 text-unc-green hover:text-unc-navy transition-colors min-h-[44px] flex items-start pt-0.5"
                        aria-label={`Ver publicación: ${pub.titulo} (abre en nueva pestaña)`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

            {/* Proyectos */}
            <div className="unc-card p-6 sm:p-8">
              <SectionBlock icon={FolderOpen} title="Proyectos Ejecutados">
                <ul className="space-y-2">
                  {member.proyectos.map((proy, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-unc-text-muted leading-relaxed">
                      <Award className="h-4 w-4 text-unc-green mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {proy}
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

            {/* Propuestas */}
            <div className="unc-card p-6 sm:p-8" style={{ borderColor: 'rgba(30,107,69,0.2)', borderWidth: '2px' }}>
              <SectionBlock icon={Lightbulb} title="Mis Compromisos Personales">
                <ul className="space-y-3">
                  {member.propuestasPersonales.map((prop, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 rounded-xl"
                      style={{ backgroundColor: 'rgba(30,107,69,0.05)' }}>
                      <span className="flex-shrink-0 h-5 w-5 rounded-full bg-unc-green text-white text-[10px] font-black flex items-center justify-center mt-0.5" aria-hidden="true">
                        {i + 1}
                      </span>
                      <p className="text-sm text-unc-text-muted leading-relaxed">{prop}</p>
                    </li>
                  ))}
                </ul>
              </SectionBlock>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}

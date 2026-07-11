import { describe, test, expect } from 'vitest';
import { eresUncEquipo, eresUncPropuestas, eresUncTrayectoria, eresUncCronograma } from '../src/data/eresUnc';
import fs from 'fs';
import path from 'path';

describe('Pruebas de Integridad de la Campaña Eres UNC', () => {

  test('Todos los miembros del equipo deben tener sus datos completos y fotos válidas', () => {
    expect(eresUncEquipo.length).toBeGreaterThan(0);

    eresUncEquipo.forEach((member) => {
      // 1. Datos principales no vacíos
      expect(member.nombre.length).toBeGreaterThan(3);
      expect(member.rol.length).toBeGreaterThan(3);
      expect(member.bio.length).toBeGreaterThan(10);

      // 2. Comprobar que la foto de perfil existe físicamente
      expect(member.fotografia).toBeDefined();
      const fotoPath = path.join(process.cwd(), 'public', member.fotografia);
      expect(fs.existsSync(fotoPath)).toBe(true);

      // 3. Bloques obligatorios de trayectoria académica y profesional
      expect(member.formacion.length).toBeGreaterThan(0);
      expect(member.docencia.length).toBeGreaterThan(0);
      expect(member.investigacion.length).toBeGreaterThan(0);
      expect(member.publicaciones.length).toBeGreaterThan(0);
      expect(member.proyectos.length).toBeGreaterThan(0);
      expect(member.propuestasPersonales.length).toBeGreaterThan(0);
      expect(member.evidencias.length).toBeGreaterThan(0);
    });
  });

  test('Las propuestas de la campaña deben tener iconos e información válidos', () => {
    expect(eresUncPropuestas.length).toBe(5); // 5 ejes principales solicitados

    eresUncPropuestas.forEach((prop) => {
      expect(prop.titulo.length).toBeGreaterThan(3);
      expect(prop.resumen.length).toBeGreaterThan(10);
      expect(prop.eje.length).toBeGreaterThan(3);
      expect(prop.icono.length).toBeGreaterThanOrEqual(3);
    });
  });

  test('Los hitos de trayectoria de la campaña deben ser coherentes', () => {
    expect(eresUncTrayectoria.length).toBeGreaterThan(2);

    eresUncTrayectoria.forEach((item) => {
      expect(item.titulo.length).toBeGreaterThan(5);
      expect(item.impacto.length).toBeGreaterThan(10);
      expect(item.linkLabel.length).toBeGreaterThan(3);
      expect(item.icono.length).toBeGreaterThan(3);
    });
  });

  test('El cronograma electoral de la campaña debe contar con hitos estructurados', () => {
    expect(eresUncCronograma.length).toBeGreaterThan(2);

    eresUncCronograma.forEach((item) => {
      expect(item.fecha.length).toBeGreaterThan(5);
      expect(item.hito.length).toBeGreaterThan(5);
    });
  });
});

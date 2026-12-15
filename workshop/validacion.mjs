import { spawnSync } from 'node:child_process';

import { template } from './plantilla-conexion.mjs';
export const maxBytes = 12_000;
const safeNumber = '(?:0|[1-9][0-9]{0,2})';
const segment = new RegExp(`^M (${safeNumber}) (${safeNumber}) L (${safeNumber}) (${safeNumber})$`);
function text(value, limit) {
  if (typeof value !== 'string' || !value.trim() || value.length > limit) {
    throw new Error('Se requiere texto no vacío dentro del límite de longitud.');
  }
  return value.trim();
}

function fields(data, names) {
  if (!data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).length !== names.length || names.some((name) => !Object.hasOwn(data, name))) {
    throw new Error('Conservá exactamente los campos del archivo inicial.');
  }
}

function officialLink(value) {
  const url = new URL(text(value, 500));
  const stellarDocs = ['developers.stellar.org', 'stellar.org', 'communityfund.stellar.org'];
  const stellarGithub = url.hostname === 'github.com' && /^\/stellar(?:\/|$)/.test(url.pathname);
  if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !(stellarDocs.includes(url.hostname) || stellarGithub)) {
    throw new Error('Usá un enlace HTTPS directo de Stellar o de su organización oficial en GitHub.');
  }
  return url.href;
}

export function normalize(entry, input) {
  if (typeof input !== 'string' || Buffer.byteLength(input) > maxBytes || input.includes('\0')) {
    throw new Error('El archivo excede el límite de tamaño o no es texto.');
  }
  const content = text(input, maxBytes);
  switch (entry.format) {
    case 'texto':
      if (content === 'Escribí tu aporte en lugar de esta línea.') throw new Error('Falta el aporte.');
      return content;
    case 'codigo':
    case 'prueba': {
      if (/^\s*(?:\/\/ TODO:|test\.todo\()/m.test(content)) throw new Error('Todavía hay una sección pendiente.');
      const result = spawnSync(process.execPath, ['--check', '--input-type=module'], {
        input: content, encoding: 'utf8', timeout: 5000, env: {},
      });
      if (result.status !== 0) throw new Error('El archivo debe tener sintaxis JavaScript válida.');
      return content;
    }
    case 'svg': {
      const match = content.match(/<path id="conexion" d="([^"]+)"/);
      const coordinates = match && segment.exec(match[1]);
      if (!coordinates || content.replace(match[0], '<path id="conexion" d=""') !== template ||
          !coordinates.slice(1).map(Number).every((coordinate, i) => coordinate === [24, 24, 96, 24][i])) {
        throw new Error('Solo se admite un segmento entre los centros de los nodos del SVG inicial.');
      }
      return match[1];
    }
    default: {
      let json = content;
      if (entry.format === 'quiz-code') {
        const match = /^export function preguntaInteractiva\(\) \{\s+return (\{[\s\S]+\});\s+\}$/.exec(content);
        if (!match) throw new Error('Conservá la función inicial y devolvé solo el objeto de la pregunta.');
        json = match[1];
      }
      const data = JSON.parse(json);
      if (entry.format === 'quiz' || entry.format === 'quiz-code') {
        fields(data, ['pregunta', 'opciones', 'correcta', 'feedback']);
        if (!Array.isArray(data.opciones) || data.opciones.length !== 3 ||
            !Number.isInteger(data.correcta) || data.correcta < 0 || data.correcta >= 3) {
          throw new Error('La pregunta requiere tres opciones y un índice correcto entre 0 y 2.');
        }
        const opciones = data.opciones.map((option) => text(option, 160));
        if (new Set(opciones.map((option) => option.toLocaleLowerCase('es'))).size !== 3) throw new Error('Las opciones deben ser diferentes.');
        return { pregunta: text(data.pregunta, 240), opciones, correcta: data.correcta, feedback: text(data.feedback, 450) };
      }
      if (entry.format === 'feedback') {
        fields(data, ['incorrecto']);
        return { incorrecto: text(data.incorrecto, 450) };
      }
      if (entry.format !== 'recurso') throw new Error('Formato de desafío desconocido.');
      fields(data, ['titulo', 'descripcion', 'accion', 'url']);
      return {
        titulo: text(data.titulo, 120),
        descripcion: text(data.descripcion, 500),
        accion: text(data.accion, 500),
        url: officialLink(data.url),
      };
    }
  }
}

export function snapshotContent(entry, value) {
  if (entry.format === 'svg') return template.replace('id="conexion" d=""', () => `id="conexion" d="${value}"`);
  if (entry.format === 'quiz-code') return `export function preguntaInteractiva() {
  return ${JSON.stringify(value)};
}`;
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}

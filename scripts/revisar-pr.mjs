import { execFileSync } from 'node:child_process';
import { catalog } from '../workshop/catalogo.mjs';
import { maxBytes, normalize } from '../workshop/validacion.mjs';

const revision = /^[0-9a-f]{40}$/;
export function git(directory, ...args) {
  return execFileSync('git', ['-C', directory, ...args], { encoding: 'utf8', maxBuffer: 256_000 });
}
export function readSubmission(directory, sha, entry) {
  if (!revision.test(sha)) throw new Error('Se requiere un SHA completo.');
  const tree = git(directory, 'ls-tree', sha, '--', entry.file);
  if (!/^100644 blob [0-9a-f]+\t/.test(tree)) throw new Error('El aporte debe ser un archivo común sin permisos de ejecución.');
  const object = `${sha}:${entry.file}`;
  if (Number(git(directory, 'cat-file', '-s', object)) > maxBytes) throw new Error('El aporte supera el tamaño permitido.');
  return git(directory, 'cat-file', 'blob', object);
}

export function review(directory, base, tip) {
  if (![base, tip].every((sha) => revision.test(sha))) throw new Error('Los SHAs deben ser completos.');
  const changes = git(directory, 'diff', '--no-ext-diff', '--no-renames', '--name-status', '-z', base, tip, '--').split('\0');
  const [status, path, end] = changes;
  const entry = catalog.find((item) => item.file === path);
  if (status !== 'M' || !entry || end !== '' || changes.length !== 3) {
    throw new Error('El PR debe modificar exactamente un archivo existente del catálogo, sin agregar otros cambios.');
  }
  normalize(entry, readSubmission(directory, tip, entry));
  return entry.id;
}

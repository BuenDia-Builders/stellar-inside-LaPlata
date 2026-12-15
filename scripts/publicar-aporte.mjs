import { writeFile } from 'node:fs/promises';
import { catalog } from '../workshop/catalogo.mjs';
import { normalize } from '../workshop/validacion.mjs';
import { readSubmission, git } from './revisar-pr.mjs';

const [id, sha, reviewed, ...unexpected] = process.argv.slice(2);
const entry = catalog.find((item) => item.id === id);
try {
  if (!entry || !/^[0-9a-f]{40}$/.test(sha || '') || reviewed !== '--revisado' || unexpected.length) {
    throw new Error('Uso para mantenedoras: node scripts/publicar-aporte.mjs ID SHA --revisado');
  }
  git('.', 'merge-base', '--is-ancestor', sha, 'HEAD');
  const value = normalize(entry, readSubmission('.', sha, entry));
  const path = new URL(`../src/content/aportes-revisados/${id}.json`, import.meta.url);
  await writeFile(path, JSON.stringify({ id, sha, value }, null, 2) + '\n');
  console.log(`Ficha ${id} lista para incorporar al próximo build local.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

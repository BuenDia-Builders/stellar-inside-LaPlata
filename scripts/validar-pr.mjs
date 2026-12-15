import { git, review } from './revisar-pr.mjs';

const [directory = '.'] = process.argv.slice(2);
try {
  const tip = git(directory, 'rev-parse', 'HEAD').trim();
  const base = git(directory, 'rev-parse', 'HEAD^1').trim();
  const id = review(directory, base, tip);
  console.log(`Ficha ${id}: archivo y formato válidos. Falta revisión de contenido.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}

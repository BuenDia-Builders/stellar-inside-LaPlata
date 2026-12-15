import { cp, glob, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';
import { resolveHosting } from '../config/publication.mjs';

const output = 'preview-local';
const { base } = resolveHosting();
// This directory is a disposable copy of the current static build.
await rm(output, { recursive: true, force: true });
await cp('dist', output, { recursive: true });

for await (const page of glob('**/*.html', { cwd: output })) {
  const file = join(output, page);
  const html = await readFile(file, 'utf8');
  const local = html.replace(/\b(href|src|data-read-path)="\/(?!\/)([^"#?]*)([?#][^"]*)?"/g, (_match, attr, path, suffix = '') => {
    const absolute = `/${path}`;
    if (!absolute.startsWith(base)) throw new Error(`Ruta fuera del prefijo ${base}: ${absolute}`);
    const localPath = absolute.slice(base.length);
    const target = extname(localPath) ? localPath : join(localPath, 'index.html');
    const address = relative(dirname(file), join(output, target));
    return `${attr}="${address || 'index.html'}${suffix}"`;
  });
  await writeFile(file, local);
}

console.log('Abrí preview-local/index.html en tu navegador.');

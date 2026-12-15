import { cp, glob, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join, relative } from 'node:path';

const output = 'preview-local';
await cp('dist', output, { recursive: true });

for await (const page of glob('**/*.html', { cwd: output })) {
  const file = join(output, page);
  const html = await readFile(file, 'utf8');
  const local = html.replace(/\b(href|src|data-read-path)="\/(?!\/)([^"#?]*)([?#][^"]*)?"/g, (_match, attr, path, suffix = '') => {
    const target = extname(path) ? path : join(path, 'index.html');
    const address = relative(dirname(file), join(output, target));
    return `${attr}="${address || 'index.html'}${suffix}"`;
  });
  await writeFile(file, local);
}

console.log('Abrí preview-local/index.html en tu navegador.');

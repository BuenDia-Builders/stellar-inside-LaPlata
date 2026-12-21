import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { publication, resolveHosting } from '../config/publication.mjs';
import { linksFor } from '../workshop/github.mjs';
import { catalog } from '../workshop/catalogo.mjs';
import { normalize } from '../workshop/validacion.mjs';
import { payment, simulatePayment } from '../src/lib/payment.js';
import { routes, verifiedOn } from '../src/lib/opportunities.js';

const source = fileURLToPath(new URL('../', import.meta.url));
const dist = join(source, 'dist');
const offline = join(source, 'preview-local');
const read = (filename) => readFileSync(filename, 'utf8');

test('25 desafíos independientes con plantilla inicial', () => {
  assert.equal(catalog.length, 25);
  assert.equal(new Set(catalog.map(({ id }) => id)).size, 25);
  assert.equal(new Set(catalog.map(({ file }) => file)).size, 25);
  const starters = JSON.parse(read(join(source, 'workshop/plantillas.json')));
  const expected = [...Array.from({ length: 20 }, (_, index) => String(index + 1).padStart(2, '0')), 'R01', 'R02', 'R03', 'R04', 'R05'];
  assert.deepEqual(catalog.map(({ id }) => id), expected);
  const githubFixture = { repository: 'fixture/stellar-draft', branch: 'main' };
  for (const entry of catalog) {
    assert(entry.minutes >= 5 && entry.minutes <= 10 && entry.difficulty && entry.objective);
    assert(typeof entry.task === 'string' && entry.task.length > 40 && entry.example && entry.acceptance && entry.commit);
    assert(existsSync(join(source, entry.file)));
    assert.equal(linksFor(entry.file, githubFixture).edit, `https://github.com/fixture/stellar-draft/edit/main/${entry.file}`);
    assert.equal(linksFor(entry.file, githubFixture).browse, `https://github.com/fixture/stellar-draft/blob/main/${entry.file}`);
    if (publication.repository) {
      const actual = linksFor(entry.file);
      const branch = encodeURIComponent(publication.branch);
      assert.equal(actual.edit, `https://github.com/${publication.repository}/edit/${branch}/${entry.file}`);
      assert.equal(actual.browse, `https://github.com/${publication.repository}/blob/${branch}/${entry.file}`);
      assert(read(join(dist, 'contribuir', entry.id, 'index.html')).includes(`href="${actual.edit}"`));
    }
    assert.throws(() => normalize(entry, starters[entry.id]));
  }
});

test('las simulaciones de pago preservan o transfieren los balances ficticios', () => {
  assert.deepEqual(simulatePayment(false), {
    balanceA: payment.initialA, balanceB: payment.initialB, status: 'rejected',
  });
  assert.deepEqual(simulatePayment(true), {
    balanceA: payment.initialA - payment.amount, balanceB: payment.initialB + payment.amount, status: 'accepted',
  });
});

test('cinco recorridos con acciones y fuentes oficiales', () => {
  assert.deepEqual(routes.map(({ id }) => id), ['aprender', 'construir', 'competir', 'financiamiento', 'conectar']);
  assert.match(verifiedOn, /^\d{4}-\d\d-\d\d$/);
  for (const route of routes) {
    assert(route.start && route.question && route.resources.length >= 2);
    for (const item of route.resources) {
      assert(item.title && item.description && item.audience && item.outcome && item.knowledge && item.first && item.action);
      const url = new URL(item.href);
      assert.equal(url.protocol, 'https:');
      assert(url.hostname.endsWith('.stellar.org') || url.hostname === 'stellar.org' ||
        (url.hostname === 'github.com' && /^\/stellar(?:\/|$)/.test(url.pathname)));
    }
  }
});

test('build contiene las 13 escenas, 25 fichas y controles de proyección', () => {
  const html = read(join(dist, 'presentar/index.html'));
  assert.equal([...html.matchAll(/ data-scene=/g)].length, 13);
  for (const selector of ['data-fullscreen', 'data-progress', 'data-next', 'data-previous', 'data-rule-reset', 'data-reset']) {
    assert(html.includes(selector));
  }
  for (const { id } of catalog) assert(existsSync(join(dist, 'contribuir', id, 'index.html')));
});

test('la copia offline contiene los destinos internos y todos sus recursos de inicio', () => {
  // Browsers block imports of external modules from file:// URLs.
  for (const page of ['index.html', 'presentar/index.html']) {
    assert.doesNotMatch(read(join(offline, page)), /<script(?=[^>]*type="module")[^>]* src=/);
  }
  const files = readdirSync(offline, { recursive: true }).filter((path) => path.endsWith('.html'));
  assert.equal(files.length, 42);
  const { base } = resolveHosting();
  for (const name of files) {
    const html = read(join(dist, name));
    for (const [, localPath] of html.matchAll(/\b(?:href|src|data-read-path)="(\/(?!\/)[^"#?]*)(?:[^"]*)"/g)) {
      assert(localPath.startsWith(base), `${name}: ${localPath} no empieza con ${base}`);
      const destination = localPath.slice(base.length);
      assert(existsSync(join(dist, destination)) && (!destination.endsWith('/') || existsSync(join(dist, destination, 'index.html'))),
        `${name}: destino inválido ${localPath}`);
    }
  }
  for (const name of files) {
    const path = resolve(offline, name);
    const html = read(path);
    for (const [, target] of html.matchAll(/data-read-path="([^"]+)"/g)) {
      const url = new URL(target, pathToFileURL(path));
      const localFile = fileURLToPath(url);
      assert(localFile.startsWith(offline + sep) && existsSync(localFile), target);
    }
    for (const match of html.matchAll(/<(a|link|script|img|source|iframe)\b[^>]*?\b(href|src)="([^"]+)"/g)) {
      const [, tag, attr, raw] = match;
      const url = new URL(raw.replaceAll('&amp;', '&'), pathToFileURL(path));
      if (url.protocol !== 'file:') {
        assert.equal(tag, 'a', `${name}: recurso remoto en ${tag} ${attr}`);
        continue;
      }
      const target = fileURLToPath(url);
      assert(target.startsWith(offline + sep) && existsSync(target), `${name}: ${raw}`);
    }
    assert(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(html), name);
  }
});

test('la configuración de PR no publica ni solicita escritura o secretos', () => {
  const workflow = read(join(source, '.github/workflows/workshop.yml'));
  assert.match(workflow, /pull_request:/);
  assert.match(workflow, /contents: read/);
  assert.match(workflow, /base\/scripts\/validar-pr\.mjs/);
  assert.doesNotMatch(workflow, /pull_request_target|:\s*write\b|secrets\.|deploy-pages|npm (?:ci|install)/);
});

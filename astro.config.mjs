import { defineConfig } from 'astro/config';
import { resolveHosting } from './config/publication.mjs';

export default defineConfig({ output: 'static', trailingSlash: 'always', ...resolveHosting() });

import { publication } from '../config/publication.mjs';

export function linksFor(file, config = publication) {
  if (!config.repository) return null;
  if (!/^[\w.-]+\/[\w.-]+$/.test(config.repository) ||
      config.repository.split('/').some((part) => part === '.' || part === '..') ||
      typeof config.branch !== 'string' || !config.branch.trim()) {
    throw new Error('Configuración de GitHub inválida: se espera propietario/repositorio y una rama.');
  }
  const url = `https://github.com/${config.repository}`;
  const branch = encodeURIComponent(config.branch);
  return {
    browse: `${url}/blob/${branch}/${file.split('/').map(encodeURIComponent).join('/')}`,
    edit: `${url}/edit/${branch}/${file.split('/').map(encodeURIComponent).join('/')}`,
    compare: `${url}/compare`,
    pulls: `${url}/pulls`,
  };
}

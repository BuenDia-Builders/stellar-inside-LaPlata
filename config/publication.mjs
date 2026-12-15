// Repositorio y URL previstos. La configuración de Pages aún no está aplicada.
export const publication = {
  repository: 'BuenDia-Builders/stellar-inside-LaPlata',
  branch: 'main',
  siteUrl: 'https://buendia-builders.github.io/stellar-inside-LaPlata/',
};

export function resolveHosting(config = publication, testBase = process.env.STELLAR_TEST_BASE) {
  const site = config.siteUrl === null ? null : new URL(config.siteUrl);
  if (site && (site.protocol !== 'https:' || site.username || site.password || site.search || site.hash)) {
    throw new Error('La URL pública debe ser HTTPS y carecer de credenciales, consultas y fragmentos.');
  }

  const path = testBase ?? site?.pathname ?? '/';
  if (!/^\/(?:[\w.-]+\/)*[\w.-]*$/.test(path) ||
      path.split('/').some((segment) => segment === '.' || segment === '..')) {
    throw new Error('El prefijo debe ser una ruta absoluta con segmentos simples.');
  }
  return { site: site?.origin, base: path.replace(/\/?$/, '/') };
}

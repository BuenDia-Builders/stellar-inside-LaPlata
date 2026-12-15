import starters from '../../workshop/plantillas.json';
import reference from '../../workshop/modelos.mjs?raw';
import { catalog } from '../../workshop/catalogo.mjs';
import { linksFor } from '../../workshop/github.mjs';
import { normalize, snapshotContent } from '../../workshop/validacion.mjs';

const reviews = import.meta.glob('../content/aportes-revisados/*.json', { eager: true, import: 'default' });
export const contributions = catalog.map((entry) => {
  const reviewed = reviews[`../content/aportes-revisados/${entry.id}.json`];
  if (reviewed && (reviewed.id !== entry.id || !/^[0-9a-f]{40}$/.test(reviewed.sha))) {
    throw new Error(`Revisión inválida para ${entry.id}.`);
  }
  return {
    ...entry,
    links: linksFor(entry.file),
    starter: starters[entry.id],
    reference: entry.format === 'prueba' ? reference : undefined,
    published: reviewed ? normalize(entry, snapshotContent(entry, reviewed.value)) : null,
  };
});

export function liberarFondos(confirmada, aprobada) {
  if (typeof confirmada !== 'boolean' || typeof aprobada !== 'boolean') return false;
  return confirmada && aprobada;
}

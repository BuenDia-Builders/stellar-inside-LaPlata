export function comisionFicticia(operaciones) {
  if (!Number.isSafeInteger(operaciones) || operaciones < 0) return null;
  const base = 2;
  const porOperacion = 3;
  return base + porOperacion * operaciones;
}

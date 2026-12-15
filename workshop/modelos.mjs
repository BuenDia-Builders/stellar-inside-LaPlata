// Observaciones de referencia sobre datos ficticios. El harness permite practicar
// aserciones sin completar otros desafíos ni implementar el protocolo.
const pagos = new Map([
  ['9:8:2', 'rechazado'],
  ['10:8:2', 'aceptado'],
  ['11:8:2', 'aceptado'],
]);
const liberaciones = new Map([
  ['false:false', 'en espera'],
  ['false:true', 'en espera'],
  ['true:false', 'en espera'],
  ['true:true', 'permitida'],
]);

function statusOf(cases, key) {
  if (!cases.has(key)) throw new RangeError('Elegí una combinación de la tabla de casos de referencia.');
  return { estado: cases.get(key) };
}

export function observarPago(saldo, monto, comision) {
  return statusOf(pagos, [saldo, monto, comision].join(':'));
}

export function observarLiberacion(confirmada, aprobada) {
  return statusOf(liberaciones, [confirmada, aprobada].join(':'));
}

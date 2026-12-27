export function saldoSuficiente(saldo, monto, comision) {
  if (![saldo, monto, comision].every(Number.isSafeInteger)) return false;
  if (saldo < 0 || monto <= 0 || comision < 0) return false;
  return saldo >= monto + comision;
}

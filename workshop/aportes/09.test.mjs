import test from 'node:test';
import assert from 'node:assert/strict';
import { observarPago } from '../modelos.mjs';

test('rechaza un saldo que cubre el monto pero no la comisión', () => {
  const resultado = observarPago(9, 8, 2);

  assert.equal(resultado.estado, 'rechazado');
});

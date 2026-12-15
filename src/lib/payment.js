export const payment = Object.freeze({ initialA: 100, initialB: 0, amount: 10, asset: 'DEMO' });

export function simulatePayment(hasTrustline) {
  const transferred = hasTrustline ? payment.amount : 0;
  return {
    balanceA: payment.initialA - transferred,
    balanceB: payment.initialB + transferred,
    status: hasTrustline ? 'accepted' : 'rejected',
  };
}

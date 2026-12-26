// Pure planner logic — unit-tested in scripts/test-planner.mjs

export function buildRotation(members, contribution) {
  if (!Array.isArray(members) || members.length < 2) throw new Error('An arisan needs at least 2 members.');
  if (!(contribution > 0)) throw new Error('Contribution must be positive.');
  return members.map((recipient, i) => ({
    round: i + 1,
    recipient,
    contribution,
    pot: contribution * members.length,
    payers: members.filter((m) => m !== recipient),
  }));
}

export function splitBill(total, people) {
  if (!(total >= 0)) throw new Error('Total must be non-negative.');
  if (!Number.isInteger(people) || people < 1) throw new Error('People must be a positive integer.');
  const cents = Math.round(total * 100);
  const base = Math.floor(cents / people);
  const remainder = cents - base * people;
  return Array.from({ length: people }, (_, i) => (base + (i < remainder ? 1 : 0)) / 100);
}

export function paymentLink(baseUrl, { to, amount, memo }) {
  const params = new URLSearchParams({ to, amount: String(amount), memo: memo || '' });
  return `${baseUrl}#pay?${params.toString()}`;
}

export function parsePaymentLink(hash) {
  if (!hash || !hash.startsWith('#pay?')) return null;
  const params = new URLSearchParams(hash.slice('#pay?'.length));
  const to = params.get('to');
  if (!to) return null;
  return { to, amount: Number(params.get('amount') || 0), memo: params.get('memo') || '' };
}

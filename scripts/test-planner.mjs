import { buildRotation, splitBill, paymentLink, parsePaymentLink } from '../src/planner.js';
import assert from 'node:assert';

const rounds = buildRotation(['Sari', 'Budi', 'Rina'], 20);
assert.equal(rounds.length, 3);
assert.equal(rounds[0].pot, 60);
assert.deepEqual(rounds[0].payers, ['Budi', 'Rina']);
assert.throws(() => buildRotation(['Solo'], 20));

const shares = splitBill(90, 4);
assert.deepEqual(shares, [22.5, 22.5, 22.5, 22.5]);
const odd = splitBill(10, 3);
assert.equal(Math.round(odd.reduce((a, b) => a + b, 0) * 100), 1000);

const link = paymentLink('https://example.com/app', { to: 'ADDR', amount: 20, memo: 'Arisan round 1' });
const parsed = parsePaymentLink(new URL(link).hash);
assert.deepEqual(parsed, { to: 'ADDR', amount: 20, memo: 'Arisan round 1' });
assert.equal(parsePaymentLink('#other'), null);

console.log('PLANNER TEST PASS');

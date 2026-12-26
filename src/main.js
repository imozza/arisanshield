import {
  initSdk,
  createUserKeyring,
  getPayAddressFromKeyring,
  isValidPayAddress,
  toUserKeyringJson,
} from '@anomaorg/anoma-app-sdk';
import { buildRotation, splitBill, paymentLink, parsePaymentLink } from './planner.js';

const $ = (id) => document.getElementById(id);
let keyring = null;

async function boot() {
  try {
    await initSdk();
    $('sdk-status').textContent = 'Anoma SDK: WASM ready ✓ (real @anomaorg/anoma-app-sdk)';
  } catch (e) {
    $('sdk-status').textContent = 'Anoma SDK: failed to load WASM — ' + e.message;
  }
  const incoming = parsePaymentLink(location.hash);
  if (incoming) {
    $('recipient').value = incoming.to;
    $('pay-amount').value = incoming.amount;
    $('pay-memo').value = incoming.memo;
    $('pay-result').textContent = 'Payment link loaded — validate the address before paying.';
  }
}

$('create-address').addEventListener('click', () => {
  keyring = createUserKeyring();
  $('pay-address').value = getPayAddressFromKeyring(keyring);
  sessionStorage.setItem('arisanshield-keyring', toUserKeyringJson(keyring));
  $('download-backup').disabled = false;
});

$('download-backup').addEventListener('click', () => {
  const blob = new Blob([toUserKeyringJson(keyring)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'arisanshield-keyring-backup.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

$('plan-arisan').addEventListener('click', () => {
  const members = $('members').value.split('\n').map((s) => s.trim()).filter(Boolean);
  const contribution = Number($('contribution').value);
  try {
    const rounds = buildRotation(members, contribution);
    $('schedule').innerHTML =
      '<table><tr><th>Round</th><th>Recipient</th><th>Each pays</th><th>Pot</th></tr>' +
      rounds.map((r) => `<tr><td>${r.round}</td><td>${r.recipient}</td><td>${r.contribution} USDT</td><td>${r.pot} USDT</td></tr>`).join('') +
      '</table>';
  } catch (e) {
    $('schedule').textContent = e.message;
  }
});

$('plan-split').addEventListener('click', () => {
  try {
    const shares = splitBill(Number($('split-total').value), Number($('split-people').value));
    $('split-result').textContent =
      'Shares: ' + shares.map((s) => s.toFixed(2) + ' USDT').join(' · ') +
      ' (sums exactly to the total; remainder cents go to the first people)';
  } catch (e) {
    $('split-result').textContent = e.message;
  }
});

$('validate').addEventListener('click', () => {
  const addr = $('recipient').value.trim();
  $('pay-result').textContent = isValidPayAddress(addr)
    ? '✓ Valid AnomaPay Pay Address (SDK checksum passed). Safe to pay shielded.'
    : '✗ Invalid Pay Address — payment blocked. Check for a typo or tampering.';
});

$('make-link').addEventListener('click', () => {
  const addr = $('recipient').value.trim();
  if (!isValidPayAddress(addr)) {
    $('pay-result').textContent = '✗ Invalid Pay Address — link not created.';
    return;
  }
  const link = paymentLink(location.origin + location.pathname, {
    to: addr,
    amount: Number($('pay-amount').value),
    memo: $('pay-memo').value,
  });
  $('payment-link').innerHTML = `Share this link (carries only Pay Address, amount, memo — never keys):<br><a href="${link}">${link}</a>`;
});

boot();

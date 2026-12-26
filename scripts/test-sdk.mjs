// Node shim: wasm-bindgen fetches the .wasm over file:// which undici rejects.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const origFetch = globalThis.fetch;
globalThis.fetch = async (url, opts) => {
  const u = String(url);
  if (u.startsWith('file://') && u.endsWith('.wasm')) {
    const bytes = await readFile(fileURLToPath(u));
    return new Response(bytes, { headers: { 'Content-Type': 'application/wasm' } });
  }
  return origFetch(url, opts);
};
const sdk = await import('@anomaorg/anoma-app-sdk');
await sdk.initSdk();
const k = sdk.createUserKeyring();
const addr = sdk.getPayAddressFromKeyring(k);
console.log('pay address length:', addr.length);
console.log('valid:', sdk.isValidPayAddress(addr));
console.log('decoded fields:', Object.keys(sdk.decodePayAddress(addr)).join(','));
const tampered = addr.slice(0,-1) + (addr.endsWith('A') ? 'B' : 'A');
console.log('tampered valid:', sdk.isValidPayAddress(tampered));
if (!sdk.isValidPayAddress(addr) || sdk.isValidPayAddress(tampered)) process.exit(1);
console.log('SDK TEST PASS');

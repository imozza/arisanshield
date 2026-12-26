# ArisanShield — Private arisan & split-bill on BNB Chain with AnomaPay

**BNB Privacy Hackathon · AnomaPay track “Onchain Privacy Made Easy” ($10,000)**
Deadline: **15 January 2027, 23:59 UTC** · Submit on HackQuest

## The problem

*Arisan* — rotating savings circles — are how millions of Indonesians save together: every round, each member contributes and one member takes the pot. Move an arisan on-chain today and the organizer's public wallet exposes every member's payments, balances, and history to the whole internet, forever. That kills adoption.

## The product

ArisanShield wraps AnomaPay's shielded payments in the two payment patterns communities already know:

1. **Your private Pay Address** — generated locally by the real `@anomaorg/anoma-app-sdk` (WASM). Members pay you shielded; no public wallet history.
2. **Arisan rotation planner** — members + contribution in, full round-by-round schedule out (recipient, each-pays, pot).
3. **Private split-bill** — exact-to-the-cent shares that always sum to the total.
4. **Payment links** — carry only Pay Address + amount + memo (never keys); opening one pre-fills the payer form.
5. **Real address validation** — the SDK checksum blocks tampered/typo'd Pay Addresses before any payment.

## What is real vs simulated (honest scope)

| Layer | Status |
|---|---|
| Keyring + Pay Address generation (`createUserKeyring`, `getPayAddressFromKeyring`) | ✅ Real, in-browser via `@anomaorg/anoma-app-sdk` v2.0.1 |
| Pay Address validation/decode (`isValidPayAddress`, `decodePayAddress`) | ✅ Real, blocks invalid payments |
| Keyring backup (`toUserKeyringJson`) | ✅ Real, local only, tab-session storage |
| Arisan rotation + split-bill math | ✅ Real, unit-tested |
| Payment links + prefill | ✅ Real |
| Shield / shielded transfer / unshield settlement | **Not executed** — needs Heliax-issued backend/indexer credentials; no funds move, no fake tx hash |

Production path with credentials: connect wallet → shield (Permit2 → forwarder on BSC) → shielded transfer to the recipient's Pay Address → unshield. AnomaPay hides sender, receiver, and amount; the one-time deposit into the pool is public.

## Run it

Requires Node.js ≥ 22.

```bash
npm install
npm test        # planner tests + real SDK keyring/Pay Address test
npm run dev     # local dev server
npm run build   # static build in dist/ (deploy anywhere, free)
```

## Demo script (2 minutes)

1. Open the app — “Anoma SDK: WASM ready ✓”.
2. **Create my Pay Address** → a real 184-character Pay Address appears. Download the backup.
3. Plan an arisan: 5 members × 20 USDT → rotation schedule with a 100 USDT pot per round.
4. Split a 90 USDT bill 4 ways → exact shares.
5. Paste the Pay Address as recipient → **Validate** ✓. Break one character → ✗ payment blocked.
6. **Create payment link**, open it in a new tab → payer form pre-filled.
7. Close with the privacy table: public wallet vs shielded.

## Disclosure

LLM-assisted project, disclosed per the AnomaPay track rules (“LLM-assisted projects and non-code submissions are welcome”). Built by bocahkuen. Free and open source; no paid services, no real funds.

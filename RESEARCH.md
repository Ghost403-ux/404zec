# 404Zec — Research (verified 2026-12-20)

## Track [FAKTA]
- BNB Chain Privacy Hackathon, 15 Dec 2026 – 15 Jan 2027 23:59 UTC; Shielded Labs × NoirWallet, "Bringing ZEC to BNB Chain", $10,000: "Build a practical ZEC integration for BNB Chain, such as private or cross-chain payments, swaps, ZEC-backed lending or wallet funding."
  Source: https://www.bnbchain.org/en/blog/introducing-the-bnb-chain-privacy-hackathon-with-65-000-in-base-prizes
- Submission needs codebase link, app website, X post, video pitch (same source).

## Noir Wallet SDK [FAKTA]
- `@noir-wallet/sdk` typed TS SDK wrapping provider at `window.noirwallet`; browser-only, does not custody wallets, extension must be installed. V2 adds optional EVM/BTC/Solana/NEAR providers; one extension, global Mainnet/Testnet mode; `switchNetwork()` deprecated/throws.
- `getNoirWallet()` → `wallet.zcash.connect()` (user click) returns `{transparent, shielded, accounts}`; `getAccounts()` silent, null if not connected; `getBalance()` → available/shielded; `getMaxTransfer()` for fee-aware max; `sendTransaction({to:'u1…', amount:'0.25', fundingSource:'shielded'})` returns txid after in-wallet approval. Transparent funding "exposes and may link the selected transparent UTXOs" — prefer shielded.
  Sources: https://docs.zknoir.com/noir-sdk-integration/ · https://docs.zknoir.com/developers/provider-api/ · https://github.com/NoirWallet/noir-wallet/blob/main/packages/sdk/package.json (v2.0.0 in repo)
- `exportViewingKey()` returns raw UFVK after per-export user approval; UFVK = read-only, reveals past+future shielded activity. (Provider API doc above.)
- Memo ≤512 bytes, shielded recipients only; ZIP 317 fee 5,000 zats/logical action, min 2 → simple send 0.0001 ZEC. Source: https://stadium.joinwebzero.com/programs/free-society-hack-2026/privacy/llms.txt (hackathon builder notes — secondary, fee model matches ZIP 317)

## Zcash shielded / viewing keys [FAKTA]
- Unified addresses (ZIP 316) bundle transparent/Sapling/Orchard receivers in one string; sender picks most-preferred receiver.
- Viewing keys: read-only, never spend. UFVK `uview…` sees in+out; UIVK `uivk…` sees incoming only — the narrow key a bridge watcher should hold. Keys handed out cannot be recalled.
  Sources: https://zechub.wiki/zcash-tech/viewing-keys · https://arboretum.z.cash/complete/V6.S3.html

## Shielded Labs / Crosslink [FAKTA + GATE]
- Crosslink = Shielded Labs proposal: hybrid PoW + BFT finality layer (finalizers/stakers), 21M cap unchanged, stake sizes rounded to powers of 10 for privacy. **Not mainnet**: runs on public Feature Net test network (cTAZ test coin); needs ZIP + governance + network upgrade. Bridges/DeFi benefit = assured finality line.
  Sources: https://zechub.wiki/zcash-tech/crosslink-protocol · https://forum.zcashcommunity.com/t/no-take-backs-crosslink/60102
- [GATE] No production ZEC↔BNB bridge / solver / intake service from Shielded Labs or NoirWallet was found in docs searched. 404Zec's solver + UIVK watcher + BSC liquidity are **our design/roadmap**, not an existing API. Do not claim otherwise.

## Design choices [INFERENSI]
- Denomination buckets (0.1–10 ZEC) + 15–120 min delay: mitigates amount/timing correlation on the public BSC payout leg (the honest weak point — recipient/amount/time on BSC are public).
- Memo binds BSC recipient by fingerprint hash, never plaintext; excess-over-amount returns as shielded change note (design, unimplemented).
- Distinct from siblings: 404Swap=NEAR payroll, 404Agent=Hinkal agent payments, 404Till=Privacy Pools merchant checkout. 404Zec = cross-chain shielded-ZEC remittance/treasury funding into BNB Chain.

## Honest gates
1. Real send: Noir Wallet extension installed + funded shielded ZEC + user approval in wallet. This build: dry-run only, no keys, no spend, no broadcast, no txid.
2. Solver/UIVK watcher/BSC liquidity: not deployed; needs operator, capital, compliance review.
3. Crosslink finality: proposal/testnet only.
4. ZEC/USD rate in demo is a user-editable placeholder, not a live oracle.

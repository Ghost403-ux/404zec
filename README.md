# 404Zec — Shielded ZEC → BNB Chain private remittance

BNB Privacy Hackathon · Shielded Labs × NoirWallet track ($10,000) · "Bringing ZEC to BNB Chain"

Send shielded ZEC from Noir Wallet, receive USDT on BNB Chain at a fresh address.
Denomination buckets + delay window break amount/timing correlation between the
shielded ZEC leg and the public BSC payout leg. Memo binds the BSC recipient by
hash only; solver watches intake with a UIVK (incoming viewing key — read-only,
cannot spend).

**Honest status: interactive dry-run.** No funds move, no keys requested, no txid
exists. Real send = Noir Wallet extension + in-wallet approval via
`wallet.zcash.sendTransaction({to, amount, memo, fundingSource:'shielded'})`
(`@noir-wallet/sdk`). Solver, UIVK watcher, BSC liquidity: roadmap, not deployed.
Crosslink (Shielded Labs) finality: proposal/testnet, not mainnet. See RESEARCH.md.

## Run
Open `index.html` (static, no build). Logic in `lib.mjs`; tests: `node --test test/lib.test.mjs` (10/10).
Pitch video: `video/404zec-pitch.mp4` (~80s EN, burned subtitles + .srt). Logo: `logo-404zec.png` (1024).

Built by Ghost404 (Indonesia). Sibling entries: 404Swap (NEAR payroll), 404Agent
(Hinkal agent payments), 404Till (Privacy Pools merchant checkout) — 404Zec is the
cross-chain ZEC remittance/treasury lane.

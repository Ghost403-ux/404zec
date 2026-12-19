# Video + X + HackQuest prep — 404Zec

Video: video/404zec-pitch.mp4 (~70–90s EN narration, burned subtitles + video/404zec-pitch.srt)

X draft (trim to 280 chars at post time, add app/repo links):
"🛡️ 404Zec — shielded ZEC in, USDT on BNB Chain out. Send privately from Noir Wallet, receive at a fresh BSC address. Denomination buckets + delay break amount/timing correlation; solver watches with a read-only viewing key. BNB Privacy Hackathon · Shielded Labs × NoirWallet track"

HackQuest fields (use English locale /en/ — never zh-cn):
- Project name: 404Zec
- Track: Shielded Labs × NoirWallet — Bringing ZEC to BNB Chain (check this box)
- Tagline: Private remittance from shielded ZEC to BNB Chain
- Description: 404Zec lets a sender pay shielded ZEC from Noir Wallet
  (@noir-wallet/sdk, sendTransaction with fundingSource:'shielded', encrypted
  memo hash-binding the BSC recipient) and receive USDT on BNB Chain at a fresh
  address. A solver watches its intake unified address with a UIVK (incoming
  viewing key, read-only, cannot spend), then pays out in denomination buckets
  after a 15–120 minute delay so amount and timing cannot trivially link the
  shielded leg to the public BSC leg. Interactive dry-run demo with quote,
  route, who-sees-what table and receipt; 10/10 tests. Honest gates: no funds
  move in the demo, solver/liquidity are roadmap, Crosslink finality is
  Shielded Labs' proposal on testnet today.
- Codebase link: <after Paduka pushes repo>
- App website: <after Pages deploy>
- X post link: <after Paduka posts>
- Video pitch: video/404zec-pitch.mp4 (upload/link at submit)
- Logo: logo-404zec.png (1024×1024)
- Deadline: 15 Jan 2027 23:59 UTC (16 Jan 2027 06:59 WIB)
- Final push/post/submit = Paduka tap only. Agent: NO push, NO post, NO submit.

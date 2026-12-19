// 404Zec core logic — pure, dry-run only. No keys, no broadcast, no network.
export const ZIP317_FEE_ZEC = 0.0001; // 5,000 zats x 2 logical actions (ZIP 317)
export const BRIDGE_FEE_BPS = 35; // 0.35% solver fee (demo parameter)
export const BUCKETS_ZEC = [0.1, 0.25, 0.5, 1, 2, 5, 10];
export const MEMO_MAX_BYTES = 512; // shielded memo limit

export function isShieldedAddress(a) {
  return typeof a === "string" && /^(u1|utest1|zs1|ztestsapling1)[a-z0-9]{20,}$/i.test(a.trim());
}
export function isBscAddress(a) {
  return typeof a === "string" && /^0x[0-9a-fA-F]{40}$/.test(a.trim());
}
// cyrb53 fingerprint (demo commitment, NOT a cryptographic hash / tx id)
export function fingerprint(str, seed = 404) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
export function bucketFor(amountZec) {
  return BUCKETS_ZEC.find((b) => amountZec <= b) ?? null;
}
// Memo binds the BSC recipient by hash only — never plaintext address in memo.
export function buildMemo({ bscRecipient, nonce }) {
  if (!isBscAddress(bscRecipient)) throw new Error("invalid BSC recipient");
  const memo = `404zec:v1:${fingerprint(bscRecipient.toLowerCase())}:${nonce}`;
  if (new TextEncoder().encode(memo).length > MEMO_MAX_BYTES) throw new Error("memo too long");
  return memo;
}
export function quote({ amountZec, zecUsd, outAsset = "USDT", bucketMode = true }) {
  if (!(amountZec > 0)) throw new Error("amount must be > 0");
  if (!(zecUsd > 0)) throw new Error("zecUsd must be > 0");
  const bucket = bucketMode ? bucketFor(amountZec) : null;
  if (bucketMode && bucket === null) throw new Error("amount above max bucket 10 ZEC");
  const sentZec = bucketMode ? bucket : amountZec;
  const bridgeFeeZec = sentZec * (BRIDGE_FEE_BPS / 10000);
  const netZec = sentZec - bridgeFeeZec;
  const outUsd = netZec * zecUsd;
  return {
    dryRun: true, amountZec, sentZec, bucket, bucketMode,
    networkFeeZec: ZIP317_FEE_ZEC, bridgeFeeZec: +bridgeFeeZec.toFixed(8),
    totalDebitZec: +(sentZec + ZIP317_FEE_ZEC).toFixed(8),
    netZec: +netZec.toFixed(8), outAsset, outAmount: +outUsd.toFixed(2),
    changeNoteZec: +(sentZec - amountZec).toFixed(8), // excess returns as shielded change note to sender (design)
    delayWindowMin: bucketMode ? [15, 120] : [0, 5],
  };
}
export function privacyTable(q) {
  return [
    { leg: "ZEC send (shielded)", publicSees: "A shielded tx exists", hidden: "Sender, receiver, amount, memo", via: "Orchard shielded pool + fundingSource:'shielded'" },
    { leg: "Bridge intake watch", publicSees: "Nothing new", hidden: "Deposit detection", via: "Solver holds UIVK (incoming viewing key, read-only, cannot spend)" },
    { leg: "BSC payout", publicSees: "Recipient address + amount + time", hidden: "Which ZEC sender funded it", via: q.bucketMode ? "Denomination bucket + 15–120 min delay breaks amount/time correlation" : "Weak: exact amount, fast payout — correlation risk HIGH" },
    { leg: "Memo", publicSees: "Nothing (encrypted)", hidden: "BSC recipient (hash only)", via: "Memo ≤512B, recipient bound by fingerprint" },
  ];
}
export function plan({ intakeAddress, bscRecipient, amountZec, zecUsd, nonce = "demo-nonce", bucketMode = true }) {
  if (!isShieldedAddress(intakeAddress)) throw new Error("intake must be a shielded unified address (u1…/utest1…)");
  const q = quote({ amountZec, zecUsd, bucketMode });
  const memo = buildMemo({ bscRecipient, nonce });
  return {
    dryRun: true, broadcast: false,
    noirSdkCall: { method: "wallet.zcash.sendTransaction", params: { to: intakeAddress, amount: String(q.sentZec), memo, fundingSource: "shielded" } },
    quote: q, memo, privacy: privacyTable(q),
    receipt: { id: "404zec-dryrun-" + fingerprint(JSON.stringify([intakeAddress, bscRecipient, q.sentZec, nonce])), status: "DRY-RUN — no transaction broadcast, no txid exists" },
    gates: ["Real send needs Noir Wallet extension + user approval in wallet", "Solver liquidity + UIVK watcher not deployed", "Crosslink finality is a proposal/testnet — not mainnet"],
  };
}

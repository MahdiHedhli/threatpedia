---
eventId: "TP-2026-0427"
title: "COLDCARD Weak-Seed Bitcoin Thefts, 2026"
date: 2026-07-29
attackType: "Financial"
severity: critical
sector: "Cryptocurrency"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "liquid-network-rangeproof-exploit-2026"
tags:
  - "coldcard"
  - "coinkite"
  - "hardware-wallet"
  - "bitcoin"
  - "cryptocurrency-theft"
  - "weak-entropy"
  - "seed-phrase"
  - "firmware"
sources:
  - url: "https://blog.coinkite.com/reports/coldcard-seed-generation-incident-postmortem-2026-11-23.pdf"
    publisher: "Coinkite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://coldcard.com/security/status"
    publisher: "Coinkite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.coinkite.com/coldcard-mk3-seed-generation-warning/"
    publisher: "Coinkite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.coinkite.com/coldcard-postmortem-published/"
    publisher: "Coinkite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/08/coldcard-hardware-wallet-flaw-linked-to.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://finance.yahoo.com/markets/crypto/articles/coldcard-bitcoin-theft-73-stolen-110027793.html"
    publisher: "Yahoo Finance"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bitcoinmagazine.com/news/coldcard-postmortem-seed-flaw"
    publisher: "Bitcoin Magazine"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cryptoticker.io/en/coinkite-coldcard-class-action-liability/"
    publisher: "CryptoTicker"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://diamondlaw.ca/class-action-litigation/coinkite-coldcard-class-action/"
    publisher: "Diamond and Diamond Lawyers"
    publisherType: community
    reliability: R3
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Coinkite says attackers regenerated the private keys of affected wallets and stole the funds. Galaxy counts 1,836.79 bitcoin taken as of December 19, 2026."
---

## Summary

Beginning on July 29 and 30, 2026, thieves emptied thousands of bitcoin addresses whose secret keys had been created on COLDCARD hardware wallets. A firmware error dating from March 2021 had made those keys far easier to guess than intended. Galaxy's head of research, Alex Thorn, counted 1,836.79 bitcoin stolen from 9,218 addresses as of December 19, 2026, worth about $118 million when taken.

Coinkite, the Canadian maker of COLDCARD, says that no device was hacked, remotely accessed, or taken over. The attackers worked offline, rebuilt the keys of affected wallets, and moved the coins. Coinkite identified the error on July 30 and released corrected firmware the next day.

**Updating the firmware does not protect an existing wallet.** A wallet's seed, the list of words from which its keys are made, stays weak if it was created on affected firmware. Owners need to create a new seed on corrected firmware and move their funds to it. Nobody has been publicly identified as responsible.

## Technical Analysis

A hardware wallet must create its seed from numbers that nobody can predict. In affected COLDCARD firmware, a build error caused the device to use a weaker software source instead of its hardware random number generator. The device showed no error, and the seeds looked normal.

Coinkite estimates the strength of a 12-word seed as intended at 128 bits. It puts affected seeds from the older Mk2 and Mk3 at about 40 bits, and those from the Mk4, Mk5, and Q at about 72 bits. It calls the second case less severe but still serious, and says that the 72-bit figure has not been independently established.

**Affected seeds**

What matters is the firmware on the device when the seed was created, not the version installed today.

| Model | Seed created on | Corrected from | Latest standard release |
|---|---|---|---|
| Mk2, Mk3 | 4.0.1 through 4.1.9 | 4.2.0 | 4.2.0 (final) |
| Mk4, Mk5 | Before 5.6.0 | 5.6.0 | 5.6.3 |
| Mk4, Mk5 Edge | Before 6.6.0X | 6.6.0X | See vendor page |
| Q | Before 1.5.0Q | 1.5.0Q | 1.5.3Q |
| Q Edge | Before 6.6.0QX | 6.6.0QX | See vendor page |

The versions come from Coinkite and were current on its status page dated November 28, 2026. The Hacker News reported that Block, which traced the cause separately, starts the affected Mk2 and Mk3 range at 4.0.0. Coinkite says 4.0.1 was the first signed public release in that series.

**Not affected, according to Coinkite**

- Seeds created securely elsewhere and then imported into a COLDCARD.
- Seeds made with at least 50 fair, private, unrecorded dice rolls through the device's dice option, if the final words shown after the rolls were the ones used.
- The company's TAPSIGNER, OPENDIME, and SATSCARD products, which use different code.

A weak seed stays weak when it is restored, cloned, or imported into another wallet, including one from another maker.

No CVE identifier was found. Coinkite's report lists none, and a search of the National Vulnerability Database for the product returned only an unrelated entry from 2019.

## Attack Chain

### Stage 1: Discovery of the flaw

Someone found that affected seeds could be predicted. Coinkite does not know who or how. It calls discovery with the help of AI a plausible hypothesis, not an attribution.

### Stage 2: Offline key recovery

The attackers rebuilt private keys without touching the devices or their owners' computers.

### Stage 3: Rapid theft

Galaxy's first count, reported on August 1, covered 1,196 addresses emptied of 1,082.65 bitcoin within 41 minutes on July 30. More waves followed. About 89 percent of the total was taken in the first three days.

### Stage 4: Holding and moving the coins

As of December 19, 1,347.75 bitcoin was still unspent in addresses linked to the attackers. Another 332.63 had gone into CoinJoin transactions, which mix coins from several owners, and 68.99 had been moved to other blockchains.

## Impact Assessment

**Losses.** Galaxy's total has grown over time: 1,778.84 bitcoin in mid-August and 1,836.79 in December. It is based on patterns in blockchain transactions. The Hacker News noted on August 1 that Galaxy had not confirmed by computation that every address came from a weak seed.

**Victims.** Thorn estimates about 1,560 people were affected, and 253 have contacted him. Coinkite counted 300 loss-related support tickets by November 18. Its report matches them to 242 customer accounts, while its blog post gives 236. Coinkite says these figures count different things, that actual losses are probably higher, and that the true number of victims is unknown.

**Models.** The weakness was much greater on the Mk2 and Mk3. Coinkite says the public record does not give a full breakdown of victims by model, so thefts from newer models cannot be ruled out.

**Recovery.** A rescue operation secured 52.37 bitcoin and passed it to a trust on September 21. The trust had released 22.22 bitcoin by December 21. Coinkite had made no decision on compensation at the time of its November report.

**Legal action.** CryptoTicker reported a proposed class action before the Ontario Superior Court of Justice against Coinkite and its two co-founders, dating from September 11. A Canadian law firm says it issued a separate claim on October 30. Neither had been certified in the reports reviewed, and the allegations have not been proven.

## Attribution

No person or group has been named. Galaxy said in August that the first two waves may share an operator and that the third should not be assumed to be the same, so several thieves may have used the flaw.

Coinkite says law enforcement is investigating and that the Canadian Centre for Cyber Security has a separate open case. Thorn says he has been in contact with US federal law enforcement. No arrest was found in the sources reviewed as of December 24, 2026.

## Timeline

### 2021-03-29 — Affected firmware released

Coinkite publishes version 4.0.1, the first signed public release with the error.

### 2025-05 — General concern raised

A developer criticizes the quality of the software library involved and recommends removing it. Coinkite says the developer did not identify this defect. The company also says that at least 15 reviews between 2021 and 2026 missed it.

### 2026-07-29 — First unexpected transactions

Coinkite's report gives this date. Early press coverage dates the main sweep to July 30.

### 2026-07-30 — Thefts discovered

Users report losses. Coinkite identifies the error and publishes a warning.

### 2026-07-31 — Corrected firmware

New versions are released for all supported release tracks.

### 2026-08-20 — Seed creation redesigned

Versions 5.6.1 and 1.5.1Q require input from the owner when a seed is created and combine it with several hardware sources.

### 2026-10-15 — Outside review

Keylabs reports that the error is fixed in four signed standard releases. The review did not cover the Edge releases.

### 2026-11-24 — Report published

Coinkite releases its postmortem and apologizes to customers.

### 2026-12-19 — Latest count

Galaxy's data shows 1,836.79 bitcoin stolen, with about 73 percent unspent.

## Remediation & Mitigation

**For COLDCARD owners**

1. Check the vendor's security status page at coldcard.com and work out which firmware was installed when the seed was created. If that is unknown, treat the seed as affected.
2. Install the current firmware and verify the signed download first. Do not create a new seed before the update is installed.
3. Create a new seed, check its backup, and confirm a receiving address.
4. Send a small test transaction, then move the remaining funds. Keep the old backup until the move is confirmed.
5. Move wallets that use a passphrase as well. A strong, unique passphrase adds a barrier but does not repair the seed.
6. Do the same for an affected seed that is now held in another brand of wallet.

Coinkite advises owners of the Mk2 and Mk3, whose last firmware is 4.2.0, to consider a current model for long-term storage.

**Watch for follow-up scams.** Never give seed words, passphrases, dice rolls, or backup files to anyone, including people who say they work for Coinkite. The company says to treat unsolicited offers of recovery, migration, or compensation as probable impersonation.

**For wallet makers**

- Test that the finished firmware really uses the hardware random number generator. Coinkite's checks confirmed only that the code was present.
- Stop with an error if that source is unavailable, instead of silently using a weaker one.
- Do not rely on statistical tests of the output. Coinkite says they could not reveal this fault.

## Sources & References

- [Coinkite: COLDCARD Seed-Generation Incident: Postmortem](https://blog.coinkite.com/reports/coldcard-seed-generation-incident-postmortem-2026-11-23.pdf) — Coinkite, 2026-11-23
- [Coinkite: Current COLDCARD Security Status](https://coldcard.com/security/status) — Coinkite, 2026-11-28
- [Coinkite: Coldcard Security Advisory](https://blog.coinkite.com/coldcard-mk3-seed-generation-warning/) — Coinkite, 2026-07-30
- [Coinkite: Our COLDCARD seed-generation postmortem is now public](https://blog.coinkite.com/coldcard-postmortem-published/) — Coinkite, 2026-11-24
- [The Hacker News: Coldcard Hardware Wallet Flaw Linked to $70 Million Bitcoin Theft in 41 Minutes](https://thehackernews.com/2026/08/coldcard-hardware-wallet-flaw-linked-to.html) — The Hacker News, 2026-08-01
- [Yahoo Finance: Coldcard Bitcoin Theft: 73% of Stolen $84M in BTC Remains Untouched Five Months Later](https://finance.yahoo.com/markets/crypto/articles/coldcard-bitcoin-theft-73-stolen-110027793.html) — Yahoo Finance, 2026-12-21
- [Bitcoin Magazine: Coldcard Postmortem Says Weak Seeds, Not Hacked Devices, Drove Bitcoin Thefts](https://bitcoinmagazine.com/news/coldcard-postmortem-seed-flaw) — Bitcoin Magazine, 2026-11-24
- [CryptoTicker: Coldcard class action over $140 million: what it means for owners](https://cryptoticker.io/en/coinkite-coldcard-class-action-liability/) — CryptoTicker, 2026-10-26
- [Diamond and Diamond Lawyers: Coinkite Coldcard Bitcoin Wallet Class Action](https://diamondlaw.ca/class-action-litigation/coinkite-coldcard-class-action/) — Diamond and Diamond Lawyers, 2026-11-04

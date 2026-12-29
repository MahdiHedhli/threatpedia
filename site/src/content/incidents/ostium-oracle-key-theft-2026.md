---
eventId: "TP-2026-0510"
title: "Ostium Loses $23.75 Million After Forged Price Reports Drain Its Liquidity Vault (July 2026)"
date: 2026-07-15
attackType: "Financial Theft"
severity: high
sector: "Cryptocurrency / decentralized finance"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "drift-protocol-dprk-exploit-2026"
  - "thorchain-gg20-vault-exploit-2026"
tags:
  - "ostium"
  - "defi"
  - "price-oracle"
  - "arbitrum"
  - "perpetual-futures"
  - "signing-key"
  - "usdc"
  - "tornado-cash"
sources:
  - url: "https://docs.ostium.com/legal/olp-recovery-plan-terms"
    publisher: "Ostium"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-31"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://www.galaxy.com/insights/research/ostium-left-an-opening-for-exploiters-and-24m-went-out-the-door"
    publisher: "Galaxy Research"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://theblock.co/post/410122/ostium-post-mortem-exploit"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cryptotimes.io/2026/07/30/ostium-post-mortem-confirms-23-75m-vault-loss-blames-off-chain-signer/"
    publisher: "The Crypto Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cryptotimes.io/2026/10/01/ostium-23-75m-hack-recovery-3321-wallets-repaid-345-lps-face-1000-choice/"
    publisher: "The Crypto Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-steal-237-million-in-crypto-from-ostium-in-off-chain-attack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thedefiant.io/news/hacks/ostium-recovery-plan-repays-3321-wallets-in-full-leaves-345-to-choose"
    publisher: "The Defiant"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thedefiant.io/news/hacks/ostium-proposes-equity-stakes-for-hacked-liquidity-providers"
    publisher: "The Defiant"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Ostium's post-mortem, as reported by The Block, says 23.75 million USDC was drained from its liquidity vault."
  - techniqueId: "T1565"
    techniqueName: "Data Manipulation"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Ostium says the attacker used its off-chain infrastructure to submit fraudulent BTC-USD price reports that its contracts accepted as valid."
---

## Summary

Ostium runs a trading platform on the Arbitrum blockchain where users bet on the prices of stocks, commodities, currencies, and crypto. On July 15, 2026, an attacker took 23,752,746 USDC, about $23.75 million, from the shared vault that pays winning traders.

Ostium's post-mortem, published on July 29, says the attacker got into the systems outside the blockchain that supply prices. They used that access to submit false Bitcoin prices, then opened and closed trades against them for instant profit. The company says it found no flaw in its smart contracts.

The loss fell on people who had deposited money in the vault. Ostium says traders' own collateral was held separately and was not touched. Trading resumed on July 23.

By September 30, Ostium had recovered 649,967 USDC, about 2.7% of the loss. It used that money to repay the smallest depositors. The same day it said the evidence suggested a possible state-sponsored attacker, but it named no country or group.

## Technical Analysis

A trading platform on a blockchain needs outside price data. Ostium's contracts accept a price report if it carries the signature of an approved signer and arrives through an approved delivery account, known as a forwarder.

Galaxy Research says the contracts checked who had signed a report, not whether the price was realistic. According to Galaxy, the attacker controlled both an authorized signing key and a registered forwarder. The security company Blockaid also named a compromised signing key as the root cause, The Crypto Times reported.

Ostium describes the cause more broadly, as a compromise of its off-chain infrastructure. It says it found no evidence of a flaw in its contract code or a breach of the multi-signature wallets that govern the protocol. The legal terms of its recovery plan say that smart contracts were "exploited by an unauthorized third party," without giving a cause.

None of the sources reviewed explains how the attacker first got into Ostium's systems.

## Attack Chain

### Stage 1: Access to price systems

The attacker gained unauthorized access to the infrastructure that signs and delivers Ostium's price reports. The method and starting date have not been published.

### Stage 2: Test trade

A position of 100 USDC produced an artificial profit of about 898 USDC.

### Stage 3: Repeated false trades

The attacker submitted BTC-USD reports of $5,000 and $60,000. They opened positions at the low price and closed them at the high one within a single transaction. The largest transaction repeated this several times and paid out about 11.86 million USDC.

Galaxy counted eight transactions, all paid to one wallet. The Crypto Times puts the attack between 14:18 and 14:24 UTC.

### Stage 4: Laundering

PeckShield, a blockchain security company, said the attacker swapped the USDC for 12,080 Ether and sent 10,540 Ether to Tornado Cash, a service that hides where funds came from. BleepingComputer reported those figures on July 20.

## Impact Assessment

**Amount.** Ostium's own figure is 23,752,746 USDC. Early outside estimates were lower or rounded: about $18 million from Blockaid, about $22 million from CertiK, and about $24 million from PeckShield.

**Vault.** The Defiant reports that the vault held 32.7 million USDC before the first attack transaction and 8.96 million USDC after the last.

**Depositors.** Ostium counted 3,666 affected wallets. Of these, 3,321 lost 1,000 USDC or less and could claim the full amount from September 30. The other 345 had to choose by October 30 between a flat 1,000 USDC and a share of later payments.

Those later payments are not guaranteed. Under terms updated on October 31, they come from any further recovered funds and 50% of the opening fees on new trades. Eligible holders could instead choose an equity option. The time to claim the small payments was due to run out on December 29, 2026, 90 days after the recovery portal opened. No extension was found in Ostium's published terms on that date. The portal shows the official date.

**Traders.** Ostium says trader collateral sat in a separate contract. Open positions stayed in place during the pause and were valued at live market prices when trading resumed.

## Attribution

The attacker has not been publicly identified. In its September 30 update, Ostium said available evidence suggested the attacker may have been state-sponsored. It gave no supporting detail. The Defiant quoted the company as saying it would not publish detailed attribution or live tracing results.

No independent confirmation of the state link was found, and no arrest or charge had been reported in the sources reviewed.

## Timeline

### 2026-07-15 — Vault Drained

The attack begins at 14:18 UTC and lasts about six minutes. Ostium pauses trading within an hour of the first malicious transaction.

### 2026-07-16 — Community Notified

Ostium tells users about the incident, according to BleepingComputer. It later says it has notified the relevant authorities.

### 2026-07-23 — Trading Resumes

The platform reopens on a new production environment.

### 2026-07-29 — Post-Mortem Published

Ostium blames unauthorized access to its off-chain infrastructure.

### 2026-09-30 — Recovery Plan Opens

Small depositors can claim in full. Ostium says it has recovered 649,967 USDC and raises the possibility of a state-sponsored attacker.

### 2026-10-30 — Deadline for Larger Depositors

Holders with losses above 1,000 USDC must choose between a flat payment and the second stage.

### 2026-10-31 — Recovery Terms Updated

An addendum adds the share of opening fees and the equity option.

### 2026-12-29 — Small Claims Due to Expire

The 90-day period for claiming payments of 1,000 USDC or less was due to end.

## Remediation & Mitigation

**What Ostium did.** It shut off and isolated the affected systems, and moved to a new environment that it says requires approval from several parties. It worked with zeroShadow, Collisionless, and Inca Digital to trace the money, and with exchanges and bridges to freeze funds.

**For platforms that rely on signed prices:**

- Compare each report with independent price sources, and reject values that are far from the market.
- Reject reports with future or stale timestamps.
- Require more than one signer, and keep signing keys in dedicated hardware.
- Keep signing and delivery roles on separate systems, so that one breach does not give control of both.
- Block opening and closing a position in the same transaction where the product does not need it.
- Set withdrawal limits that stop payouts early. Ostium's automatic limit did stop further withdrawals, but only after most of the vault had been emptied.
- Include price systems and signing servers in security tests and bug bounty programs.

**For depositors.** Use only links from Ostium's official channels to reach the recovery portal. Recovery offers after a theft are a common subject of scams.

## Sources & References

- [Ostium: OSTIUM OLP RECOVERY PLAN](https://docs.ostium.com/legal/olp-recovery-plan-terms) — Ostium, 2026-10-31
- [Galaxy Research: Ostium Left an Opening for Exploiters and $24m Went Out the Door](https://www.galaxy.com/insights/research/ostium-left-an-opening-for-exploiters-and-24m-went-out-the-door) — Galaxy Research, 2026-07-17
- [The Block: Ostium blames off-chain breach for $24 million exploit, rules out smart contract flaw](https://theblock.co/post/410122/ostium-post-mortem-exploit) — The Block, 2026-07-30
- [The Crypto Times: Ostium Post-Mortem Confirms $23.75M Vault Loss, Blames Off-Chain Signer](https://www.cryptotimes.io/2026/07/30/ostium-post-mortem-confirms-23-75m-vault-loss-blames-off-chain-signer/) — The Crypto Times, 2026-07-30
- [The Crypto Times: Ostium $23.75M Hack Recovery: 3,321 Wallets Repaid, 345 LPs Face $1,000 Choice](https://www.cryptotimes.io/2026/10/01/ostium-23-75m-hack-recovery-3321-wallets-repaid-345-lps-face-1000-choice/) — The Crypto Times, 2026-10-01
- [BleepingComputer: Hackers steal $23.7 million in crypto from Ostium in off-chain attack](https://bleepingcomputer.com/news/security/hackers-steal-237-million-in-crypto-from-ostium-in-off-chain-attack) — BleepingComputer, 2026-07-20
- [The Defiant: Ostium Recovery Plan Repays 3,321 Wallets In Full, Leaves 345 To Choose](https://thedefiant.io/news/hacks/ostium-recovery-plan-repays-3321-wallets-in-full-leaves-345-to-choose) — The Defiant, 2026-09-30
- [The Defiant: Ostium Proposes Equity Stakes For Hacked Liquidity Providers](https://thedefiant.io/news/hacks/ostium-proposes-equity-stakes-for-hacked-liquidity-providers) — The Defiant, 2026-10-09

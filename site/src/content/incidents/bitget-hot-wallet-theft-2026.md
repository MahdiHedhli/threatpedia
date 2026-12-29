---
eventId: "TP-2026-0392"
title: "Bitget Hot and Warm Wallet Theft of About $387.5 Million"
date: 2026-09-24
attackType: "Financial"
severity: critical
sector: "Financial Services"
geography: "Global"
threatActor: "Unknown (suspected DPRK-linked)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "binance-hot-wallet-theft-2026"
  - "tradertraitor"
  - "drift-protocol-dprk-exploit-2026"
  - "lazarus-group"
tags:
  - "cryptocurrency"
  - "bitget"
  - "hot-wallet"
  - "zero-day"
  - "security-appliance"
  - "third-party-risk"
  - "north-korea"
  - "coinjoin"
sources:
  - url: "https://www.bitget.com/support/articles/12560603896024"
    publisher: "Bitget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitget.com/academy/bitget-security-incident-what-happened-timeline-impact-response"
    publisher: "Bitget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bitget.com/campaigns/bitget-security-incident-2026"
    publisher: "Bitget"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://img.bgstatic.com/multiLang/events/MFR26-1029_Status_Update_Bitget_0930.pdf"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.elliptic.co/insights/bitget-attack-pushes-suspected-north-korea-crypto-heists-over-1-billion-in-2026/"
    publisher: "Elliptic"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/bitget-loses-usd-3516-million-in-hot-wallet-breach-in-likely-north-korea-attack"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds/"
    publisher: "Chainalysis"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blocksec.com/blog/bitget-hack-laundering-fund-tracing"
    publisher: "BlockSec"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.halborn.com/blog/post/bitget-hack-technical-analysis-september-2026"
    publisher: "Halborn"
    publisherType: research
    reliability: R2
    publicationDate: "2026-10-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/09/bitget-says-attacker-exploited-third.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/bitget-hacked-via-zero-day-in-third-party-security-products"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cryptotimes.io/2026/11/26/bitget-hack-update-holdings-drop-to-2-14m-as-coinjoin-activity-continues/"
    publisher: "The Crypto Times"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-26"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: probable
    evidence: "Bitget says the attacker obtained high-privilege internal credentials, and SlowMist's findings as reported describe use of an employee's identity on Product B."
  - techniqueId: "T1059"
    techniqueName: "Command and Scripting Interpreter"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SlowMist, as reported by The Hacker News, found a hidden script run under a Product A service process."
  - techniqueId: "T1552"
    techniqueName: "Unsecured Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "SlowMist, as reported by The Hacker News, says the attacker read a database password from an environment variable."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant says the threat actor deployed a web shell on security appliance B."
  - techniqueId: "T1070.004"
    techniqueName: "File Deletion"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: probable
    evidence: "Halborn's summary of SlowMist's report says the withdrawal tool was recovered from files the attacker had deleted."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Bitget reports about $388 million in assets transferred out of its hot and warm wallets."
---

## Summary

On September 24, 2026, attackers moved about $387.5 million in cryptocurrency out of hot and warm wallets belonging to the exchange Bitget. The first unauthorized transfers left at 18:31 UTC. Bitget's first notice put the loss at about $351.6 million; the figure rose after transfers on Zcash and TRON were added. Bitget now gives about $388 million.

The attackers came in through security products made by other companies. Bitget says a zero-day vulnerability in one of them led to high-privilege internal credentials and then to forged withdrawal commands. SlowMist traced the earliest malicious activity to August 31. The sources cited here do not name the products or their makers.

Bitget says no private keys were compromised, cold wallets were untouched, and its Protection Fund covers the loss. Withdrawals were fully restored on October 2. Bitget's chief executive suspects a North Korean group, and blockchain analysts found overlaps with wallets used in earlier North Korean thefts. No government attribution appears in the sources cited here.

## Technical Analysis

Two investigations have published early results: a Mandiant status report dated September 28 and a SlowMist report released on September 30. Both call the affected systems A and B. SlowMist's findings are given here as reported by BleepingComputer, The Hacker News and Halborn.

**Product A.** According to SlowMist, a zero-day affected a service on one of Product A's nodes. The attacker ran a hidden script under that service, read a database password from an environment variable and connected to the database. Similar activity appeared on two more nodes on September 23 and 25.

**Product B.** SlowMist says the attacker used an employee's identity to enter Product B's management platform, tried three times to inject system commands, and then ran code through a web function. Mandiant says the actor placed a web shell on appliance B, set up a command-and-control connection, and moved to the production wallet job server.

**The withdrawal tool.** SlowMist recovered a custom program, written for Bitget's withdrawal logic, from files the attacker had deleted. Halborn says the tool forged the risk-control parameters itself. This fits Bitget's account that its systems processed the forged commands as normal withdrawals, so the keys did not need to be stolen.

Several points are unsettled:

- **What was a zero-day.** Bitget and SlowMist each describe a zero-day in a third-party product. Mandiant's status report says the actor gained unauthorized privileged access to both appliances but does not use the words "zero-day" or "vulnerability."
- **When access began.** Mandiant dates the privileged access to both appliances to September 24. SlowMist's August 31 date refers to Product A and is limited by the logs available.
- **How A led to B.** Halborn says SlowMist had not established how the attacker moved between the products.
- **Whether a fix exists.** Halborn found no public CVE, advisory or patch as of October 2. Bitget has said both that the vulnerability was remediated and that the affected function was disabled.

## Attack Chain

Times are UTC. Mandiant and SlowMist use UTC+8, so some of these events carry the date September 25 in their reports.

### Stage 1: Early access to Product A

The first malicious activity in the available logs dates to August 31. The attacker exploited a service on a Product A node and obtained a database password.

### Stage 2: Access to Product B

By Halborn's conversion, the attacker was on Product B's management platform at 16:07 on September 24. A web shell gave continuing access.

### Stage 3: Move to the wallet job server

From appliance B, the attacker reached the production wallet job server and deployed malicious packages. The withdrawal tool started at 17:49.

### Stage 4: Test transfers

At 18:31 the tool sent two small transfers, 93 TRX and 0.84 ETH. Halborn, citing Bitget's chief executive, says they were below the risk-control thresholds.

### Stage 5: Large transfers

Halborn lists the first large transfer, 34.75 million USDT on Ethereum, at 18:58:59. Bitget's reconciliation system flagged a discrepancy at 19:05 and withdrawal requests were blocked. Unauthorized transfers continued until about 21:23.

### Stage 6: Laundering

BlockSec found that every stolen stablecoin was swapped into ETH or AVAX within 41 minutes. Most of the money was then moved into bitcoin, mainly through THORChain.

## Impact Assessment

| Source | Amount | Notes |
| --- | --- | --- |
| Bitget, September 24 | About $351.6 million | First estimate |
| Mandiant, September 28 | $351.6 million to $387.5 million | Range |
| BlockSec, September 30 | About $387.5 million | 13 assets on 12 chains |
| Bitget, updated October 13 | About $388 million | Described as final; 12 assets on 11 chains |

XRP was the largest loss on a single chain, according to BlockSec.

**Customers and operations.** Deposits and trading stayed open while withdrawals were paused. Bitget says its Protection Fund, which held over $464 million at the time, absorbs the loss and that user balances are unaffected. It reported the fund back above $300 million by September 30.

**Frozen funds.** BlockSec counted about $840,000 frozen as of September 29, or 0.2 percent of the total. The Hacker News gave about $1.1 million on October 1. Bitget offers a bounty of 5 percent of any amount frozen or recovered.

**Where the money went.** On September 29, BlockSec estimated that the thieves still held about $342 million, mostly as roughly 3,386 BTC. The Crypto Times, citing Arkham, reported on November 26 that 4,010.98 BTC, about $304.8 million, had entered CoinJoin mixing rounds since the theft. Wallets that Arkham labels as the attacker's held only about $2.14 million, but other wallets may exist.

## Attribution

The case for North Korean involvement comes from the victim and from blockchain analysis:

- **Bitget.** Chief executive Gracy Chen called North Korean involvement very likely. TRM Labs reports that Chen cited IP addresses linked to VPN services associated with a North Korean hacking group. Bitget has not published the technical basis, and its own explainer, updated October 20, says speculation about the attacker should be treated as unconfirmed without verified findings.
- **Elliptic.** It rates a North Korean link as highly likely, pointing to addresses also used to launder earlier thefts, including the 2025 Bybit theft.
- **TRM Labs.** It found overlaps with wallets that laundered the Bybit and AFX Bridge thefts, which point toward [TraderTraitor](/threat-actors/tradertraitor/). It also says it has not definitively attributed the theft and that another actor remains technically possible. It still counts Bitget in its North Korean total.
- **Chainalysis.** Its December 17 report calls Bitget a suspected North Korean attack. It says Bitget funds were mixed with money from the [October Binance theft](/incidents/binance-hot-wallet-theft-2026/) within hours of that attack, which suggests shared laundering channels.
- **BlockSec.** It cautions that the overlaps point more directly to shared launderers than to the same intruders.

Mandiant's report refers only to "the threat actor," and Halborn describes both forensic firms as silent on attribution.

## Timeline

Times are UTC.

### 2026-08-31 — Earliest known activity
Malicious activity appears on a Product A node, according to SlowMist.

### 2026-09-24 — Theft
Transfers run from 18:31 to about 21:23. Bitget pauses withdrawals and estimates the loss at $351.6 million.

### 2026-09-25 — Investigators and analysts
Bitget engages Mandiant. Elliptic and TRM Labs publish first findings on possible North Korean links.

### 2026-09-28 — Withdrawals begin to return
Bitcoin withdrawals resume, followed by ETH on September 29 and USDT on September 30.

### 2026-09-30 — Investigation reports published
The Mandiant and SlowMist reports are released.

### 2026-10-02 — Withdrawals fully restored
All remaining assets, fiat and peer-to-peer trades reopen.

### 2026-11-26 — Most traced bitcoin mixed
Arkham's count of stolen bitcoin sent into CoinJoin rounds reaches 4,010.98 BTC.

### 2026-12-17 — Link to Binance laundering
Chainalysis reports that funds from the Bitget and Binance thefts were mixed together.

## Remediation & Mitigation

**What Bitget says it did.** The company isolated the affected systems, told the vendor and disabled the affected function. It reissued internal credentials, tightened access to sensitive systems, required multiple approvals for critical operations and strengthened independent withdrawal checks.

**General measures for organizations that hold digital assets.** With no product name or advisory published, there is no specific patch to recommend. The following are common good practice, not findings from the investigation:

- Block direct paths from security appliances and management platforms to wallet and signing servers.
- Send appliance logs to a separate system, and alert on new scripts, new web-accessible files and unexpected outbound connections.
- Keep database passwords out of environment variables; use a secrets manager with short-lived credentials.
- Check every withdrawal at the signing step against an independent record of customer requests.
- Make the emergency stop act on the wallet and signing layer, and test it on every supported chain.
- Alert on small, unexplained transfers from hot wallets, and cap wallet balances and outflow per period.

## Sources & References

- [Bitget: [SECURITY NOTICE] Bitget exchange hot wallets Incident — September 24, 2026](https://www.bitget.com/support/articles/12560603896024) — Bitget, 2026-09-24
- [Bitget: Bitget Hack Explained: Timeline, Impact and Security Response](https://www.bitget.com/academy/bitget-security-incident-what-happened-timeline-impact-response) — Bitget, 2026-09-27
- [Bitget: Bitget Security Incident (September 2026): Hack Timeline, Impact, and Latest Official Updates](https://www.bitget.com/campaigns/bitget-security-incident-2026) — Bitget, 2026-10-13
- [Mandiant: Incident Response Status Report (Bitget)](https://img.bgstatic.com/multiLang/events/MFR26-1029_Status_Update_Bitget_0930.pdf) — Mandiant, 2026-09-28
- [Elliptic: Bitget attack pushes suspected North Korea crypto heists over $1 billion in 2026](https://www.elliptic.co/insights/bitget-attack-pushes-suspected-north-korea-crypto-heists-over-1-billion-in-2026/) — Elliptic, 2026-09-25
- [TRM Labs: Bitget Loses USD 351.6 Million in Hot Wallet Breach in Likely North Korea Attack](https://www.trmlabs.com/resources/blog/bitget-loses-usd-3516-million-in-hot-wallet-breach-in-likely-north-korea-attack) — TRM Labs, 2026-09-25
- [TRM Labs: North Korea Has Stolen USD 12.8 Billion in Crypto, USD 7.4 Billion of It in 2026](https://www.trmlabs.com/resources/blog/north-korea-has-stolen-usd-128-billion-in-crypto-usd-74-billion-of-it-in-2026) — TRM Labs, 2026-10-30
- [Chainalysis: Crypto Theft Tops $10 Billion Amid Rising Nation-State and AI Threats](https://www.chainalysis.com/blog/2027-crypto-crime-report-stolen-funds/) — Chainalysis, 2026-12-17
- [BlockSec: Bitget's $387M Hack: Laundering Path, Freezes and Attribution](https://blocksec.com/blog/bitget-hack-laundering-fund-tracing) — BlockSec, 2026-09-30
- [Halborn: The Bitget Hack: a CISO's Technical Analysis](https://www.halborn.com/blog/post/bitget-hack-technical-analysis-september-2026) — Halborn, 2026-10-02
- [The Hacker News: Bitget Says Attacker Exploited Third-Party Security Product Flaw to Steal $388M](https://thehackernews.com/2026/09/bitget-says-attacker-exploited-third.html) — The Hacker News, 2026-09-28
- [BleepingComputer: Bitget hacked via zero-day in third-party security products](https://bleepingcomputer.com/news/security/bitget-hacked-via-zero-day-in-third-party-security-products) — BleepingComputer, 2026-09-30
- [The Hacker News: Bitget Confirms Third-Party Zero-Day Behind $387.5 Million Cryptocurrency Theft](https://thehackernews.com/2026/10/bitget-confirms-third-party-zero-day.html) — The Hacker News, 2026-10-01
- [The Crypto Times: Bitget Hack Update: Holdings Drop to $2.14M as CoinJoin Activity Continues](https://www.cryptotimes.io/2026/11/26/bitget-hack-update-holdings-drop-to-2-14m-as-coinjoin-activity-continues/) — The Crypto Times, 2026-11-26

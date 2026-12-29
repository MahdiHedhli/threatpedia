---
campaignId: "TP-CAMP-2022-0001"
title: "Lazarus Group Ronin Bridge Cryptocurrency Heist (2022)"
startDate: 2022-03-23
endDate: 2022-03-23
ongoing: false
attackType: "Cryptocurrency Theft via Validator Key Compromise"
severity: critical
sector: "Cryptocurrency / Decentralized Finance"
geography: "Global — Ronin Network (Sky Mavis)"
threatActor: "Lazarus Group"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel-automation"
generatedDate: 2026-05-08
cves: []
relatedIncidents: []
tags:
  - "lazarus-group"
  - "north-korea"
  - "ronin-network"
  - "axie-infinity"
  - "cryptocurrency"
  - "defi"
  - "ofac"
  - "bridge-exploit"
sources:
  - url: "https://ofac.treasury.gov/recent-actions/20220414"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-04-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy0768"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-05-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://home.treasury.gov/news/press-releases/jy0916"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2022-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc"
    publisher: "U.S. Department of the Treasury"
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://roninchain.com/blog/posts/back-to-building-ronin-security-breach-6513cc78a5edc1001b03c364"
    publisher: "Ronin"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-04-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blockworks.com/news/fbi-says-north-korea-behind-625m-ronin-hack"
    publisher: "Blockworks"
    publisherType: media
    reliability: R2
    publicationDate: "2022-04-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2022/04/15/us-officials-link-north-korean-lazarus-hackers-to-625m-axie-infinity-crypto-theft"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2022-04-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theblock.co/post/154590/axie-infinitys-ronin-ethereum-bridge-officially-reopens-following-hack"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2022-06-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theblock.co/post/156038/how-a-fake-job-offer-took-down-the-worlds-most-popular-crypto-game"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2022-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theblock.co/amp/post/299087/norwegian-government-freezes-returns-5-7-million-usd-connected-to-600-million-usd-ronin-hack"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2024-06-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.theblock.co/post/400732/from-hack-to-op-stack-ronin-to-migrate-from-gaming-sidechain-to-ethereum-layer-2-four-years-after-lazarus-attack"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/binance-freezes-stolen-axie-infinity-crypto-after-north-korean-hackers-move-funds/"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2022-04-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://crypto.news/ronin-l2-hard-fork-completes-as-gaming-chain-returns/"
    publisher: "crypto.news"
    publisherType: media
    reliability: R3
    publicationDate: "2026-05-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: probable
    evidence: "Sky Mavis says its staff faced constant spear-phishing and that one employee was compromised. The Block reported, from unnamed sources, that the lure was a fake job offer in a PDF file."
  - techniqueId: "T1552.004"
    techniqueName: "Private Keys"
    tactic: "Credential Access"
    attackVersion: "v19"
    confidence: probable
    evidence: "Sky Mavis says the attacker gained control of five of the nine validator private keys. It does not describe how the keys were taken."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Sky Mavis says 173,600 ETH and 25.5 million USDC were drained from the bridge in two transactions."
---

## Executive Summary

On March 23, 2022, attackers stole 173,600 ETH and 25.5 million USDC from the Ronin bridge, which moved funds between Ethereum and the network behind the game Axie Infinity. The U.S. Treasury valued the theft at almost $620 million and called it the largest virtual currency heist up to that point. Media reports use $625 million.

The attackers controlled five of the nine validators that approve withdrawals. Sky Mavis, which makes the game and built Ronin, says they got in by compromising one of its employees. The company noticed only six days later.

The FBI and the Treasury attributed the theft to North Korea's Lazarus Group in April 2022. The bridge reopened that June, and the operators said all users had been made whole. Only a small part of the stolen funds is publicly known to have been recovered.

## Technical Analysis

Any five of Ronin's nine validators could approve a withdrawal. Sky Mavis ran four of them, so one breach of its systems gave the attackers four of the five approvals they needed.

The fifth came from an old permission. In November 2021, the Axie DAO, a separate validator, let Sky Mavis sign transactions on its behalf. The arrangement ended in December 2021, but the access was never removed. The attackers used it to obtain the Axie DAO signature.

Sky Mavis says its employees face constant spear-phishing and that one of them, who has since left, was compromised. The Block later reported a more detailed account from two unnamed people. They said a senior engineer had been approached with a job at a company that did not exist, and that opening the offer, a PDF file, let spyware into Ronin's systems. Sky Mavis's own report does not mention a job offer.

With five signatures, the withdrawals looked valid to the bridge. Sky Mavis says it had no proper system for tracking large outflows, which is why the theft went unnoticed.

## Attack Chain

### Stage 1: Employee Compromise

The attackers compromised a Sky Mavis employee and used that access to reach the company's IT systems and its validators.

### Stage 2: Five Validators

They took control of Sky Mavis's four validators. They gained the fifth, the Axie DAO's, through access that should have been revoked months earlier.

### Stage 3: Two Withdrawals

On March 23, 2022, they withdrew the ETH and the USDC in two transactions.

### Stage 4: Laundering

The Treasury says the Blender.io mixer processed over $20.5 million of the proceeds, and that Tornado Cash was used to launder more than $455 million that Lazarus Group stole in what it called the largest known virtual currency heist.

## MITRE ATT&CK Mapping

### Initial Access

T1566 - Phishing: Sky Mavis says its staff faced constant spear-phishing and that one employee was compromised. The Block reported, from unnamed sources, that the lure was a fake job offer in a PDF file.

### Credential Access

T1552.004 - Private Keys: Sky Mavis says the attacker gained control of five of the nine validator private keys. It does not describe how the keys were taken.

### Impact

T1657 - Financial Theft: Sky Mavis says 173,600 ETH and 25.5 million USDC were drained from the bridge in two transactions.

## Timeline

### 2021-11 — Temporary Signing Permission

The Axie DAO let Sky Mavis sign on its behalf. The arrangement ended in December 2021, but the access stayed in place.

### 2022-03-23 — Theft

The attackers drained the bridge.

### 2022-03-29 — Discovery

Sky Mavis found the theft.

### 2022-04-14 — U.S. Attribution

The Treasury added an Ethereum address to its sanctions entry for Lazarus Group. The FBI named the group as responsible for the theft.

### 2022-04-22 — More Addresses and a Partial Freeze

The Treasury added three more Ethereum addresses to the Lazarus Group entry. Binance's chief executive said the exchange had recovered $5.8 million of the stolen funds, spread over more than 86 accounts.

### 2022-05-06 — Blender.io Sanctioned

The Treasury sanctioned the mixer and listed four more addresses that Lazarus Group had used to launder the proceeds.

### 2022-06-28 — Bridge Reopens

The bridge returned after two external audits and one internal audit. A new safeguard stops suspiciously large withdrawals.

### 2022-08-08 — Tornado Cash Sanctioned

The Treasury sanctioned Tornado Cash. It lifted those sanctions on March 21, 2025.

### 2022-09 — U.S. Recovery

U.S. law enforcement and the analysis firm Chainalysis recovered $30 million.

### 2024-06-07 — Norway Returns Funds

The Block reported that Norway's economic crime authority, Økokrim, had returned $5.7 million to Sky Mavis. Law enforcement had frozen about $40 million more, with no date for its return.

### 2026-05-12 — Ronin Changes Its Design

Ronin stopped running as an independent sidechain and became an Ethereum Layer 2 network.

## Remediation & Mitigation

After the theft, Sky Mavis raised the number of validators from nine to 11, with plans for more. It also set a goal of trusting no user or system by default and offered rewards of up to $1 million for reported flaws.

For anyone who runs a bridge or another system that needs several approvals:

- Spread the keys among independent parties. A five-of-nine rule offers little protection if one company holds four.
- Remove temporary permissions when their purpose ends, and review them regularly.
- Alert on large withdrawals, and delay or stop those over a set limit.
- Keep signing keys away from the computers staff use for email and job offers.

Exchanges and other crypto businesses should screen against the current U.S. sanctions list. The address added on April 14, 2022, is `0x098B716B8Aaf21512996dC57EB0615e2383E2f96`; others followed on April 22 and May 6. Do not rely on old lists: Tornado Cash has since been removed.

Correction, 2026-12-24: until this date the page said that the method used to obtain the keys was not known, although Sky Mavis had published its account in April 2022. It also cited a Justice Department announcement that could not be found. That claim has been removed.

## Sources & References

- [U.S. Department of the Treasury: North Korea Designation Update](https://ofac.treasury.gov/recent-actions/20220414) — U.S. Department of the Treasury, 2022-04-14
- [U.S. Department of the Treasury: U.S. Treasury Issues First-Ever Sanctions on a Virtual Currency Mixer, Targets DPRK Cyber Threats](https://home.treasury.gov/news/press-releases/jy0768) — U.S. Department of the Treasury, 2022-05-06
- [U.S. Department of the Treasury: U.S. Treasury Sanctions Notorious Virtual Currency Mixer Tornado Cash](https://home.treasury.gov/news/press-releases/jy0916) — U.S. Department of the Treasury, 2022-08-08
- [U.S. Department of the Treasury: Tornado Cash Delisting](https://content.govdelivery.com/accounts/USTREAS/bulletins/3d80cdc) — U.S. Department of the Treasury, 2025-03-21
- [Ronin: Back to Building: Ronin Security Breach Postmortem](https://roninchain.com/blog/posts/back-to-building-ronin-security-breach-6513cc78a5edc1001b03c364) — Ronin, 2022-04-27
- [Blockworks: North Korean Hackers Responsible for Last Month's Ronin Theft, FBI Confirms](https://blockworks.com/news/fbi-says-north-korea-behind-625m-ronin-hack) — Blockworks, 2022-04-18
- [TechCrunch: US officials link North Korean Lazarus hackers to $625M Axie Infinity crypto theft](https://techcrunch.com/2022/04/15/us-officials-link-north-korean-lazarus-hackers-to-625m-axie-infinity-crypto-theft) — TechCrunch, 2022-04-15
- [The Block: Axie Infinity's Ronin Ethereum bridge officially reopens following hack](https://www.theblock.co/post/154590/axie-infinitys-ronin-ethereum-bridge-officially-reopens-following-hack) — The Block, 2022-06-28
- [The Block: How a fake job offer took down the world’s most popular crypto game](https://www.theblock.co/post/156038/how-a-fake-job-offer-took-down-the-worlds-most-popular-crypto-game) — The Block, 2022-07-06
- [The Block: Norwegian government freezes and returns $5.7 million connected to Ronin hack](https://www.theblock.co/amp/post/299087/norwegian-government-freezes-returns-5-7-million-usd-connected-to-600-million-usd-ronin-hack) — The Block, 2024-06-07
- [The Block: From hack to OP Stack: Ronin to migrate from gaming sidechain to Ethereum Layer 2 four years after Lazarus attack](https://www.theblock.co/post/400732/from-hack-to-op-stack-ronin-to-migrate-from-gaming-sidechain-to-ethereum-layer-2-four-years-after-lazarus-attack) — The Block, 2026-05-11
- [The Record: Binance freezes stolen Axie Infinity crypto after North Korean hackers move funds](https://therecord.media/binance-freezes-stolen-axie-infinity-crypto-after-north-korean-hackers-move-funds/) — The Record, 2022-04-22
- [crypto.news: Ronin L2 hard fork completes as gaming chain returns](https://crypto.news/ronin-l2-hard-fork-completes-as-gaming-chain-returns/) — crypto.news, 2026-05-12

---
eventId: "TP-2026-0385"
title: "Binance Hot Wallet Theft of About $6.3 Billion"
date: 2026-10-29
attackType: "Financial"
severity: critical
sector: "Financial Services"
geography: "Global"
threatActor: "TraderTraitor (DPRK)"
attributionConfidence: A1
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-23
cves: []
relatedSlugs:
  - "lazarus-group"
  - "drift-protocol-dprk-exploit-2026"
  - "thorchain-gg20-vault-exploit-2026"
tags:
  - "cryptocurrency"
  - "binance"
  - "tradertraitor"
  - "north-korea"
  - "hot-wallet"
  - "social-engineering"
  - "fake-recruiter"
  - "eip-7702"
sources:
  - url: "https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack"
    publisher: "FBI"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-31"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.justice.gov/opa/pr/united-states-files-action-recover-more-1-billion-cryptocurrency-assets-stolen-north-korean"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.ic3.gov/PSA/2026/PSA261217"
    publisher: "FBI Internet Crime Complaint Center"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.binance.com/en/support/announcement/detail/d3306d9dca5243548c813b605e1d1751"
    publisher: "Binance"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.binance.com/en/blog/community/3229153443759566763"
    publisher: "Binance"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.binance.com/en/blog/security/577230787767302989"
    publisher: "Binance"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.elliptic.co/insights/binance-largest-hack-in-history/"
    publisher: "Elliptic"
    publisherType: research
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.elliptic.co/insights/how-north-korea-is-laundering-the-6-4-billion-stolen-from-binance/"
    publisher: "Elliptic"
    publisherType: research
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.securityweek.com/rigged-coding-assignment-abused-ai-tool-opened-path-to-6-billion-binance-heist/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.csoonline.com/article/4245354/binance-heist-is-stark-example-of-ai-governance-gaps-and-basic-security-failures.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-05"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.coindesk.com/business/2026/12/02/binance-ceo-teng-apologizes-for-usd6-3-billion-north-korea-hack-leaves-safety-fund-timeline-open"
    publisher: "CoinDesk"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-02"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.koreajoongangdaily.com/world/binance-claws-back-first-slice-of-63-billion-it-lost-in-north-korean-heistnbsp/13004718"
    publisher: "Korea JoongAng Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-03"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/19/the-mystery-firm-behind-a-record-us63bil-heist-at-binance"
    publisher: "The Star (Bloomberg)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-19"
    accessDate: "2026-12-23"
    archived: false
  - url: "https://beincrypto.com/arbitrum-breaks-crypto-rule-binance-hack-recovery/"
    publisher: "BeInCrypto"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-21"
    accessDate: "2026-12-23"
    archived: false
mitreMappings:
  - techniqueId: "T1566.003"
    techniqueName: "Spearphishing via Service"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Binance says an engineer was approached on a job platform by a fake project director and taken through two staged interviews."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Binance says the engineer ran an interview assignment containing a malicious code repository on a work computer."
  - techniqueId: "T1554"
    techniqueName: "Compromise Host Software Binary"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "Binance says a script from the assignment replaced a legitimate pyenv component with a malicious version."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: probable
    evidence: "Binance says credentials stolen from one wallet engineer were used on 29 October to reach another engineer's computer."
  - techniqueId: "T1610"
    techniqueName: "Deploy Container"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Binance says the attacker deployed a container and started a malicious script shortly before the transfers."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Binance, the FBI and the Justice Department all describe the theft of more than $6 billion in virtual assets."
---

## Summary

On October 29, 2026, attackers moved about $6.3 billion in cryptocurrency out of hot wallets belonging to Binance. Transfers began at about 20:05 UTC and the last one settled at 23:56 UTC. TRM Labs says most of the money left in about 20 minutes.

Binance's initial report, published on November 3, describes a months-long effort against engineers who worked on its wallet infrastructure. One engineer ran a malicious coding assignment during a fake job interview. The attackers then used an internal AI tool to reach two other engineers and gained unauthorized access to the internal service that signs wallet transactions. In its October 30 update, Binance said it had found no evidence that wallet private keys were leaked.

The FBI attributed the theft to North Korea on October 31 and calls the activity TraderTraitor. About $2.85 billion was frozen, according to both Binance and Elliptic. Binance says it covered the loss with company funds and fully lifted its withdrawal suspension on November 26.

## Technical Analysis

The attackers did not need to steal keys. According to Binance, they reached an internal wallet signing service and used it to start transactions outside the normal withdrawal process. Elliptic and TRM Labs read the blockchain evidence the same way: Binance's own systems produced valid signatures for transfers the company had not approved.

Two methods were used once that access existed. On several networks, including XRP Ledger, Solana, Optimism and Bitcoin, hot wallets simply sent funds to attacker addresses. On Ethereum, the attackers abused EIP-7702, a feature that lets an ordinary account delegate control to a smart contract. Elliptic found that a single transaction at 20:20 UTC carried 50 signed authorizations and handed an attacker contract control over the wallet labeled Binance 14. The main outflow of USDT on Ethereum followed four minutes later.

The delegation also slowed containment. Suspending withdrawals did not stop it, because the authorization was already recorded on-chain. The wallet used multi-party computation, so Binance says there was no single private key with which to revoke the delegation at once. It cleared the delegation at 00:10 UTC on October 30.

Binance describes its findings as initial and subject to outside review, and says some technical details will stay confidential. Several points remain open:

- Binance's report does not explain how the internal AI tool was used to take control of other engineers' systems. Bloomberg reported on December 19, citing a person close to Binance, that the attackers sent targeted updates of the tool to two wallet-team employees, who downloaded them.
- Binance calls the malware on the second engineer's computer a zero-day that its endpoint protection missed, but has not published its name or details.
- Binance did not answer CSO Online's questions about why the stolen deployment token was not short-lived and whether the signing service authenticated the container.

## Attack Chain

The stages follow Binance's report of November 3, which labels the three engineers A, B and C. It replaced the company's early account: on October 30 Binance said its first findings had pointed to a compromised laptop, but that more points of breach had since been found.

### Stage 1: First engineer exposed

In June 2026, Engineer A searched for an AI coding tool and installed a tampered Homebrew package. Binance detected this, replaced the device and changed the engineer's credentials. SecurityWeek and CSO Online, summarizing the report, say the attackers had by then learned about the wallet team.

### Stage 2: Fake recruitment

In September 2026, someone posing as a project director contacted Engineer B on a job platform. Two interviews followed: a video call with a fake HR representative, then one held in a chat app with the supposed chief executive of a fictitious company. Near the end of the second, the engineer was told to download and run an assignment on a work computer. It contained a malicious repository that replaced a legitimate developer-tool component.

### Stage 3: Spread through an internal AI tool

On October 20, the attackers used Engineer B's computer and an internal AI tool to gain control over Engineers A and C. A token with permission to deploy containers was held on Engineer A's machine.

### Stage 4: Access to the signing service

Between 17:15 and 19:56 on October 29, the attackers used credentials stolen from Engineer A to log on to Engineer C's computer, deployed a container and started a malicious script. This gave them the use of the signing service. Binance's report does not state a time zone for that window; it marks its other times as UTC.

### Stage 5: Theft

Five hot wallets sent 233.46 million XRP to an attacker address between 20:05 and 20:09 UTC. Transfers on other networks and the Ethereum delegation followed. The final transfer, of 2,961.9 ETH, settled at 23:56 UTC.

### Stage 6: Laundering

The FBI says the assets were converted mainly into Ether. Elliptic traced the funds through decentralized exchanges, lending services and cross-chain swaps, with much of the later flow ending in bitcoin and then in CoinJoin mixing transactions.

## Impact Assessment

Published totals differ because each organization counts and prices the assets in its own way.

| Source | Amount stolen | Blockchains |
| --- | --- | --- |
| Binance (November 3) | About $6.34 billion | No total given |
| TRM Labs | $6.36 billion | 10 |
| Elliptic | $6.43 billion | 11 |
| FBI | More than $6 billion | No total given |

Elliptic's figure leaves out $169 million that left Binance after withdrawals were suspended and that appears to be the company's own money. By its count, $3.80 billion was taken on Ethereum, and the thieves also took 18,270 BTC and 612.7 million USDT on Tron. Elliptic calls it the largest theft in history, more than four times the $1.46 billion taken from Bybit in 2025. TRM Labs says it makes up about 70 percent of the nearly $9 billion stolen in cryptocurrency hacks in 2026.

**Frozen and seized funds.** Binance first spoke of about $3 billion, then reported about $2.85 billion on November 3. Elliptic also gives $2.85 billion, about 44 percent of its total, nearly all of it stablecoins that issuers can block. The Justice Department says the United States has helped freeze, seize or return more than $2.9 billion. On November 23 it filed a civil claim to forfeit over $1.1 billion in USDC. Frozen money is not the same as money returned, and Binance's December 14 summary gives no recovered amount. Two returns have been reported: about $27.8 million in the USD1 stablecoin in early December, and 8,426 ETH and 74.56 million ARB, worth $20.51 million, that Arbitrum had frozen and sent back on December 21.

**Funds still with the thieves.** As of December 14, Elliptic counted more than 27,000 wallets on at least 16 blockchains used in the laundering. The 18,270 BTC taken directly from Binance had not moved since it was split across 19 addresses. At least 14,330 BTC bought with other stolen assets had gone into CoinJoins. Elliptic says the vast majority of the stolen funds has not yet been cashed out.

**Customers and operations.** Binance suspended withdrawals and reopened them in phases from November 1, beginning with bitcoin according to Elliptic. Deposits stayed open. The company says it covered the whole loss from part of its SAFU emergency fund, part of its futures insurance fund and its corporate treasury, and completed that coverage on November 12. CoinDesk reported on December 2 that SAFU held $500 million, half its $1 billion target, with no date set for refilling it.

## Attribution

The FBI states that North Korea was responsible and uses the name TraderTraitor for the activity. The Justice Department's forfeiture announcement also says North Korean actors carried out the theft. TRM Labs and Elliptic each pointed to TraderTraitor before the FBI did, based on blockchain evidence and similarities to earlier thefts. Binance cites the FBI's finding and says its own investigation continues. North Korea has rejected the accusation.

On December 17 the FBI warned that TraderTraitor had run a fictitious company, CITA Lab, from at least late July 2026 to trick DevOps staff at cryptocurrency firms into running malicious code tests. The notice does not mention Binance. Bloomberg reported on December 19 that a Binance spokesperson confirmed the company's own investigation had identified CITA Lab as the firm used to target its engineer. The FBI notices cited here do not make that connection.

## Timeline

All times are UTC, except that Binance gives no time zone for the 17:15 to 19:56 window on October 29.

### 2026-06 — First engineer exposed
A wallet engineer installs a tampered Homebrew package. Binance replaces the device and changes credentials.

### 2026-09 — Fake interviews
A second engineer runs a malicious assignment on a work computer during a staged hiring process.

### 2026-10-20 — Two more engineers reached
The attackers use an internal AI tool to gain control over two wallet engineers.

### 2026-10-29 — Theft
The attackers deploy a container between 17:15 and 19:56. Transfers start at about 20:05 and the last settles at 23:56.

### 2026-10-30 — Containment and first statements
Binance clears the Ethereum delegation at 00:10. With withdrawals suspended, it says it will absorb the loss.

### 2026-10-31 — FBI attribution
The FBI names North Korea and publishes addresses for exchanges and other services to block.

### 2026-11-03 — Initial report
Binance publishes its account of the intrusion.

### 2026-11-12 — Loss covered
Binance says it has completed coverage of the affected assets and takes a new proof-of-reserves snapshot.

### 2026-11-18 — Court order in Abu Dhabi
Binance announces an order from the Abu Dhabi Global Market Courts to support asset recovery.

### 2026-11-23 — Forfeiture claim and outside reviews
The Justice Department files to forfeit over $1.1 billion in USDC. Binance engages Mandiant, SlowMist and Verichains for independent reviews.

### 2026-11-26 — Suspension lifted
Binance says the withdrawal suspension linked to the incident has been fully lifted.

### 2026-12-14 — Status update
Binance publishes a summary of its response. It reports no results from the three outside reviews.

### 2026-12-17 — FBI notice on CITA Lab
The FBI describes a TraderTraitor front company that targeted DevOps staff. Two days later, Bloomberg reports Binance's confirmation that the same firm was used against its engineer.

### 2026-12-21 — Arbitrum returns frozen assets
Ether and ARB worth $20.51 million, frozen since October 29, are transferred back to Binance.

## Remediation & Mitigation

**What Binance says it did.** The company rebuilt the affected wallet system and the internal AI tool with its access controls. It replaced the affected devices, retired the engineers' credentials and tokens, scanned all employee devices, and strengthened behavioral detection and wallet-service risk controls.

**What the FBI recommends.** For cryptocurrency businesses, exchanges, bridges and node operators, the October alert asks them to block transactions with, or derived from, the listed addresses. Its December notice on fake recruiters advises companies to:

- Ban downloading or running code for outside hiring processes on company devices.
- Verify recruiters through independent channels, not contact details the recruiter supplies.
- Run endpoint detection and response tools on devices that reach company networks.
- Train staff on fake recruitment and require quick reporting of suspicious approaches.

**General measures for organizations that hold digital assets.** These are common good practice, not findings from the investigation:

- Make the signing service check each request against an approved withdrawal record, destination and amount, instead of trusting any caller inside the network.
- Require separate approval for account delegations and other unusual transaction types.
- Set limits on hot-wallet balances and on outflow per time period, with an automatic stop that covers every network.
- Keep deployment tokens short-lived and tied to a device, and require a second person for production wallet deployments.
- Treat internal AI tools as privileged identities: limit what they can reach and log their actions.
- Rehearse how to revoke on-chain permissions.

## Sources & References

- [FBI: North Korea Responsible for $6 Billion+ Binance Attack](https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack) — FBI, 2026-10-31
- [U.S. Department of Justice: United States Files Action to Recover More Than $1 Billion in Cryptocurrency Assets](https://www.justice.gov/opa/pr/united-states-files-action-recover-more-1-billion-cryptocurrency-assets-stolen-north-korean) — U.S. Department of Justice, 2026-11-23
- [FBI Internet Crime Complaint Center: North Korean TraderTraitor Operated Fictitious Company "CITA Lab"](https://www.ic3.gov/PSA/2026/PSA261217) — FBI Internet Crime Complaint Center, 2026-12-17
- [Binance: Security Incident Update #2 (2026-10-30)](https://www.binance.com/en/support/announcement/detail/d3306d9dca5243548c813b605e1d1751) — Binance, 2026-10-30
- [Binance: 29 October 2026 Binance Security Incident: Initial Findings and Response Update](https://www.binance.com/en/blog/community/3229153443759566763) — Binance, 2026-11-03
- [Binance: Binance Security Incident on October 29, 2026: Asset Coverage Completed and What's Been Done](https://www.binance.com/en/blog/security/577230787767302989) — Binance, 2026-12-14
- [Elliptic: The largest theft in history: North Korea behind the $6.4 billion Binance hack](https://www.elliptic.co/insights/binance-largest-hack-in-history/) — Elliptic, 2026-10-30
- [Elliptic: How North Korea is laundering the $6.4 billion stolen from Binance](https://www.elliptic.co/insights/how-north-korea-is-laundering-the-6-4-billion-stolen-from-binance/) — Elliptic, 2026-11-03
- [TRM Labs: A record year for crypto hacks with nearly USD 9 billion stolen](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen) — TRM Labs, 2026-12-14
- [SecurityWeek: Rigged Coding Assignment, Abused AI Tool Opened Path to $6 Billion Binance Heist](https://www.securityweek.com/rigged-coding-assignment-abused-ai-tool-opened-path-to-6-billion-binance-heist/) — SecurityWeek, 2026-11-04
- [CSO Online: Binance heist is stark example of AI governance gaps and basic security failures](https://www.csoonline.com/article/4245354/binance-heist-is-stark-example-of-ai-governance-gaps-and-basic-security-failures.html) — CSO Online, 2026-11-05
- [CoinDesk: Richard Teng apologizes for $6.3 billion Binance breach as safety fund sits half full](https://www.coindesk.com/business/2026/12/02/binance-ceo-teng-apologizes-for-usd6-3-billion-north-korea-hack-leaves-safety-fund-timeline-open) — CoinDesk, 2026-12-02
- [Korea JoongAng Daily: Binance claws back first slice of $6.3 billion it lost in North Korean heist](https://www.koreajoongangdaily.com/world/binance-claws-back-first-slice-of-63-billion-it-lost-in-north-korean-heistnbsp/13004718) — Korea JoongAng Daily, 2026-12-03
- [The Star (Bloomberg): The mystery firm behind a record US$6.3bil heist at Binance](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/19/the-mystery-firm-behind-a-record-us63bil-heist-at-binance) — The Star (Bloomberg), 2026-12-19
- [BeInCrypto: Arbitrum Breaks Crypto's Sacred Rule Again to Recover Binance Funds](https://beincrypto.com/arbitrum-breaks-crypto-rule-binance-hack-recovery/) — BeInCrypto, 2026-12-21

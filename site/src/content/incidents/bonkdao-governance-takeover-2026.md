---
eventId: "TP-2026-0508"
title: "BonkDAO Treasury Governance Takeover, July 2026"
date: 2026-07-06
attackType: "Financial"
severity: high
sector: "Cryptocurrency"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "tectonic-exploit-cronos-rollback-2026"
tags:
  - "bonkdao"
  - "bonk"
  - "solana"
  - "realms"
  - "dao"
  - "governance-attack"
  - "treasury"
  - "cryptocurrency"
sources:
  - url: "https://www.quillaudits.com/blog/hack-analysis/bonk-dao-governance-takeover-exploit"
    publisher: "QuillAudits"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dangelolegal.com/legal-insights/code-is-not-law-what-the-20-million-bonk-dao-governance-attack-means-for-crypto-daos"
    publisher: "D'Angelo Legal"
    publisherType: community
    reliability: R3
    publicationDate: "2026-07-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/attackers-vote-themselves-20-million-bonk-crypto"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.theblock.co/news/ecosystems/2026-07-06-bonkdao-loses-20-million-following-malicious-governance-proposal-attack-407343"
    publisher: "The Block"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.coindesk.com/markets/2026/07/07/bonk-faces-usd20-million-treasury-drain-after-attacker-spends-usd4-million-to-pass-malicious-proposal"
    publisher: "CoinDesk"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cryptopotato.com/was-it-a-hack-or-governance-bonks-21m-treasury-vote-divides-crypto/"
    publisher: "CryptoPotato"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://rekt.news/bonkdao-rekt"
    publisher: "Rekt News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://panews.io/articles/019fdbc1-12b1-76a5-8ae3-91e129038ca5"
    publisher: "PANews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kucoin.com/news/flash/bonkdao-security-incident-resolved-bonk-ecosystem-continues-normal-operations"
    publisher: "KuCoin News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://zipmex.com/blog/bonk-weekly-2026-09-07/"
    publisher: "Zipmex"
    publisherType: vendor
    reliability: R3
    publicationDate: "2026-09-07"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "BonkDAO says a malicious proposal moved about $20 million in BONK out of its treasury and that it notified law enforcement; some commentators argue the transfer was a valid vote rather than a theft."
---

## Summary

On July 6, 2026, a vote among holders of the BONK token sent about $20 million from the BonkDAO treasury to a wallet chosen by the person who proposed it. BonkDAO is the community body that manages funds for BONK, a cryptocurrency on the Solana blockchain. A DAO, or decentralized autonomous organization, makes decisions by token vote and lets software carry them out.

Nobody broke into a system or stole a key. According to CoinDesk, someone spent about $4.4 million to buy a little over 1% of all BONK, which was enough to meet the minimum vote. The proposal then passed almost unopposed and paid out at once.

Whether this was an attack is disputed. BonkDAO calls it a malicious proposal and says it reported the matter to law enforcement. Others say that a buyer used the voting rules exactly as they were written. No charge or court ruling on that question was found as of December 25, 2026, and the person behind the proposal has not been publicly named.

## Technical Analysis

BonkDAO ran its votes on Realms, a governance platform on Solana. The proposal was numbered BIP #76 and titled "Sowellian BonkDAO." CoinDesk says it promised to rebuild the project and said that "yes" voters would be eligible for tokens. It also contained an instruction to transfer 4.43 trillion BONK. Rekt News reports that the promised rewards never appeared.

QuillAudits, a company that reviews smart contracts, found no software bug. It points to the settings that governed the treasury:

| Setting | Value at the time | Effect |
|---|---|---|
| Minimum "yes" vote | 1% of supply, about 879.95 billion BONK | One buyer could reach it alone |
| Delay before execution | Zero seconds | No time to object or block the transfer |
| Tokens needed to propose | 100 million BONK | A low bar for a proposal that could move the treasury |
| Second approval for transfers | None | A passed vote was sufficient |

The central problem was cost. Meeting the minimum took about $4.4 million, while the treasury it unlocked was worth several times that. The buyer also still owned those tokens after the vote and could sell them.

Sources value the transfer differently: about $19.3 million (Rekt News), about $20 million (BonkDAO), and about $21.2 million (QuillAudits). The number of tokens is the same in each account.

## Attack Chain

The stages below describe what the blockchain record shows, as reported by CoinDesk, QuillAudits, and Rekt News. They do not settle whether the steps were lawful.

### Stage 1: Submit the Proposal

On June 30 an anonymous wallet submitted BIP #76 with the transfer instruction inside.

### Stage 2: Buy the Votes

On July 4 and 5 a separate wallet gathered about 882 billion BONK. CoinDesk says it bought on Bybit and Binance and may have borrowed some on lending platforms. Rekt News says part was borrowed through marginfi.

### Stage 3: Pass the Vote

Voting closed at 09:42 UTC on July 6, with 882.38 billion BONK in favor and 0.71 billion against. The margin over the minimum was about 0.3%. Seven wallets voted, and more than 18,000 members did not. One wallet cast 99.87% of the "yes" votes.

### Stage 4: Execute the Transfer

The treasury paid out in the same transaction that closed the vote.

### Stage 5: Sell and Move

Just over an hour later, the buyer began selling about $5.3 million of the BONK acquired for the vote. About nine hours after the transfer, roughly $188,000 went to an exchange and about $19 million went to a new wallet that needs several signatures. Chainalysis tied that wallet to a newly created DAO.

## Impact Assessment

**The treasury.** About 4.43 trillion BONK left community control. The Record reported that BonkDAO had held around 15% of the available supply.

**Recovery.** Accounts conflict here too. PANews wrote on August 7 that there had been no notice of large sums being frozen or returned. On August 12, KuCoin News republished a report from the outlet MetaEra, which attributed several claims to the BONK team: part of the funds had been frozen with help from a major exchange, a suspect had been identified, and the governance weakness had been closed. The report gave no amount, name, or technical detail, and no second source for those claims was found. A Zipmex summary last updated on October 25 found no public confirmation of frozen or recovered funds.

**What was sold.** Accounts conflict. PANews says that the tokens went to exchanges in several batches, that the last was deposited on July 20, and that the total raised was about $13.58 million. QuillAudits, in a page last updated on September 8, says the BONK was still held in a second wallet.

**The token and its holders.** BONK fell 7% in the first 24 hours, by CoinDesk's figures. Upbit, a large South Korean exchange, suspended deposits and withdrawals the same day. On August 7 it announced that it would drop the token, citing security incidents and a failure by the operators to disclose key matters. Trading there ended on September 7, and withdrawals were open until October 7.

## Attribution

The person or people behind the proposal are unknown. QuillAudits says ownership of the wallets is unconfirmed. BonkDAO said it had identified exchange wallets used to buy BONK before the vote, but it named no one. The August report republished by KuCoin News says a suspect has been identified, also without a name. Some online researchers have linked wallets to known figures. Those claims are unproven and are not repeated here.

### The Case That It Was an Attack

- **BonkDAO** describes itself as the target of a malicious proposal. It said it had contacted law enforcement and was working with exchanges, bridge operators, and the Solana Foundation.
- **A former Ripple chief technology officer** argued, according to CryptoPotato, that using voting control over a shared treasury for personal gain could be fraud. In this view, people who govern a common fund owe a duty to the others.
- **Carlo D'Angelo**, a lawyer who wrote about the case, argues that splitting a taking into technically valid transactions does not protect it from the law.
- **CoinDesk** wrote that each step was a legitimate transaction but that together they amounted to a theft.

### The Case That It Was a Permitted Vote

- **An adviser to World Liberty Financial** told followers that someone had legitimately bought tokens and won a vote with almost no opposition. The adviser questioned why the police were involved.
- **Some blockchain observers** cited by CoinDesk said the buyer used a weak design and did not break into anything.
- **PANews** wrote that the process complied fully with BonkDAO's rules at the time. It added that courts may treat a passed vote as a valid internal decision.
- **Rekt News** wrote that BonkDAO was outvoted, not robbed.

### Where the Law Stands

No source reviewed reports a ruling on this vote. D'Angelo points to the closest US case, that of Avraham Eisenberg, who took about $110 million from Mango Markets. A jury convicted him in 2024. In May 2025 a judge threw out the commodities convictions and acquitted him of wire fraud. Prosecutors appealed, and D'Angelo described that appeal as still pending in July 2026.

## Timeline

### 2026-06-30 — Proposal Submitted

BIP #76 is posted on Realms.

### 2026-07-04 — Token Buying Begins

A separate wallet collects slightly more than 1% of the BONK supply over two days.

### 2026-07-06 — Vote Passes and Treasury Pays Out

Voting closes at 09:42 UTC and the transfer runs immediately. Rekt News says BonkDAO's first public statement came about eight hours later. Upbit suspends BONK deposits and withdrawals.

### 2026-07-07 — Funds Traced to a New DAO

Chainalysis says most of the BONK sits in a wallet controlled by a newly created DAO.

### 2026-07-13 — BonkDAO Update

The project says related wallets have been flagged and are being watched.

### 2026-07-23 — Recovery Still Under Way

BonkDAO says its efforts to recover the funds continue.

### 2026-08-07 — Upbit Announces Delisting

The exchange sets September 7 as the last day of BONK trading.

### 2026-08-12 — Partial Freeze Claimed

A report republished by KuCoin News says some funds were frozen and a suspect identified.

### 2026-10-25 — No Recovery Confirmed

A Zipmex update finds no public confirmation that funds were frozen or returned.

## Remediation & Mitigation

The August 12 report says the governance weakness has been closed but does not say how. No source reviewed describes new voting rules adopted by BonkDAO after July 6.

**For DAOs that hold a treasury.** The first four points follow QuillAudits's recommendations. The rest are general advice.

- Compare the cost of buying a winning vote with the value the vote can unlock. Raise the minimum if buying votes is cheaper.
- Add a delay of 24 to 72 hours between a passed vote and any treasury transfer.
- Require a second approval, such as a council or guardian signature, above a set amount.
- Flag any proposal that contains a treasury transfer as soon as it is submitted.
- Limit how much a single proposal can move.
- Count only tokens held before the proposal was posted, so that votes cannot be bought during the voting period.
- Watch for large purchases or loans of the voting token while a proposal is open.

**For token holders.** Read the instructions attached to a proposal as well as its description, and be wary of proposals that offer payment for a "yes" vote. Treat messages that promise refunds as likely fraud. This is general advice.

## Sources & References

- [QuillAudits: BonkDAO $21.2M Governance Takeover Exploit (Explained)](https://www.quillaudits.com/blog/hack-analysis/bonk-dao-governance-takeover-exploit) — QuillAudits, 2026-07-14
- [D'Angelo Legal: Code Is Not Law: What the $20 Million BONK DAO Governance Attack Means for Crypto DAOs](https://www.dangelolegal.com/legal-insights/code-is-not-law-what-the-20-million-bonk-dao-governance-attack-means-for-crypto-daos) — D'Angelo Legal, 2026-07-08
- [The Record: Attackers vote themselves $20 million in BONK cryptocurrency](https://therecord.media/attackers-vote-themselves-20-million-bonk-crypto) — The Record, 2026-07-06
- [The Block: BonkDAO loses $20 million following 'malicious governance proposal' attack](https://www.theblock.co/news/ecosystems/2026-07-06-bonkdao-loses-20-million-following-malicious-governance-proposal-attack-407343) — The Block, 2026-07-06
- [CoinDesk: BONK faces $20 million treasury drain after attacker spends $4 million to pass malicious proposal](https://www.coindesk.com/markets/2026/07/07/bonk-faces-usd20-million-treasury-drain-after-attacker-spends-usd4-million-to-pass-malicious-proposal) — CoinDesk, 2026-07-07
- [CryptoPotato: Was It a Hack or Governance? BONK's $21M Treasury Vote Divides Crypto](https://cryptopotato.com/was-it-a-hack-or-governance-bonks-21m-treasury-vote-divides-crypto/) — CryptoPotato, 2026-07-07
- [Rekt News: BonkDAO - Rekt](https://rekt.news/bonkdao-rekt) — Rekt News, 2026-07-10
- [PANews: After $20 Million "Legal" Daylight Robbery, BONK Completely Abandoned by Upbit](https://panews.io/articles/019fdbc1-12b1-76a5-8ae3-91e129038ca5) — PANews, 2026-08-07
- [KuCoin News: BonkDAO Security Incident Resolved; BONK Ecosystem Continues Normal Operations](https://www.kucoin.com/news/flash/bonkdao-security-incident-resolved-bonk-ecosystem-continues-normal-operations) — KuCoin News, 2026-08-12
- [Zipmex: BONK, week to September 7, 2026: a major Korean delisting takes effect two months after the $20M BonkDAO treasury drain](https://zipmex.com/blog/bonk-weekly-2026-09-07/) — Zipmex, 2026-09-07

---
eventId: "TP-2026-0541"
title: "Mercado Bitcoin Hot Wallet Theft and Customer Data Exposure"
date: 2026-11-02
attackType: "Financial"
severity: high
sector: "Financial Services"
geography: "Brazil"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "binance-hot-wallet-theft-2026"
  - "bitget-hot-wallet-theft-2026"
tags:
  - "cryptocurrency"
  - "mercado-bitcoin"
  - "brazil"
  - "hot-wallet"
  - "crypto-exchange"
  - "data-breach"
  - "personal-data"
sources:
  - url: "https://www.infomoney.com.br/onde-investir/mercado-bitcoin-sofre-ataque-hacker-dias-depois-da-binance/"
    publisher: "InfoMoney"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/mercado-bitcoin-brazil-cryptocurrency-heist"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.eset.com/blog/pt/casa/seguranca-digital/ataque-ao-mercado-bitcoin-o-que-se-sabe-sobre-o-incidente"
    publisher: "ESET"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bitquery.io/investigations/mercado-bitcoin-hack"
    publisher: "Bitquery"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://decrypt.co/382670/mercado-bitcoin-hack-contained-blockchain-data"
    publisher: "Decrypt"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ativovirtual.com.br/avnews/artigos/mercado-bitcoin-retoma-acesso-e-bloqueia-mais-de-33-dos-ativos-desviados"
    publisher: "AVNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.globalledger.io/research-investigations/mercado-bitcoin-hack"
    publisher: "Global Ledger"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cointelegraph.com.br/news/mercado-bitcoin-restores-trading-services-49m-hack"
    publisher: "Cointelegraph Brasil"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://exame.com/future-of-money/mercado-bitcoin-admite-que-dados-pessoais-e-financeiros-de-clientes-foram-hackeados/"
    publisher: "Exame"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securityleaders.com.br/mercado-bitcoin-confirma-vazamento-de-dados-apos-ataque-de-us-492-milhoes/"
    publisher: "Security Leaders"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.spacemoney.com.br/investimentos/criptomoedas/mercado-bitcoin-retoma-saques-apos-45-dias"
    publisher: "SpaceMoney"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mercado Bitcoin confirmed that digital assets were taken in the incident, and Bitquery traced transfers out of its wallets on 11 blockchains."
---

## Summary

On November 2, 2026, attackers took cryptocurrency from wallets run by Mercado Bitcoin, a Brazilian exchange that says it has about 4.5 million customers. The company said that morning that it had quickly identified and contained a security incident in one of its systems. It said customers had lost nothing and no data had leaked. It then suspended deposits and withdrawals.

Mercado Bitcoin's own estimate of the affected assets was about $38 million in the first days and about $36.3 million in a later FAQ. Blockchain analysis companies give higher totals, up to about $49 million. The company says it will cover the loss with its own money and that no customer will lose assets.

The statement about data did not hold. On the evening of December 9, the exchange began to tell customers by email that personal and financial data had been exposed too. It has not said how the attackers got in, and nobody has been publicly identified.

## Technical Analysis

The exchange says the attack hit its hot wallets, which are connected to the internet for daily business. It says its offline cold wallets, which hold most of the assets, were not affected.

Bitquery and Global Ledger both read the public blockchain records. They agree on the main points:

- Hot wallets on about ten blockchains were emptied between 06:24 and 06:50 UTC. Global Ledger also lists one earlier transfer, on the Base blockchain at 01:22 UTC, without explaining it.
- About six hours later the attackers began to empty Ethereum deposit addresses, the addresses that customers use to send funds to the exchange.
- The transfers carried valid signatures from the wallets themselves. That suggests access to the keys, or to a system that signs with them.

The deposit address transfers matter for two reasons. They continued for almost four hours after the company said the incident was contained. They also touched addresses assigned to customers, although only about $266,000 was taken this way from 36,042 addresses, according to Bitquery. The Record reported that several blockchain experts also disputed the claim that customer funds were not touched.

Bitquery stresses that blockchain data alone cannot prove how the attackers got this access. As of November 19, Global Ledger called the entry point unknown and said it could have been a device, a supplier or an insider.

## Attack Chain

### Stage 1: Unknown entry

The company has not explained how its systems were breached.

### Stage 2: Hot wallets emptied

In about 25 minutes, coins left the hot wallets on ten blockchains. Bitquery's largest totals were on Ethereum, at $29.72 million, and Bitcoin, at $8.30 million.

### Stage 3: Deposit addresses swept

From 12:27 UTC, small balances were pulled from customer deposit addresses on Ethereum. This stopped at about 16:50 UTC.

### Stage 4: Conversion

The attackers sold many smaller tokens for Ether and moved funds between blockchains with swap and bridge services. As of November 15, Global Ledger said linked wallets still held about $25 million. About 106 Bitcoin had not moved.

## Impact Assessment

### Loss estimates

The figures differ by source and date.

| Source | Figure | Date |
| --- | --- | --- |
| Mercado Bitcoin | About $38 million | Reported November 4 |
| Mercado Bitcoin, FAQ | About $36.3 million | Reported November 5 and December 17 |
| Hypernative | More than $40 million | First estimate, reported November 9 |
| Unnamed security companies, cited by The Record | More than $46 million | November 2 |
| Bitquery | $48.6 million on 11 blockchains | November 5 |
| Global Ledger | About $49 million | November 19 |
| Chainalysis, cited by SpaceMoney | About $49 million | Reported December 17 |

Bitquery's total falls to $47.4 million without one thinly traded token. The company has not explained how it reached its figure.

### Frozen funds

The company reported $11.2 million blocked at first and $16 million by November 6. It described that as more than 33 percent of what was taken. The two analysis firms counted about $11.8 million frozen by token issuers, mainly Tether, Circle and Paxos. Frozen tokens still have to be released or reissued before they return to the exchange.

### Customer data

In the notice, reported on December 10, Mercado Bitcoin said the exposed data varies by customer. It can include:

- Name, tax number, date of birth, email, phone and address
- For some, mother's name, bank details, declared finances, transaction records and wallet addresses
- For some, copies of identity documents and selfies

The company did not say how many customers are affected. It said it had seen no sign that the data had been published or misused.

### Service

Customers could view balances again from November 9. Withdrawals in ordinary currency returned in stages between November 17 and 24. Withdrawals of cryptocurrency reopened on December 17, 45 days after the theft, for most coins but not all.

## Attribution

No agency or security company has named the attackers. The theft came four days after the [theft from Binance](/incidents/binance-hot-wallet-theft-2026/), which the FBI attributed to North Korea. Global Ledger says no public evidence links the two.

There is one possible link to another case. Shortly before the main theft, the same attacker address received funds from wallets tied to the exchange BitMart: about $391,000 by Global Ledger's count and $424,000 by Bitquery's. BitMart's founder said it had been hacked too and suspected the same group.

## Timeline

### 2026-11-02 - Theft and first statement

Hot wallets are emptied from 06:24 UTC. At 12:56 UTC the company says it has contained an incident. Transfers from deposit addresses go on until about 16:50 UTC.

### 2026-11-04 - Company figure

ESET reports the company's estimate of about $38 million in affected assets, with about $11 million blocked.

### 2026-11-05 - Bitquery analysis

Bitquery publishes updated figures and the timing of the deposit address transfers.

### 2026-11-09 - Accounts readable again

Customers can see balances on the website.

### 2026-11-30 - Trading widens

Trading through the exchange's programming interface returns for 12 main cryptocurrencies.

### 2026-12-09 - Data exposure confirmed

The company emails customers to say that personal data was affected. Brazilian media report it the next day. It says it has notified Brazil's data protection authority. Security Leaders reports that the Federal Police were notified too.

### 2026-12-17 - Cryptocurrency withdrawals reopen

The exchange restores deposits and withdrawals for 188 of 220 listed coins.

## Remediation & Mitigation

The company says it restored services in stages after checks. Security Leaders reports that customers must register again with a new password, a face check and device activation.

Advice for customers:

- Do not send funds to an old deposit address until the exchange confirms that it is safe. Bitquery gave this warning in November.
- Expect fraud that uses real personal details. ESET advises ignoring unrequested messages about refunds, unlocking or security checks, and never sharing passwords or codes.
- Follow only the exchange's official site, app and verified account.

General steps for exchanges:

- Limit how much value hot wallets hold and how fast it can leave.
- Keep keys for deposit addresses apart from the hot wallet signing system, so that one breach does not expose both.
- Before saying an incident is contained, watch all addresses under the exchange's control for further transfers.
- Say what is still being checked. An early statement that no data leaked can prove wrong.

## Sources & References

- [InfoMoney: Mercado Bitcoin sofre ataque hacker dias depois da Binance](https://www.infomoney.com.br/onde-investir/mercado-bitcoin-sofre-ataque-hacker-dias-depois-da-binance/) — InfoMoney, 2026-11-02
- [The Record: Largest crypto exchange in Brazil confirms cyberattack as millions flow out of platform](https://therecord.media/mercado-bitcoin-brazil-cryptocurrency-heist) — The Record, 2026-11-02
- [ESET: Ataque ao Mercado Bitcoin: o que se sabe sobre o incidente](https://www.eset.com/blog/pt/casa/seguranca-digital/ataque-ao-mercado-bitcoin-o-que-se-sabe-sobre-o-incidente) — ESET, 2026-11-04
- [Bitquery: Mercado Bitcoin Hack: $48.6M Taken on 11 Blockchains](https://bitquery.io/investigations/mercado-bitcoin-hack) — Bitquery, 2026-11-05
- [Decrypt: Mercado Bitcoin Said Its Hack Was Contained, But Blockchain Data Tells a Different Story](https://decrypt.co/382670/mercado-bitcoin-hack-contained-blockchain-data) — Decrypt, 2026-11-05
- [AVNews: Mercado Bitcoin retoma acesso e bloqueia mais de 33% dos ativos desviados](https://www.ativovirtual.com.br/avnews/artigos/mercado-bitcoin-retoma-acesso-e-bloqueia-mais-de-33-dos-ativos-desviados) — AVNews, 2026-11-09
- [Global Ledger: Mercado Bitcoin's $49 Million Hack: What Exchanges Should Monitor](https://blog.globalledger.io/research-investigations/mercado-bitcoin-hack) — Global Ledger, 2026-11-19
- [Cointelegraph Brasil: Mercado Bitcoin restaura mais serviços de negociação após hack de US$ 49 milhões](https://cointelegraph.com.br/news/mercado-bitcoin-restores-trading-services-49m-hack) — Cointelegraph Brasil, 2026-11-30
- [Exame: Mercado Bitcoin admite que dados pessoais e financeiros de clientes foram hackeados](https://exame.com/future-of-money/mercado-bitcoin-admite-que-dados-pessoais-e-financeiros-de-clientes-foram-hackeados/) — Exame, 2026-12-10
- [Security Leaders: Mercado Bitcoin confirma vazamento de dados após ataque de US$ 49,2 milhões](https://securityleaders.com.br/mercado-bitcoin-confirma-vazamento-de-dados-apos-ataque-de-us-492-milhoes/) — Security Leaders, 2026-12-11
- [SpaceMoney: Mercado Bitcoin retoma saques após 45 dias de bloqueio](https://www.spacemoney.com.br/investimentos/criptomoedas/mercado-bitcoin-retoma-saques-apos-45-dias) — SpaceMoney, 2026-12-17

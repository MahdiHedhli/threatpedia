---
eventId: TP-2026-0377
title: AudiA6 Crypto Laundering Service Disruption
date: 2026-06-10
attackType: Financial
severity: high
sector: Financial Services / Cybercrime Infrastructure
geography: Georgia / International
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-06-18
generation:
  provider: openai
  model: gpt-5.3-spark
  tool: codex
  agent: dangermouse-bot
  lane: danger-mouse-claude-lane
  surface: codex-desktop
  promptProfile: threatpedia-pipeline-article
cves: []
relatedSlugs: []
tags:
  - audia6
  - cryptocurrency-laundering
  - ransomware
  - cybercrime-infrastructure
  - europol
  - eurojust
  - georgia
sources:
  - url: "https://www.justice.gov/usao-edpa/pr/two-charged-connection-cryptocurrency-money-laundering-service-allegedly-laundered"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eurojust.europa.eu/news/cryptocurrency-money-laundering-site-shut-down-thanks-coordinated-investigation"
    publisher: "Eurojust"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.europol.europa.eu/media-press/newsroom/news/ransomware-gangs-cut-eur-336-million-audia6-crypto-laundering-pipeline"
    publisher: "Europol"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trmlabs.com/fr/resources/blog/international-operation-dismantles-eur-336-million-ransomware-laundering-pipeline-audia6"
    publisher: "TRM Labs"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hackread.com/feds-seize-audia6-dark2web-crypto-laundering-case/"
    publisher: "Hackread"
    publisherType: media
    reliability: R3
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "possible"
    evidence: "Eurojust reported that 25 domains tied to the AudiA6 service were taken down and more than 30 servers seized."
---

## Summary

On June 10, 2026, authorities shut down AudiA6, a cryptocurrency laundering service, and arrested two men in Batumi, Georgia, whom investigators describe as its administrators. Eurojust said the service laundered more than EUR 336 million in criminal cryptocurrency between 2022 and 2025. Europol said its analysis tied AudiA6 to more than 15 international cybercrime investigations.

U.S. prosecutors in the Eastern District of Pennsylvania charged both men by criminal complaint with money laundering offenses and said they would seek extradition. The charges are allegations, and both are presumed innocent. The operation also took down Dark2Web, a cybercrime forum that Eurojust says the same group allegedly ran.

## Technical Analysis

According to Eurojust, customers sent stolen cryptocurrency to wallets controlled by the group. The funds passed through a chain of transactions meant to hide their origin, and customers got them back within about an hour. Eurojust put the commission at 3 to 10 percent; the U.S. Department of Justice cites a fee of up to 5 percent.

The published volumes measure different things. The U.S. Department of Justice says about 10,333 BTC, worth roughly $389.7 million at the time of the transactions, reached AudiA6 wallets after the service launched in 2021. Of that, about 393 BTC, or $19.2 million, came directly from illicit sources such as darknet markets, ransomware groups, and cybercrime services, with more arriving indirectly. Eurojust describes its EUR 336 million figure, for 2022 to 2025, as criminal cryptocurrency.

TRM Labs, a blockchain analytics company, traced $79 million in illicit exposure to the service and attributed about 80 percent of it to ransomware. It counted 20 ransomware groups among the senders, with the largest amounts from ALPHV/BlackCat, Qilin, and LockBit. Those are the company's own estimates. TRM Labs also said it traced $7 million in funds stolen through the LastPass breach to AudiA6.

## Attack Chain

AudiA6 is alleged to be a laundering service, not an intrusion. The stages below follow Eurojust's description.

### Stage 1: Deposit

Customers send cryptocurrency to wallets the group controls.

### Stage 2: Obfuscation

The operators move the funds through a series of transactions to hide their source.

### Stage 3: Return

Customers receive other funds, less a commission, in about an hour.

## Impact Assessment

Eurojust reported these results from the operation:

- Two alleged administrators arrested and three properties searched in Georgia
- 25 domains taken down and more than 30 servers seized
- EUR 692,000 in cryptocurrency frozen and more than EUR 86,000 seized
- More than 80 vehicles and several properties seized in Georgia

The Justice Department said the AudiA6 and Dark2Web sites were replaced with a seizure banner, and that action was taken against servers and domains in the United States, Iceland, Germany, and France. Hackread reported that Telegram accounts used by the network were also blocked.

## Attribution

The Justice Department named the defendants as Ruslan Igorevich Tkachuk, 37, a Ukrainian national, and Alexander Vladimirovich Ledenev, 25, a Russian national, both living in Batumi. Each is charged with conspiracy to launder monetary instruments and with money laundering based on a sting operation, and faces up to 20 years in prison if convicted. The department notes that the complaint contains only accusations.

Eurojust said a third person, described as a co-perpetrator, was arrested in Poland in September 2025. The detentions in Georgia relied on a red diffusion, an international wanted-person alert, issued by the regional prosecutor's office in Łódź, Poland.

A search on December 24, 2026, found no public report of an extradition, plea, or trial outcome.

## Timeline

### 2021 — AudiA6 Launches

The Justice Department dates the start of the service to 2021.

### 2025-09 — Arrest in Poland

Polish authorities arrest an alleged co-perpetrator.

### 2026-06-10 — Service Shut Down

Two men are arrested in Georgia, and the sites and servers are seized.

### 2026-06-11 — Operation and Charges Announced

The Justice Department announces the U.S. charges, and Eurojust and Europol publish their statements.

## Remediation & Mitigation

Eurojust published 19 domains connected to the network so that exchanges can block related accounts. Exchanges and payment firms should check customer registrations and past transactions against that list and against the exposure data of their blockchain analytics provider.

Organizations that paid a ransom should keep the wallet addresses, transaction records, and messages from the negotiation, since investigators can use them to connect payments to laundering services.

## Sources & References

- [U.S. Department of Justice: Two Charged in Connection With Cryptocurrency Money Laundering Service That Allegedly Laundered Over $389 Million in Unlawful Transactions](https://www.justice.gov/usao-edpa/pr/two-charged-connection-cryptocurrency-money-laundering-service-allegedly-laundered) — U.S. Department of Justice, 2026-06-11
- [Eurojust: Cryptocurrency money laundering site shut down thanks to coordinated investigation](https://www.eurojust.europa.eu/news/cryptocurrency-money-laundering-site-shut-down-thanks-coordinated-investigation) — Eurojust, 2026-06-11
- [Europol: Ransomware gangs cut off from EUR 336 million 'AudiA6' crypto laundering pipeline](https://www.europol.europa.eu/media-press/newsroom/news/ransomware-gangs-cut-eur-336-million-audia6-crypto-laundering-pipeline) — Europol, 2026-06-11
- [TRM Labs: International Operation Dismantles EUR 336 Million Ransomware Laundering Pipeline AudiA6](https://www.trmlabs.com/fr/resources/blog/international-operation-dismantles-eur-336-million-ransomware-laundering-pipeline-audia6) — TRM Labs, 2026-06-12
- [Hackread: Feds Seize AudiA6 and Dark2Web in $389M Crypto Laundering Case](https://hackread.com/feds-seize-audia6-dark2web-crypto-laundering-case/) — Hackread, 2026-06-12

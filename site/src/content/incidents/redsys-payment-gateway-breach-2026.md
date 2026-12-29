---
eventId: TP-2026-0496
title: "Redsys Payment Gateway Breach Affecting About 500,000 Bank Cards"
date: 2026-11-30
attackType: Data Breach
severity: high
sector: Financial Services / Payment Processing
geography: Spain / Andorra
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "redsys"
  - "payment-gateway"
  - "payment-cards"
  - "data-breach"
  - "e-commerce"
  - "banking"
  - "disclosure"
  - "spain"
  - "andorra"
sources:
  - url: "https://www.bde.es/f/webbe/GAP/Secciones/SalaPrensa/NotasInformativas/26/presbe2026-120.pdf"
    publisher: "Banco de España"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://redsys.es/en/sobre-nosotros"
    publisher: "Redsys"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thestar.com.my/tech/tech-news/2026/12/15/spain039s-redsys-says-cyberattack-affected-500000-bank-cards"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.opensecurity.es/redsys-incidencia-pasarela-pago-tarjetas-black-friday/"
    publisher: "OpenSecurity"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.elespanol.com/invertia/empresas/banca/20261214/ciberataque-redsys-sustrae-datos-tarjetas-credito-bancos-espanoles/1003744494568_0.html"
    publisher: "El Español"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.infobae.com/espana/2026/12/15/un-ciberataque-a-redsys-expuso-los-datos-de-500000-tarjetas-bancarias-el-pasado-30-de-noviembre/"
    publisher: "Infobae"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.democrata.es/economia/la-banca-comienza-a-bloquear-y-sustituir-tarjetas-tras-el-ciberataque-a-redsys/"
    publisher: "Demócrata"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.elnacional.cat/oneconomia/ca/empreses/redsys-defensa-seu-silenci-despres-ciberatac-evitar-frau-possibles-estafes_1740849_102.html"
    publisher: "ON ECONOMIA"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://digitalandorra.com/successos/robatori-de-dades-bancaries-a-redsys-les-targetes-dandorra-tambe-estan-entre-les-afectades/"
    publisher: "Digital Andorra"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.estrelladigital.es/sociedad/consumo/ocu-pide-investigar-redsys-tardar-14-dias-hacer-publico-ciberataque/20261219123111455389.html"
    publisher: "Estrella Digital"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Redsys refers to a possible unauthorized extraction of information from part of its online payment gateway, according to Infobae. It has not said where the card data was held or how it was collected."
---

## Summary

Redsys, the main processor of electronic payments in Spain, was attacked on November 30, 2026, during the Cyber Monday sales. The company says that about 500,000 bank cards may have been affected and that it stopped the attack the same day.

The breach concerns online purchases in which the buyer typed card details into the Redsys payment page. Press reports, some citing company sources, list card numbers, expiry dates, and security codes among the exposed data. Redsys says that in-store payments, Bizum transfers, and purchases with saved cards were not affected.

The public learned of the incident about two weeks later. Banks in Andorra had warned customers by December 11, and Redsys confirmed it on December 14 after press reports. Two days later Banco de España, the central bank, told banks how to inform and protect cardholders. Redsys has reported no fraud tied to the breach. It has not explained how the attackers got in, and no group has been named.

## Technical Analysis

Redsys has published very little. Its December 14 post on X says that it identified and neutralized an incident on November 30 in a small part of its e-commerce gateway, according to OpenSecurity. The post does not mention a number of cards, the type of data, or the method. Those details come from what the company and its sources told news organizations.

The gateway is the page that a shop hands its customer to at checkout. Only cards whose details were entered by hand are said to be involved. Tokenized cards, in which the shop holds a substitute number, and digital wallets were not, company sources told ON ECONOMIA.

The pattern does not reveal the method. Data typed into a payment page can be exposed at several points, and none has been confirmed here.

Two details are disputed:

- **Dates.** Redsys dates the incident to November 30. El Español reported that the attack ran from November 27 to 30, covering Black Friday through Cyber Monday. Digital Andorra wrote that the stolen numbers had been used for online purchases over three days.
- **Cardholder names.** El Español reported on December 14 that names were taken. Infobae reported that they were not, and Redsys sources told ON ECONOMIA the same.

## Attack Chain

### Stage 1: Access to the gateway

Attackers reached part of the Redsys e-commerce payment gateway. The route has not been disclosed.

### Stage 2: Exposure of card data

Details of cards entered by hand may have been extracted. Redsys uses the wording of a possible unauthorized extraction, Infobae reported.

### Stage 3: Containment

Redsys says it neutralized the incident on November 30. It also says that payment services were not interrupted, according to Infobae.

## Impact Assessment

### Number of cards

| Figure | Meaning | Source |
|---|---|---|
| About 500,000 | Cards that may be affected, less than 0.34% of the payment instruments on the platform | Redsys |
| About 397,000 | Spanish cards within that total | Redsys, via Reuters |
| About 103,000 | Other cards within that total | Redsys, via Reuters (described as international) and ON ECONOMIA (described as Andorran) |
| Up to 3 million | Early figure from banking sources, disputed by Redsys | Press reports cited by OpenSecurity and BleepingComputer |

Redsys says on its website that it connects more than 1.5 million active merchants. Its largest shareholders are Banco Santander, BBVA, and CaixaBank, each with 24.9%.

### Fraud

Redsys said in mid-December that it had identified no fraudulent transactions linked to the incident. Demócrata reported on December 15 that BBVA had blocked some cards after noticing suspicious movements. The outlet did not say that those movements were shown to come from this breach.

A card number, expiry date, and security code are enough to attempt a purchase at shops that do not ask for extra confirmation. The data can also make a fraudulent call or message sound genuine.

### Response by banks

As of December 15, according to Demócrata:

- Kutxabank had replaced all potentially affected cards.
- Bankinter had contacted customers individually and let them request a new card.
- CaixaBank kept the cards active under tighter controls.
- Banco Santander had not blocked cards, saying it had seen no fraud.

### Delay in telling the public

Redsys says it stayed silent for security reasons, so that criminals could not use the news for scams. Its sources told ON ECONOMIA that banks knew from the start. Consumer groups Asufin and Adicae criticized the secrecy.

A third group, OCU, asked the data protection agency (AEPD) on December 18 to investigate when and how cardholders were told. No AEPD investigation had been announced as of December 19, according to Estrella Digital.

## Attribution

Unknown. Redsys has not described the attackers, and no claim of responsibility appeared in the sources reviewed as of December 25, 2026.

## Timeline

### 2026-11-30 — Attack detected and stopped

Redsys gives this date for both. El Español puts the start at November 27.

### 2026-12-11 — Andorran warning

Digital Andorra reports that cards from the country are affected and that banks have already contacted the customers concerned.

### 2026-12-14 — Redsys confirms the incident

The confirmation follows press reports. The company says it has informed Spain's critical infrastructure center (CNPIC), the cybersecurity coordination office (OCC), the data protection agency (AEPD), and Banco de España.

### 2026-12-15 — Breakdown of cards published

Reuters reports the split between domestic and international cards. Spanish banks begin to block or replace some cards.

### 2026-12-16 — Central bank guidance

Banco de España publishes six sets of measures for banks.

### 2026-12-18 — Consumer group asks for an investigation

OCU asks the data protection agency to examine the delay in public disclosure.

## Remediation & Mitigation

Redsys says it has strengthened its systems and is working with banks on monitoring and authentication for the affected cards.

The guidance from Banco de España names Redsys. It asks banks to:

- work with Redsys to identify affected cards and holders, and record the risk assessment
- give priority to individual notices where the exposed data could cause serious financial harm, since a lack of detected fraud does not rule that out
- consider blocking or replacing cards where the fraud risk is high
- offer a simple, free replacement when a card stays active but risk remains
- monitor transactions closely and apply the legal rules on refunds without shifting the burden to customers
- keep records that the central bank can request, including the number of customers told and cards replaced

For cardholders:

- Check statements for purchases since November 27, including small ones, and report anything unknown to the bank at once.
- Ask the bank for a replacement if the card was typed into a Spanish online checkout in that period.
- Turn on transaction alerts, and approve a purchase in the banking app only if you made it.
- Do not share codes by phone or message, even with a caller who knows the card number.

For online shops, as general guidance: use tokenized payments and strong customer authentication, and check that no unexpected scripts run on checkout pages.

## Sources & References

- [Banco de España: Orientaciones del Banco de España para la protección de la clientela ante ciberincidentes](https://www.bde.es/f/webbe/GAP/Secciones/SalaPrensa/NotasInformativas/26/presbe2026-120.pdf) — Banco de España, 2026-12-16
- [Redsys: About us](https://redsys.es/en/sobre-nosotros) — Redsys, 2026-12-25
- [Reuters: Spain's Redsys says cyberattack affected 500,000 bank cards](https://www.thestar.com.my/tech/tech-news/2026/12/15/spain039s-redsys-says-cyberattack-affected-500000-bank-cards) — Reuters, 2026-12-15
- [OpenSecurity: Redsys reconoce una incidencia en su pasarela de pago en pleno Black Friday: qué está confirmado y qué hacer con tu tarjeta](https://www.opensecurity.es/redsys-incidencia-pasarela-pago-tarjetas-black-friday/) — OpenSecurity, 2026-12-14
- [El Español: Un ciberataque a Redsys roba datos de 500.000 tarjetas de crédito de bancos españoles](https://www.elespanol.com/invertia/empresas/banca/20261214/ciberataque-redsys-sustrae-datos-tarjetas-credito-bancos-espanoles/1003744494568_0.html) — El Español, 2026-12-14
- [Infobae: Un ciberataque a Redsys expuso los datos de 500.000 tarjetas bancarias el pasado 30 de noviembre](https://www.infobae.com/espana/2026/12/15/un-ciberataque-a-redsys-expuso-los-datos-de-500000-tarjetas-bancarias-el-pasado-30-de-noviembre/) — Infobae, 2026-12-15
- [BleepingComputer: Hackers breach Redsys payment gateway, 500,000 credit cards exposed](https://bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed) — BleepingComputer, 2026-12-15
- [Demócrata: La banca comienza a bloquear y sustituir tarjetas tras el ciberataque a Redsys](https://www.democrata.es/economia/la-banca-comienza-a-bloquear-y-sustituir-tarjetas-tras-el-ciberataque-a-redsys/) — Demócrata, 2026-12-15
- [ON ECONOMIA: Redsys es defensa: el seu silenci després del ciberatac va evitar el frau i possibles estafes](https://www.elnacional.cat/oneconomia/ca/empreses/redsys-defensa-seu-silenci-despres-ciberatac-evitar-frau-possibles-estafes_1740849_102.html) — ON ECONOMIA, 2026-12-16
- [Digital Andorra: Robatori de dades bancàries a Redsys: les targetes d'Andorra també estan entre les afectades](https://digitalandorra.com/successos/robatori-de-dades-bancaries-a-redsys-les-targetes-dandorra-tambe-estan-entre-les-afectades/) — Digital Andorra, 2026-12-11
- [Estrella Digital: OCU pide investigar a Redsys por tardar 14 días en hacer público un ciberataque](https://www.estrelladigital.es/sociedad/consumo/ocu-pide-investigar-redsys-tardar-14-dias-hacer-publico-ciberataque/20261219123111455389.html) — Estrella Digital, 2026-12-19

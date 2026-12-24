---
eventId: "TP-2026-0406"
title: "Crédit Mutuel Arkéa Fraudulent Transfers Through a Service Provider (2026)"
date: 2026-11-01
attackType: "Financial Theft"
severity: critical
sector: "Financial Services"
geography: "France"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "bangladesh-bank-swift-heist-2016"
tags:
  - "credit-mutuel-arkea"
  - "bank-heist"
  - "fraudulent-transfers"
  - "third-party-risk"
  - "service-provider"
  - "cryptocurrency-laundering"
  - "stablecoins"
  - "france"
  - "financial-services"
sources:
  - url: "https://www.cm-arkea.com/arkea/banque/assurances/pa_38367/en/credit-mutuel-arkea-annonce-avoir-ete-victime-d-une-attaque"
    publisher: "Crédit Mutuel Arkéa"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cm-arkea.com/arkea/banque/upload/docs/application/pdf/2026-11/press_release_-_additional_information_following_the_cyberattack_on_credit_mutuel_arkea.docx_2026-11-04_19-16-53_83.pdf"
    publisher: "Crédit Mutuel Arkéa"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.globalbankingandfinance.com/french-prosecutors-put-credit-mutuel-arkea-cyber-heist-220/"
    publisher: "Reuters via Global Banking & Finance Review"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zataz.com/piratage-du-credit-mutuel-arkea-neuf-mises-en-examen/"
    publisher: "ZATAZ"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.larevuedudigital.com/piratage-du-credit-mutuel-arkea-neuf-personnes-mises-en-examen-cinq-incarcerees/"
    publisher: "La Revue du Digital"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://next.ink/brief-article/cyberattaque-darkea-9-personnes-mises-en-examen-un-vol-reevalue-a-220-millions-deuros/"
    publisher: "Next"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hackers-pull-off-133-million-french-bank-heist-via-service-provider/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sudradio.fr/societe/arkea-le-president-decrit-une-cyberattaque-inedite-en-termes-de-sophistication-et-de-technicite"
    publisher: "AFP via Sud Radio"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://brusselssignal.eu/2026/11/french-bank-credit-mutuel-arkea-confirms-cyber-attack-as-investigator-claims-e118-million-stolen/"
    publisher: "Brussels Signal"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://refrance.fr/credit-mutuel-arkea-plus-de-100-millions-deuros-derobes-une-partie-deja-recuperee/"
    publisher: "Refrance"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Crédit Mutuel Arkéa said the attackers went through the platform of one of its service providers."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The bank said attackers used its own account to send transfers to other banks, possibly to convert the money into cryptocurrency, and gave a loss of about 100 million euros."
---

## Summary

Attackers used Crédit Mutuel Arkéa's own account to send fraudulent transfers to other banks in early November 2026. The French cooperative banking group said they came in through the platform of a service provider. It disclosed the attack on November 4 and said that no customer account was used and that customers' assets were unaffected.

The size of the loss is not settled. The bank has put the financial consequences at about €100 million. The Paris prosecutor's office gave a figure of about €220 million in December, then said that it could not be treated as final. Part of the money was blocked or recovered, but no amount has been published.

On December 18, 2026, nine people were placed under formal investigation in Paris, and five of them were held in pretrial detention. They are presumed innocent, and the prosecutor's office has not explained how the intrusion was carried out.

## Technical Analysis

**The bank's account.** Crédit Mutuel Arkéa issued two statements on November 4. The first confirmed that an attack had led to fraudulent transactions. The second gave three details:

- The attackers used the group's own account. They did not go through accounts held by customers of its federations or subsidiaries.
- They entered through the platform of a service provider, which the bank did not name.
- The bank denied press reports that its online subsidiary Fortuneo had been the entry point.

The bank ruled out human error and described an external attack. It said the aim may have been to convert the money into cryptocurrency.

**The supplier question.** The judicial investigation covers three companies as victims, according to ZATAZ: Crédit Mutuel Arkéa, its investment arm Arkéa Capital, and an IT supplier. La Revue du Digital says the attackers reportedly came through that supplier. Some French outlets have named it, but the bank's November statements do not, and no public confirmation of the route by the prosecutor's office was found. Being listed as a victim does not establish fault or show what security weakness, if any, was used.

**The chairman's account.** In an interview with the news agency AFP published on November 12, chairman Julien Carmona gave more detail. The bank had noticed signs of intrusion in a provider's information system on October 27. False account numbers (IBANs) were created in Fortuneo's name and used to trigger instant payments from the bank's own account to accounts at other European banks. Carmona said the bank learned the scale of the attack on November 3. The chairman also thought the attackers had very probably used advanced AI tools, which is an opinion and has not been backed by published evidence.

Les Echos, cited by Reuters, reported that a flaw at an IT provider had been exploited. The bank has not described any such flaw.

## Attack Chain

### Stage 1: Entry through a supplier's platform

The attackers reached the bank through a provider's platform, according to the bank. The method has not been published.

### Stage 2: Transfers from the bank's own account

Payments were sent from the group's own account to other banks. Carmona gave Sunday, November 1 as the start of the transfers. Les Echos, cited by Reuters, put the diversions between November 1 and 3.

### Stage 3: Conversion to cryptocurrency

The money passed through accounts at other European banks and was converted to cryptocurrency, according to Les Echos. The blockchain investigator known as ZachXBT said it was withdrawn from centralized exchanges as the stablecoins USDC and USDT. The analytics company Bitquery traced about $63 million in stablecoins that were swapped for Ether in roughly four hours.

### Stage 4: Detection and containment

The bank suspended some operations as a precaution. The crypto platforms Kraken and Crypto.com restricted accounts or blocked funds linked to the case and said their own systems had not been compromised.

## Impact Assessment

| Loss figure | Source | Status |
|---|---|---|
| €118 million (about $133 million) | ZachXBT, early November | Bank confirmed only the order of magnitude |
| About €100 million | Bank chairman, November 12 | Bank's estimate, about 1% of group equity |
| About €220 million | Paris prosecutor's office, December 19 | Later described by the office as not definitive |

La Revue du Digital and ZATAZ report that after the correction the prosecutor's side referred only to a loss of more than €100 million, with the final sum still to be determined.

**Recovery.** The bank said on November 4 that part of the funds had been blocked. Daniel Baal, president of the national Crédit Mutuel confederation, said on November 6 that some of the money had been recovered. Carmona repeated on November 12 that some funds had been recovered. None of these statements gave an amount.

**Customers.** The bank reports no loss of customer assets. Some transfers were delayed while operations were suspended. The bank did not report a theft of customer data, but it warned customers about phishing attempts that might exploit the news.

**Financial strength.** The bank said the sums involved did not threaten its solidity.

**Speed of disclosure.** ZachXBT, who first drew attention to the flows on November 2, claimed that slow notification by the bank allowed more than $30 million to be laundered that could have been frozen. That is the investigator's assessment. The bank said that it had contacted the relevant authorities and supervisors.

## Attribution

No known criminal group has been tied to the theft. The nine people under formal investigation are in their twenties, and several are said to come from the Paris region, according to French press reports. The accounts of the alleged offenses differ slightly: ZATAZ and La Revue du Digital cite criminal conspiracy and aggravated money laundering, while Next lists organized money laundering and unauthorized access to a computer system. The wider judicial inquiry also covers computer offenses and organized theft.

ZATAZ said the division of roles among the nine is not known. In the French system, a formal investigation is a stage before any decision on trial and is not a finding of guilt.

ZachXBT said they were confident that the North Korean group known as Lazarus was not responsible.

## Timeline

### 2026-10-27 — Signs of intrusion at a provider

The bank notices signs of intrusion in a service provider's information system, according to its chairman.

### 2026-11-01 — Fraudulent transfers begin

The bank's chairman later gives this date. The judicial inquiry covers a longer period, July 1 to December 15, which does not mean that attackers had access throughout.

### 2026-11-02 — Suspicious flows flagged

ZachXBT reports large unauthorized withdrawals passing through cryptocurrency exchanges.

### 2026-11-04 — Bank confirms the attack

Crédit Mutuel Arkéa publishes two statements and says the incident is closed and under control.

### 2026-11-06 — Partial recovery reported

The president of the national Crédit Mutuel confederation says some of the money has been recovered.

### 2026-12-18 — Nine placed under formal investigation

The suspects appear before an investigating judge after about twenty arrests during the week. Five are detained and four are released under supervision.

### 2026-12-19 — Prosecutor gives a higher estimate

The Paris prosecutor's office cites about €220 million. By the next day it says the figure cannot be taken as the final loss.

## Remediation & Mitigation

The bank said it had carried out checks and strengthened security before it restarted operations. It has not published technical measures.

The confirmed facts, entry through a supplier and transfers from the bank's own account, suggest general checks for financial institutions:

- List every supplier platform that can create, approve, or route payments, and remove payment rights that the service does not need.
- Require independent approval for transfers from the institution's own accounts, including those that arrive through automated interfaces.
- Apply amount and speed limits to instant payments from treasury and settlement accounts, including at weekends.
- Alert on new beneficiaries, unusual destination banks, and repeated transfers just below approval limits.
- Keep an emergency contact list for correspondent banks and cryptocurrency exchanges so that funds can be frozen within hours.
- Agree in supplier contracts on incident notice periods, log retention, and the right to cut a connection immediately.

Customers should ignore calls or messages that ask for login details, card numbers, or text message codes in connection with the attack, and should contact their adviser through a known number.

## Sources & References

- [Crédit Mutuel Arkéa: Crédit Mutuel Arkéa annonce avoir été victime d'une attaque](https://www.cm-arkea.com/arkea/banque/assurances/pa_38367/en/credit-mutuel-arkea-annonce-avoir-ete-victime-d-une-attaque) — Crédit Mutuel Arkéa, 2026-11-04
- [Crédit Mutuel Arkéa: Additional Information Following the Cyberattack on Crédit Mutuel Arkéa](https://www.cm-arkea.com/arkea/banque/upload/docs/application/pdf/2026-11/press_release_-_additional_information_following_the_cyberattack_on_credit_mutuel_arkea.docx_2026-11-04_19-16-53_83.pdf) — Crédit Mutuel Arkéa, 2026-11-04
- [Reuters via Global Banking & Finance Review: French prosecutors say €220 million estimate for Credit Mutuel Arkea cyber heist not final](https://www.globalbankingandfinance.com/french-prosecutors-put-credit-mutuel-arkea-cyber-heist-220/) — Reuters via Global Banking & Finance Review, 2026-12-20
- [ZATAZ: Neuf mises en examen dans le piratage du Crédit Mutuel Arkéa](https://www.zataz.com/piratage-du-credit-mutuel-arkea-neuf-mises-en-examen/) — ZATAZ, 2026-12-21
- [La Revue du Digital: Piratage du Crédit Mutuel Arkéa : neuf personnes mises en examen, cinq incarcérées](https://www.larevuedudigital.com/piratage-du-credit-mutuel-arkea-neuf-personnes-mises-en-examen-cinq-incarcerees/) — La Revue du Digital, 2026-12-21
- [Next: Cyberattaque d'Arkéa : 9 personnes mises en examen, un vol réévalué à 220 millions d'euros](https://next.ink/brief-article/cyberattaque-darkea-9-personnes-mises-en-examen-un-vol-reevalue-a-220-millions-deuros/) — Next, 2026-12-21
- [BleepingComputer: Hackers pull off $133 million French bank heist via service provider](https://www.bleepingcomputer.com/news/security/hackers-pull-off-133-million-french-bank-heist-via-service-provider/) — BleepingComputer, 2026-11-07
- [AFP via Sud Radio: Arkéa : le président décrit une cyberattaque "inédite en termes de sophistication" et de "technicité"](https://www.sudradio.fr/societe/arkea-le-president-decrit-une-cyberattaque-inedite-en-termes-de-sophistication-et-de-technicite) — AFP via Sud Radio, 2026-11-12
- [Brussels Signal: Crédit Mutuel Arkéa confirms cyber attack as investigator claims €118 million stolen](https://brusselssignal.eu/2026/11/french-bank-credit-mutuel-arkea-confirms-cyber-attack-as-investigator-claims-e118-million-stolen/) — Brussels Signal, 2026-11-04
- [Refrance: Crédit Mutuel Arkéa : plus de 100 millions d'euros dérobés, une partie déjà récupérée](https://refrance.fr/credit-mutuel-arkea-plus-de-100-millions-deuros-derobes-une-partie-deja-recuperee/) — Refrance, 2026-11-10

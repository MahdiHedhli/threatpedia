---
campaignId: "TP-CAMP-2026-0002"
title: "DragonForce Ransomware Claims - April 2026"
startDate: 2026-04-01
endDate: 2026-04-30
ongoing: false
attackType: "Ransomware / Double Extortion"
severity: high
sector: "Multi-Sector"
geography: "Global"
threatActor: "DragonForce"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-04
cves: []
relatedIncidents: []
tags:
  - "dragonforce"
  - "ransomware"
  - "double-extortion"
  - "raas"
  - "multi-sector"
sources:
  - url: "https://ccb.belgium.be/fr/open-media/1275/download"
    publisher: "Centre for Cybersecurity Belgium"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://comparitech.com/news/ransomware-roundup-april-2026"
    publisher: "Comparitech"
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026"
    publisher: "Dragos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.dexpose.io/dragonforce-strikes-at-packaging-in-latest-ransomware-attack/"
    publisher: "DeXpose"
    publisherType: research
    reliability: R3
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hendryadrian.com/belgian-listed-fountain-hit-by-ransomware-dragonforce-claims-attack-and-data-exfiltration/"
    publisher: "Hendry Adrian"
    publisherType: research
    reliability: R3
    publicationDate: "2026-04-07"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Fountain confirmed a ransomware attack that DragonForce then claimed; the Belgian cybersecurity center describes encryption as part of the group's double extortion."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The group threatened to publish AT Packaging's data unless a settlement was reached, according to DeXpose."
---

## Executive Summary

DragonForce, a ransomware-as-a-service brand, listed 60 victims in April 2026, up from 54 in March, by Comparitech's count. That made it the third most active ransomware brand of the month, behind Qilin (105) and The Gentlemen (67). Only three of the 60 claims were confirmed by the organizations named.

No source reviewed describes these attacks as one coordinated operation. DragonForce rents its ransomware to affiliates who choose their own targets, so this page covers a month of claims made under one name. For the group itself, see the [DragonForce profile](/threat-actors/dragonforce/).

*Corrected 2026-12-24: This page previously described a single "campaign" between April 1 and 7, with a shared attack chain. No source supports that, and the chain, three technique mappings and general statements about how victims were breached have been removed.*

## Technical Analysis

How the attackers got in has not been published for any victim named here.

What is known about the group's methods comes from other cases. The Centre for Cybersecurity Belgium (CCB), in a profile dated April 29, 2026, lists phishing, exploitation of known vulnerabilities and password guessing against remote desktop and VPN services as entry routes. It names SFTP, WebDAV, HTTP/S, FTP and cloud storage such as MEGA as ways data is taken out. It says the ransomware was built from two codebases, LockBit 3.0 and Conti V3.

The CCB recorded two Belgian victims, one in construction and one in business services. It does not name them.

## Attack Chain

### Stage 1: Attack and data theft

Fountain, a Belgian workplace coffee company, confirmed a ransomware attack in which data was taken. The order of events inside its network, including any encryption, has not been published.

### Stage 2: Public claim and pressure

DragonForce names organizations on its leak site and threatens to release their data if they do not pay. DeXpose reported such a threat against AT Packaging, a US packaging company. It cites only the group's statement, not a confirmation from the company.

## MITRE ATT&CK Mapping

- **T1486, Data Encrypted for Impact:** Fountain confirmed a ransomware attack, and DragonForce claimed it.
- **T1657, Financial Theft:** Threats to publish stolen data unless a victim settles.

## Timeline

### 2026-03-31 — Fountain files a complaint

Fountain files a criminal complaint over the attack. The date of the attack itself is not given.

### 2026-04-01 — Fountain claimed

DragonForce claims the attack. Fountain has confirmed unauthorized access and data theft, and says it does not expect a large financial impact.

### 2026-04-02 — AT Packaging claimed

DeXpose reports DragonForce's claim against AT Packaging.

### 2026-04-29 — Belgian profile

The CCB dates its profile of DragonForce, which counts more than 400 victims since the group appeared.

### 2026-04-30 — Month ends with 60 claims

One of the attacks counted that month was on Lift AG, a Swiss elevator company. Its systems were stabilized after four days, according to Comparitech.

### 2026-11-16 — Activity falls

Dragos reports 38 DragonForce claims against industrial organizations in the third quarter, half the 76 of the second quarter.

## Remediation & Mitigation

The CCB's account of entry routes points to familiar priorities:

- Require multi-factor authentication on VPN and remote desktop access, and take remote desktop off the open internet.
- Patch internet-facing systems quickly.
- Watch for large outbound transfers, including to file-sharing services, since data is stolen before encryption.
- Keep offline or immutable backups and test restoring from them. Backups do not undo data theft, so plan for that separately.

Treat a leak-site listing as a claim until the organization confirms it.

## Sources & References

- [Centre for Cybersecurity Belgium: Cyber Threat Intelligence Report: DragonForce](https://ccb.belgium.be/fr/open-media/1275/download) — Centre for Cybersecurity Belgium, 2026-04-29
- [Comparitech: Ransomware roundup: April 2026](https://comparitech.com/news/ransomware-roundup-april-2026) — Comparitech, 2026-05-05
- [Dragos: Industrial Ransomware Analysis for Q3 2026](https://www.dragos.com/blog/dragos-industrial-ransomware-analysis-q3-2026) — Dragos, 2026-11-16
- [DeXpose: Dragonforce Strikes AT Packaging in Latest Ransomware Attack](https://www.dexpose.io/dragonforce-strikes-at-packaging-in-latest-ransomware-attack/) — DeXpose, 2026-04-02
- [Hendry Adrian: Belgian-listed Fountain Hit by Ransomware; Dragonforce Claims Attack and Data Exfiltration](https://www.hendryadrian.com/belgian-listed-fountain-hit-by-ransomware-dragonforce-claims-attack-and-data-exfiltration/) — Hendry Adrian, 2026-04-07

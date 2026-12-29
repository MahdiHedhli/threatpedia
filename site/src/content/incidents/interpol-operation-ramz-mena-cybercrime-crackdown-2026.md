---
eventId: TP-2026-0335
title: "Interpol Operation Ramz MENA Cybercrime Crackdown"
date: 2026-05-18
attackType: Financial
severity: medium
sector: Law Enforcement / Cybercrime
geography: Middle East and North Africa
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-06-06
generation:
  provider: "openai"
  model: "Codex GPT-5.3 Spark"
  tool: "codex"
  agent: "dangermouse-bot"
  promptProfile: "Threatpedia Danger Mouse"
cves: []
relatedSlugs: []
tags:
  - "operation-ramz"
  - "interpol"
  - "cybercrime"
  - "phishing"
  - "phishing-as-a-service"
  - "sniperdz"
  - "malware"
  - "financial-fraud"
sources:
  - url: "https://www.interpol.int/News-and-Events/News/2026/201-arrests-in-first-of-its-kind-cybercrime-operation-in-MENA-region"
    publisher: "INTERPOL"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/media-center/press-releases/operation-ramz/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.group-ib.com/media-center/press-releases/sniperdz-investigation/"
    publisher: "Group-IB"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://me-en.kaspersky.com/about/press-releases/kaspersky-supports-interpols-operation-ramz-in-mena-region-resulting-in-over-200-arrests"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/interpol-operation-ramz-seizes-53-malware-phishing-servers/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566"
    techniqueName: "Phishing"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "INTERPOL reported that Algerian authorities dismantled a phishing-as-a-service website and that Moroccan authorities seized devices holding phishing software."
  - techniqueId: "T1583.004"
    techniqueName: "Server"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: "probable"
    evidence: "INTERPOL reported 53 servers seized in an operation against phishing, malware, and scam infrastructure."
---

## Summary

On May 18, 2026, INTERPOL announced the results of Operation Ramz, a cybercrime operation across 13 countries in the Middle East and North Africa. It ran from October 2025 to February 28, 2026, and led to 201 arrests. Authorities identified a further 382 suspects and 3,867 victims, and seized 53 servers.

INTERPOL called it the first operation of its kind in the region. The cases were separate national ones covering phishing, malware, and online fraud, and INTERPOL named no single group behind them. In June 2026, Group-IB said a phishing-as-a-service platform called SniperDz had been taken down as part of the operation and its main developer arrested.

## Technical Analysis

Participating countries shared nearly 8,000 pieces of data and intelligence. INTERPOL worked with Group-IB, Kaspersky, the Shadowserver Foundation, Team Cymru, and TrendAI to trace criminal activity and find malicious servers.

Group-IB said it supplied intelligence on more than 5,000 compromised accounts, including some tied to government infrastructure, and mapped active phishing infrastructure. Kaspersky said it provided data on regional threats and on malware command-and-control servers.

The best-documented case is SniperDz. Group-IB says the platform had been active since at least 2015, offered 80 phishing templates in five languages that imitated more than 30 organizations, and was linked to more than 20,000 domains. It cites more than 45,000 victim records, a count that comes from the platform's own 2016 statistics.

## Attack Chain

The operation covered unrelated cases with no shared intrusion path. INTERPOL described these methods.

### Stage 1: Phishing

Criminals used ready-made phishing sites and software to collect banking data and account credentials.

### Stage 2: Fake Investment Platforms

In the Jordanian case, victims were drawn to a trading platform that appeared genuine.

### Stage 3: Use of Compromised Systems

In Qatar, infected devices were spreading malicious activity without their owners' knowledge.

## Impact Assessment

INTERPOL published these national examples:

- **Qatar:** Compromised devices were found and secured, and their owners were told.
- **Jordan:** Police raided a financial fraud operation and found 15 people running scams. Investigators determined that they were human trafficking victims recruited abroad with false job offers. Two suspected organizers were arrested.
- **Oman:** A server in a private home, holding sensitive information and infected with malware, was disabled.
- **Algeria:** A phishing-as-a-service website was dismantled, equipment was seized, and one suspect was arrested.
- **Morocco:** Computers, phones, and drives with banking data and phishing software were seized. Three people were before the courts, with others under investigation.

The other participating countries were Bahrain, Egypt, Iraq, Lebanon, Libya, Palestine, Tunisia, and the United Arab Emirates. INTERPOL did not publish a total for financial losses.

## Attribution

INTERPOL named no suspects and attributed the activity to no single group. The arrests are not convictions, and INTERPOL gave no overall count of charges.

Group-IB described the person arrested in the SniperDz case as the platform's primary developer and administrator.

## Timeline

### 2025-10 — Operation Begins

National investigations start with shared intelligence.

### 2026-02-28 — Operation Ends

The operational period closes.

### 2026-05-18 — Results Announced

INTERPOL and its private-sector partners publish their statements.

### 2026-06-11 — SniperDz Takedown Disclosed

Group-IB names the platform and links its disruption to Operation Ramz.

## Remediation & Mitigation

INTERPOL published no technical indicators with its announcement. General steps that fit the cases it described:

- Use phishing-resistant multifactor authentication for email, banking, and administrative accounts.
- Patch and monitor servers in homes and small offices, which can be taken over and used against others.
- Check whether an investment platform is licensed before sending money.
- Treat signs of forced labor as part of an investigation into scam centers, since the people running the scams may be victims.

## Sources & References

- [INTERPOL: 201 arrests in first-of-its-kind cybercrime operation in MENA region](https://www.interpol.int/News-and-Events/News/2026/201-arrests-in-first-of-its-kind-cybercrime-operation-in-MENA-region) — INTERPOL, 2026-05-18
- [Group-IB: Group-IB supports INTERPOL's Operation Ramz, contributing intelligence to first MENA-focused cybercrime takedown](https://www.group-ib.com/media-center/press-releases/operation-ramz/) — Group-IB, 2026-05-18
- [Group-IB: Group-IB investigation helped INTERPOL and Algerian authorities dismantle SniperDz, a Nine-Year Phishing-as-a-Service Platform](https://www.group-ib.com/media-center/press-releases/sniperdz-investigation/) — Group-IB, 2026-06-11
- [Kaspersky: Kaspersky supports INTERPOL's operation Ramz in MENA region, resulting in over 200 arrests](https://me-en.kaspersky.com/about/press-releases/kaspersky-supports-interpols-operation-ramz-in-mena-region-resulting-in-over-200-arrests) — Kaspersky, 2026-05-18
- [BleepingComputer: INTERPOL 'Operation Ramz' seizes 53 malware, phishing servers](https://www.bleepingcomputer.com/news/security/interpol-operation-ramz-seizes-53-malware-phishing-servers/amp/) — BleepingComputer, 2026-05-18

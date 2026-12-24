---
eventId: TP-2026-0302
title: "West Pharmaceutical Services Ransomware and Data Exfiltration Incident (May 2026)"
date: 2026-05-04
attackType: ransomware
severity: high
sector: Healthcare supply chain / pharmaceutical manufacturing
geography: Global / United States
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-05-28
cves: []
relatedSlugs:
  - "stryker-handala-wiper-2026"
tags:
  - ransomware
  - data-exfiltration
  - healthcare
  - manufacturing
  - operations-disruption
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The company's Form 8-K says certain systems were encrypted."
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/105770/000010577026000068/wst-20260507.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/105770/000010577026000077/wst-20260507.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.westpharma.com/support/cyberattack-updates"
    publisher: "West Pharmaceutical Services"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/105770/000010577026000118/exh991q32026earningsrelease.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/west-pharmaceutical-restoring-operations-ransomware-attack/820250/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dysruptionhub.com/incidents/profiles/west-pharmaceutical-services-2026-01/"
    publisher: "DysruptionHub"
    publisherType: research
    reliability: R3
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

West Pharmaceutical Services, a U.S. maker of drug packaging and delivery components, detected an intrusion on May 4, 2026 and took systems offline worldwide. Its May 11 filing with the U.S. Securities and Exchange Commission says an unauthorized party exfiltrated certain data and encrypted certain systems.

The company said on May 20 that it was fully operational at all sites and had seen no unauthorized activity since May 5. It has not named the attacker or said what data was taken. No ransomware group's claim was found in the sources reviewed as of December 24, 2026.

## Technical Analysis

West has disclosed the outcome of the attack but not the method. It has given no initial access route, malware name or list of affected systems.

Palo Alto Networks' Unit 42 handled the response. According to an assurance letter the company published, as described by Cybersecurity Dive, the attack was contained and any malicious binaries or unauthorized persistence mechanisms were neutralized. West said on May 20 that it had no evidence that its email systems were compromised, or of malicious activity aimed at customers, suppliers, vendors, partners or employees.

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Data Theft and Encryption

Certain data was exfiltrated and certain systems were encrypted. The company has not given the order or the timing of these steps.

### Stage 3: Containment

West isolated affected on-premises infrastructure and restricted access to enterprise systems. It reports no unauthorized activity after May 5.

## Impact Assessment

**Operations.** Taking systems offline disrupted manufacturing, shipping and receiving globally. Core enterprise systems came back first. By May 15 most sites could ship and receive while production ramped up, and by May 20 all sites were operating.

**Finances.** West judged the attack material on May 7. In its May 20 amendment it said the incident had not had, and was not reasonably likely to have, a material effect on its second-quarter or full-year guidance. DysruptionHub's summary of the second-quarter report says production downtime cut growth in the West Vantage segment by about $7 million in revenue. The company's third-quarter release lists incident-related professional fees only within a combined "Other" line that also covers legal matters, so no separate cost is available.

**Data.** West said on May 11 that it had taken steps to reduce the risk of the stolen data being spread, without describing them. The May 20 amendment said the extent of the affected data was still under investigation. No later public account of what was taken was found.

**Litigation.** DysruptionHub lists a proposed class action filed by an employee on May 19, its consolidation with a second case, and a notice of voluntary dismissal dated September 11, though it could not confirm how the case ended. The claim that personal information was exposed is an allegation.

## Attribution

Unknown. West describes the attacker only as an unauthorized party, and Cybersecurity Dive's report names no group.

## Timeline

### 2026-05-04 — Intrusion detected

West takes systems offline worldwide and notifies law enforcement.

### 2026-05-05 — Last unauthorized activity

The latest date on which the company says such activity was observed.

### 2026-05-07 — Judged material

West concludes that the incident is material and publishes its first customer update.

### 2026-05-11 — Form 8-K filed

The company discloses data theft and encryption.

### 2026-05-20 — Fully operational

An amended filing says manufacturing, supply chain and commercial sites are running worldwide.

### 2026-05-27 — Containment letter

West publishes Unit 42's full containment letter.

## Remediation & Mitigation

West isolated affected systems, brought in outside forensic specialists and restored sites in phases, using business continuity plans to limit delays for customers.

Manufacturers facing similar attacks can prepare by separating plant networks from enterprise systems, keeping offline backups of production and shipping systems, rehearsing manual shipping and receiving, and watching for large outbound transfers. Customers of a supplier in this position should ask for written containment assurance before restoring connections.

Edited 2026-12-24: an earlier technique entry for theft over a command-and-control channel was removed because no source describes how the data left the network.

## Sources & References

- [U.S. Securities and Exchange Commission: West Pharmaceutical Services Form 8-K, Item 1.05](https://www.sec.gov/Archives/edgar/data/105770/000010577026000068/wst-20260507.htm) — U.S. Securities and Exchange Commission, 2026-05-11
- [U.S. Securities and Exchange Commission: West Pharmaceutical Services Form 8-K/A, Amendment No. 1](https://www.sec.gov/Archives/edgar/data/105770/000010577026000077/wst-20260507.htm) — U.S. Securities and Exchange Commission, 2026-05-20
- [West Pharmaceutical Services: Company Impact Updates](https://www.westpharma.com/support/cyberattack-updates) — West Pharmaceutical Services, 2026-05-27
- [U.S. Securities and Exchange Commission: West Reports Third-Quarter 2026 Results](https://www.sec.gov/Archives/edgar/data/105770/000010577026000118/exh991q32026earningsrelease.htm) — U.S. Securities and Exchange Commission, 2026-10-29
- [Cybersecurity Dive: West Pharmaceutical starts restoring operations after ransomware attack](https://www.cybersecuritydive.com/news/west-pharmaceutical-restoring-operations-ransomware-attack/820250/) — Cybersecurity Dive, 2026-05-14
- [DysruptionHub: West Pharmaceutical cyberattack disrupts global operations](https://dysruptionhub.com/incidents/profiles/west-pharmaceutical-services-2026-01/) — DysruptionHub, 2026-09-29

---
eventId: "TP-2026-0513"
title: "Stadler Rail Supplier-Platform Data Theft and Extortion"
date: 2026-07-21
attackType: "Data Breach"
severity: medium
sector: "Manufacturing"
geography: "Switzerland"
threatActor: "Everest (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "agco-ptx-cyberattack-2026"
  - "lg-energy-solution-cyberattack-2026"
  - "ceva-logistics-cyberattack-2026"
tags:
  - "stadler-rail"
  - "everest"
  - "extortion"
  - "rail"
  - "manufacturing"
  - "third-party-risk"
  - "compromised-credentials"
  - "switzerland"
sources:
  - url: "https://a.storyblok.com/f/269997/6637d47a6f/2020_0507_media-release_cyber-attack_en.pdf"
    publisher: "Stadler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2020-05-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stadlerrail.com/api/docs/x/c28f452bc0/vorfall-de.pdf"
    publisher: "Stadler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/stadler-refuses-everest-ransom-demand"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/swiss-rail-giant-stadler-rejects-123m-ransom-demand-after-cyberattack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.railjournal.com/fleet/cyber-gang-gains-access-to-a-stadler-data-exchange-platform/"
    publisher: "International Railway Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://complexdiscovery.com/stadler-rejects-12-3-million-ransom-after-supplier-linked-platform-breach/"
    publisher: "ComplexDiscovery"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.technadu.com/everest-hackers-leak-270000-files-reportedly-from-stadler-rail-breach-after-swiss-firm-refuses-to-pay-including-cctv-footage-configurations/632103/"
    publisher: "TechNadu"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.inside-it.ch/cyberkriminelle-veroeffentlichen-daten-von-stadler-rail-20260730"
    publisher: "Inside IT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Stadler says the intruders used compromised login credentials for a data exchange platform shared with a supplier."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Stadler says technical information from a supplier was taken from the data exchange platform."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Stadler says it received an extortion letter demanding 10 million Swiss francs."
---

## Summary

Stadler, the Swiss train manufacturer, said on July 21, 2026 that criminals had gained access to a data exchange platform it uses with a supplier. The access took place in mid-July and relied on compromised login credentials. According to the company, the intruders obtained technical information from the supplier that is not relevant to safety.

Stadler said its own IT systems were not compromised, that it lost none of its own data, and that no relevant personal data was stolen. Production continued and trains in service were not affected. The Everest group claimed responsibility in an extortion letter and demanded 10 million Swiss francs, about US$12.3 million. Stadler refused to pay and filed a criminal complaint with the Thurgau cantonal police.

In the last days of July, trade press reported that Everest had published data it attributes to the breach. The group put the volume at more than 271,000 files. No source cited here has verified that figure or the contents.

## Technical Analysis

The published facts describe misuse of an account on a shared platform, not an intrusion into the manufacturer's network. Stadler says credentials for the platform were compromised. It has not said whose credentials they were, how they were obtained, or whether the account was protected by a second factor. It has not named the supplier.

Accounts differ slightly on whose platform it was. Stadler describes a platform used with a supplier. The Record and Inside IT describe it as the supplier's own.

No source cited here reports file encryption, malware, or a software vulnerability. Some coverage calls the case a ransomware attack, but the facts Stadler has released fit data theft followed by extortion. Neither Stadler nor the press reports have given technical indicators.

## Attack Chain

### Stage 1: Access With Compromised Credentials

In mid-July 2026 the intruders logged in to the data exchange platform with compromised credentials, according to Stadler.

### Stage 2: Data Theft

They took technical information that Stadler says came from the supplier.

### Stage 3: Extortion

A letter in Everest's name claimed responsibility and demanded 10 million Swiss francs.

### Stage 4: Publication Claim

After Stadler refused, Everest claimed to have released the data, TechNadu reported on July 29.

## Impact Assessment

**What Stadler says.** The stolen material is technical information from a supplier and is not safety-relevant. The company lost no data of its own, and no relevant personal data was stolen. Production sites kept working, and vehicles in operation around the world were unaffected. The wording "no relevant personal data" leaves open whether any minor personal details were included.

**What Everest claims.** The group described a 201 GB archive with more than 271,000 files, according to TechNadu. The claimed contents include railway and onboard software, diagnostics, engineering documents, configurations, compliance records, and CCTV footage, and the listing names several rail operators as clients. TechNadu did not verify the claim and traced it to a threat-intelligence account that had flagged the listing.

The two descriptions have not been reconciled publicly. If the group's list were accurate, it would cover more than general supplier documents. Stadler said on July 21 that it would make no further comment, and no later company statement on the published data was found as of December 25, 2026.

No source cited here reports a financial loss, a delivery delay, or a warning from a rail operator linked to the incident.

## Attribution

Everest claimed the attack, first in the letter that Stadler described and later publicly, according to Inside IT. Stadler itself named the group. No law enforcement agency has attributed the incident in the sources cited here.

The Record describes Everest as a Russian-speaking ransomware and extortion group active since at least 2020. BleepingComputer reports that it has moved from encryption toward data theft and has also sold network access to other criminals. It adds that the group has sometimes used data stolen by others in its own extortion, so a claim by Everest does not by itself prove who carried out the intrusion.

### Earlier Attack in 2020

Stadler reported a separate attack on May 7, 2020. That case involved malware in its own IT network, a probable data leak, and a ransom demand from unknown offenders. The company refused to pay about US$6 million in bitcoin, and the attackers published samples of stolen files, The Record reported. No source cited here connects the two incidents.

## Timeline

### 2020-05-07 — Earlier Attack Disclosed

Stadler reports malware in its network and an extortion attempt. This is a separate incident.

### 2026-07 — Platform Accessed

In mid-July, intruders use compromised credentials to enter the data exchange platform. Stadler has not given an exact day.

### 2026-07-21 — Public Disclosure

Stadler publishes a statement, names Everest, gives the amount demanded, and says it will not pay.

### 2026-07-22 — No Public Listing Yet

BleepingComputer reports that Everest has not yet listed Stadler on its leak site.

### 2026-07-27 — Police Investigation Reported

ComplexDiscovery reports that the cybercrime unit of the Thurgau police has opened an investigation, citing a police spokesperson's comments to 20 Minuten.

### 2026-07-29 — Data Release Claimed

TechNadu reports Everest's claim to have published more than 271,000 files.

### 2026-07-30 — Swiss Press Reports Publication

Inside IT reports that the criminals have published data and that Everest has officially claimed the attack.

## Remediation & Mitigation

Stadler has not described changes to the platform or to supplier access. It said it had filed a criminal complaint and would not pay a ransom under any circumstances.

Switzerland requires operators of critical infrastructure to report cyberattacks to the National Cyber Security Centre within 24 hours of discovery. ComplexDiscovery notes that it is unclear whether that duty applied here, because a manufacturer is not plainly among the obligated parties. Stadler's statement does not mention a federal report.

Organizations that exchange engineering data with suppliers can take these general steps:

- Require phishing-resistant multi-factor authentication on every external exchange platform, including those a supplier runs.
- Give each partner its own accounts, limit them to current projects, and remove them when the work ends.
- Set retention limits so that old drawings, configurations, and recordings do not build up on the platform.
- Alert on bulk downloads, new devices, and sign-ins from unusual locations.
- Agree in contracts on who investigates, who notifies customers, and how quickly, when a shared platform is breached.
- Rotate any passwords, keys, or network details that appear in exposed configuration files.

Rail operators that receive systems from Stadler or its suppliers can ask whether their own project files were stored on the platform, and treat unexpected messages that quote genuine technical documents with caution.

## Sources & References

- [Stadler: Cyber-attack against Stadler IT network](https://a.storyblok.com/f/269997/6637d47a6f/2020_0507_media-release_cyber-attack_en.pdf) — Stadler, 2020-05-07
- [Stadler: Cybervorfall: IT-Systeme von Stadler nicht kompromittiert](https://www.stadlerrail.com/api/docs/x/c28f452bc0/vorfall-de.pdf) — Stadler, 2026-07-21
- [The Record: Swiss train maker Stadler refuses Everest $12 million ransomware demand](https://therecord.media/stadler-refuses-everest-ransom-demand) — The Record, 2026-07-22
- [BleepingComputer: Swiss rail giant Stadler rejects $12.3M ransom demand after cyberattack](https://bleepingcomputer.com/news/security/swiss-rail-giant-stadler-rejects-123m-ransom-demand-after-cyberattack) — BleepingComputer, 2026-07-22
- [International Railway Journal: Cyber gang gains access to a Stadler data exchange platform](https://www.railjournal.com/fleet/cyber-gang-gains-access-to-a-stadler-data-exchange-platform/) — International Railway Journal, 2026-07-23
- [ComplexDiscovery: Stadler rejects $12.3 million ransom after supplier-linked platform breach](https://complexdiscovery.com/stadler-rejects-12-3-million-ransom-after-supplier-linked-platform-breach/) — ComplexDiscovery, 2026-07-27
- [TechNadu: Everest Hackers Leak 270,000+ Files Reportedly from Stadler Rail Breach After Swiss Firm Refuses to Pay, Including CCTV Footage, Configurations](https://www.technadu.com/everest-hackers-leak-270000-files-reportedly-from-stadler-rail-breach-after-swiss-firm-refuses-to-pay-including-cctv-footage-configurations/632103/) — TechNadu, 2026-07-29
- [Inside IT: Cyberkriminelle veröffentlichen Daten von Stadler Rail](https://www.inside-it.ch/cyberkriminelle-veroeffentlichen-daten-von-stadler-rail-20260730) — Inside IT, 2026-07-30

---
eventId: TP-2026-0033
title: Passaic County Ransomware Attack Claimed by Medusa
date: 2026-03-04
attackType: ransomware
severity: high
sector: Government
geography: United States
threatActor: Medusa
attributionConfidence: A4
reviewStatus: under_review
confidenceGrade: C
generatedBy: penfold-bot
generatedDate: 2026-04-20
cves: []
relatedSlugs:
  - "medusa"
  - "ummc-medusa-ransomware-2026"
  - "winona-county-ransomware-2026"
tags:
  - "ransomware"
  - "medusa"
  - "government"
  - "new-jersey"
  - "data-breach"
sources:
  - url: https://www.passaiccountynj.org/Home/Components/News/News/1275/
    publisher: Passaic County
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-04"
  - url: https://therecord.media/new-jersey-county-says-malware-attack-took-down-phones
    publisher: The Record
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-05"
    accessDate: "2026-12-24"
  - url: https://nj1015.com/passaic-county-cyberattack/
    publisher: New Jersey 101.5
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-05"
    accessDate: "2026-12-24"
  - url: https://www.comparitech.com/news/cybercriminals-say-they-hacked-passaic-county-nj-and-demand-ransom/
    publisher: Comparitech
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
  - url: https://therecord.media/medusa-ransomware-mississippi-cyber
    publisher: The Record
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
  - url: https://dysruptionhub.com/incidents/profiles/passaic-county-2026-01/
    publisher: DysruptionHub
    publisherType: research
    reliability: R3
    publicationDate: "2026-09-11"
    accessDate: "2026-12-24"
  - url: https://www.yahoo.com/news/articles/passaic-county-may-had-social-225148461.html
    publisher: NJ.com via Yahoo News
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
  - url: https://ic3.gov/CSA/2025/250312.pdf
    publisher: FBI
    publisherType: government
    reliability: R1
    publicationDate: "2025-03-12"
    accessDate: "2026-12-24"
mitreMappings:
  - techniqueId: T1486
    techniqueName: "Data Encrypted for Impact"
    tactic: Impact
    attack-version: "v19"
    confidence: probable
    evidence: "A county resolution summarized by DysruptionHub calls the March 4 event ransomware and says the network became inoperable. No source describes which systems were encrypted."
---

## Summary

Passaic County, New Jersey, said on March 4, 2026 that a malware attack was affecting its IT systems and phone lines. On March 17 the Medusa ransomware group listed the county on its leak site and demanded $800,000. A county resolution dated April 28 later described the March 4 event as ransomware.

The county has since confirmed that data was taken. NJ.com reported on December 23, 2026 that notification letters went out that Monday (December 21), telling recipients that an unauthorized actor had obtained files containing personal information from the county's network. The county has not publicly named Medusa as the attacker, and the report gives no number of people affected.

## Technical Analysis

The county has published little technical detail. According to DysruptionHub's summary of the April 28 resolution, the network, including phones, computers and internet access, became inoperable after suspicious activity was identified. How the attackers got in and which systems were encrypted have not been disclosed.

Medusa's claim came with images that the group said were documents stolen from county servers. Comparitech, which reported the listing, said it could not verify it. The group demanded the same sum, $800,000, from the University of Mississippi Medical Center, which it had claimed days earlier; The Record reported both demands.

A joint FBI, CISA and MS-ISAC advisory from March 2025 describes Medusa as a double-extortion operation that encrypts victims' data and threatens to publish stolen files. That is background on the group and not evidence about this intrusion.

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Data Theft

An unauthorized actor obtained files from the county's network, according to the notification letters reported by NJ.com. The date of the theft is not given in that report.

### Stage 3: Disruption

Phone lines were reported down on the morning of March 4, and the county confirmed a cyberattack that afternoon. The county's later resolution called the event ransomware.

### Stage 4: Extortion

Medusa posted the county to its leak site on March 17, demanding $800,000 by the end of the month.

## Impact Assessment

**Services.** Phone lines and IT systems used across county offices were disrupted. In a statement to Comparitech on March 18 the county said most operations had been restored.

**Data.** The information involved varies by person. The letters list names together with Social Security numbers, driver's license or state ID numbers, financial account or payment card numbers, and online account usernames and passwords. No total has been reported as of December 24, 2026.

**Cost.** DysruptionHub reports that the April 28 resolution ratified emergency contracts of up to $247,625, and that the county board approved an increase to one of the emergency contracts on July 14.

## Attribution

Medusa claimed the attack, and the only public evidence for its role is its own leak-site post and sample images. The county has confirmed a ransomware event and data theft without attributing either to a named group, so Medusa remains a claimed perpetrator.

## Timeline

### 2026-03-04 — Attack disclosed

Phones go down, and the county says malware is affecting its IT systems. State and federal officials assist.

### 2026-03-17 — Medusa claim

The group lists the county and demands $800,000.

### 2026-03-18 — Most operations restored

The county says it is still determining the nature and scope of unauthorized access to data.

### 2026-04-28 — Resolution refers to ransomware

The county ratifies emergency response contracts.

### 2026-12-21 — Notification letters mailed

The county begins telling individuals that their personal information was in the stolen files.

## Remediation & Mitigation

The county told NJ.com that it had taken steps to secure its network. People whose Social Security, driver's license or state ID number was involved are being offered 12 months of credit monitoring through Epiq. Recipients whose account passwords were listed should change them anywhere they were reused, and those with exposed Social Security numbers can place a credit freeze.

For defending against Medusa generally, the joint advisory recommends patching known vulnerabilities, segmenting networks, filtering remote access from untrusted origins, requiring multifactor authentication, and keeping offline, encrypted and immutable backups.

## Sources & References

- [Passaic County: Statement from Passaic County](https://www.passaiccountynj.org/Home/Components/News/News/1275/) — Passaic County, 2026-03-04
- [The Record: New Jersey county says malware attack took down phones](https://therecord.media/new-jersey-county-says-malware-attack-took-down-phones) — The Record, 2026-03-05
- [New Jersey 101.5: Passaic County officials say a malware attack disrupted county IT systems](https://nj1015.com/passaic-county-cyberattack/) — New Jersey 101.5, 2026-03-05
- [Comparitech: Cybercriminals say they hacked Passaic County, NJ and demand ransom](https://www.comparitech.com/news/cybercriminals-say-they-hacked-passaic-county-nj-and-demand-ransom/) — Comparitech, 2026-03-17
- [The Record: Medusa ransomware gang claims attacks on prominent Mississippi hospital, New Jersey county](https://therecord.media/medusa-ransomware-mississippi-cyber) — The Record, 2026-03-17
- [DysruptionHub: Passaic County ransomware incident](https://dysruptionhub.com/incidents/profiles/passaic-county-2026-01/) — DysruptionHub, 2026-09-11
- [NJ.com via Yahoo News: Passaic county may have had social security numbers leaked in data breach. Were you affected?](https://www.yahoo.com/news/articles/passaic-county-may-had-social-225148461.html) — NJ.com via Yahoo News, 2026-12-23
- [FBI: #StopRansomware: Medusa Ransomware](https://ic3.gov/CSA/2025/250312.pdf) — FBI, 2025-03-12

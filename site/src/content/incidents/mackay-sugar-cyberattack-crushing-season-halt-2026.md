---
eventId: TP-2026-0378
title: "Mackay Sugar Mills Halted by Cyberattack During Crushing Season"
date: 2026-06-10
attackType: Cyberattack
severity: high
sector: Agriculture / Food Production / Manufacturing
geography: Australia
threatActor: The Gentlemen (claimed)
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: penfold-bot
generatedDate: 2026-06-18
generation:
  provider: xAI
  model: grok-build
  tool: grok
  agent: penfold-bot
  lane: ernest-penfold-grok-draft
  surface: grok-build
  promptProfile: ernest-penfold-grok-draft-article
cves: []
relatedSlugs:
  - "the-gentlemen"
tags:
  - mackay-sugar
  - australia
  - agriculture
  - food-production
  - manufacturing
  - operational-disruption
  - cyberattack
  - the-gentlemen
sources:
  - url: "https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident"
    publisher: "Mackay Sugar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.abc.net.au/news/2026-06-10/cyber-attack-shuts-down-north-queensland-sugar-mills/106780304"
    publisher: "Australian Broadcasting Corporation"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl"
    publisher: "Mackay Sugar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/ransomware-attack-shuts-down-mills-of-australias-second-largest-sugar-producer/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a"
    publisher: "Mackay Sugar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.abc.net.au/news/2026-06-18/the-gentlemen-ransomware-russian-speaking-hack-north-qld-sugar/106807366"
    publisher: "Australian Broadcasting Corporation"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/mackay-sugar-cyberattack-claimed-gentlemen"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a-khz65"
    publisher: "Mackay Sugar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a-khz65-4sblm"
    publisher: "Mackay Sugar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-26"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1657
    techniqueName: Financial Theft
    tactic: Impact
    attack-version: v19
    confidence: possible
    evidence: "The Record reports that The Gentlemen threatened to publish allegedly stolen Mackay Sugar data unless a ransom was paid. The company has not confirmed the claim."
atlasMappings: []
framework-mappings: []
---

## Summary

Mackay Sugar, Australia's second-largest raw sugar producer, said on June 10, 2026 that it was responding to a cyber security incident. Milling and cane haulage stopped at its Farleigh and Racecourse mills, which had started crushing within the previous week, and growers were told to stop harvesting.

On June 17 the company said it had found evidence of unauthorized access by an outside party to parts of its IT environment, and that it was checking a claim about it on a dark web site. ABC News and The Record identified the claimant as The Gentlemen, a ransomware group. Mackay Sugar has not confirmed the group's involvement or that ransomware was used. All three of its mills were operating by June 26.

## Technical Analysis

Mackay Sugar has published no technical account. The entry route, any malware used and the systems affected are not public. The company confirms unauthorized access to its IT environment and says the systems it had to restore supported cane supply, harvesting and milling. Whether the attacker reached industrial control systems, or the company stopped the mills as a precaution, has not been stated.

The Gentlemen's listing threatened to publish stolen data if no ransom was paid but, according to The Record, did not say what data it held. A Trend AI researcher told ABC that his team saw no sign of published data at that time, and that this neither confirmed nor ruled out the claim.

As background, The Record cites ESET research describing The Gentlemen as a ransomware-as-a-service operation that appeared in late 2025 and combines data theft with encryption.

## Attack Chain

### Stage 1: Unauthorized Access

An external party accessed parts of the company's IT environment. How and when are not disclosed.

### Stage 2: Production Stops

On June 10 milling and cane haulage halted at Farleigh and Racecourse. The third mill, Marian, had not yet begun its season.

### Stage 3: Extortion Claim

The Gentlemen listed the company on its leak site on June 15, according to SecurityWeek.

## Impact Assessment

Farleigh was down for a little over a week at the start of the season and Racecourse for about two weeks. About 1,300 farms supply Mackay Sugar. ABC spoke to a grower who worried that each lost day would be added to the end of the season. No financial loss has been published.

The effect on data is unresolved in the public record. In its June 26 update the company said experts were still examining the impact on data and that it would share findings once verified.

## Attribution

The Gentlemen claimed the attack. The company refers only to an external party, and the researcher quoted by ABC said the attacker could not be independently verified. Queensland Police and the Australian Federal Police declined to comment to ABC. The group is therefore recorded as a claimed perpetrator.

## Timeline

### 2026-06-10 — Mills shut down

Mackay Sugar discloses the incident, and harvesting stops for the two mills.

### 2026-06-15 — Limited manual crushing

The company reports a limited manual run at Farleigh, using cane harvested before the attack, and the start of steam trials. The Gentlemen names the company on its leak site the same day.

### 2026-06-17 — Unauthorized access confirmed

The company reports evidence of access by an external party and acknowledges a dark web claim.

### 2026-06-19 — Farleigh restarts

Harvesting and rail operations had resumed the day before, and crushing restarted overnight. Marian is due to start on Saturday.

### 2026-06-26 — All mills operating

Racecourse is crushing again, so all three mills are running. This was still the latest incident update on the company's news page on December 23.

## Remediation & Mitigation

Mackay Sugar hired outside specialists, reported the incident to authorities, used interim processes for critical functions, and restarted mills in stages with steam trials before crushing.

Producers with seasonal, tightly timed operations can take three practical steps: separate business IT from the systems that schedule and move raw material, rehearse manual operation before the season opens, and keep a contact method for growers and contractors that does not depend on the main network.

## Sources & References

- [Mackay Sugar: Mackay Sugar Cyber Security Incident](https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident) — Mackay Sugar, 2026-06-10
- [Australian Broadcasting Corporation: Cyber attack shuts down two Mackay Sugar mills](https://www.abc.net.au/news/2026-06-10/cyber-attack-shuts-down-north-queensland-sugar-mills/106780304) — Australian Broadcasting Corporation, 2026-06-10
- [Mackay Sugar: Mackay Sugar Cyber Security Incident Update 3](https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl) — Mackay Sugar, 2026-06-15
- [SecurityWeek: Ransomware Attack Shuts Down Mills of Australia's Second-Largest Sugar Producer](https://www.securityweek.com/ransomware-attack-shuts-down-mills-of-australias-second-largest-sugar-producer/) — SecurityWeek, 2026-06-15
- [Mackay Sugar: Mackay Sugar Cyber Security Incident Update 4](https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a) — Mackay Sugar, 2026-06-17
- [Australian Broadcasting Corporation: Global ransomware group reportedly claim cyber attack that shut down Mackay Sugar mills](https://www.abc.net.au/news/2026-06-18/the-gentlemen-ransomware-russian-speaking-hack-north-qld-sugar/106807366) — Australian Broadcasting Corporation, 2026-06-18
- [The Record: Australian sugar producer works to restore operations as ransomware group claims attack](https://therecord.media/mackay-sugar-cyberattack-claimed-gentlemen) — The Record, 2026-06-18
- [Mackay Sugar: Mackay Sugar Cyber Security Incident Update 5](https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a-khz65) — Mackay Sugar, 2026-06-19
- [Mackay Sugar: Mackay Sugar Cyber Security Incident Update 6](https://www.mkysugar.com.au/news-updates-circulars/mackay-sugar-cyber-security-incident-akm6l-g5bpl-kfy3a-khz65-4sblm) — Mackay Sugar, 2026-06-26

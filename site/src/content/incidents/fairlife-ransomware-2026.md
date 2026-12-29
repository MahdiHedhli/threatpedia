---
eventId: "TP-2026-0450"
title: "Ransomware Halts US Production at Coca-Cola's Fairlife Dairy Business"
date: 2026-07-07
attackType: "Ransomware"
severity: high
sector: "Food & Beverage"
geography: "United States"
threatActor: "Anubis (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "jbs-foods-ransomware-2021"
tags:
  - "ransomware"
  - "anubis"
  - "fairlife"
  - "coca-cola"
  - "food-and-beverage"
  - "manufacturing"
  - "production-outage"
  - "data-breach"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/21344/000162828026048466/ko-20260716.htm"
    publisher: "The Coca-Cola Company"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://investors.coca-colacompany.com/news-events/press-releases/detail/1167/the-coca-cola-company-announces-significant-progress-in-restoring-fairlife-operations-following-technology-disruption"
    publisher: "The Coca-Cola Company"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mass.gov/doc/2026-1796-fairlife-llc/download"
    publisher: "Commonwealth of Massachusetts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://investors.coca-colacompany.com/news-events/press-releases/detail/1176/coca-cola-reports-third-quarter-2026-results-and-raises-full-year-guidance"
    publisher: "The Coca-Cola Company"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/anubis-ransomware-claims-coca-cola-fairlife-attack-threatens-data-leak"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/coca-cola-confirms-data-theft-in-fairlife-ransomware-attack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cybersecuritydive.com/news/coca-cola-restores-most-production-capacity-at-dairy-unit-after-ransomware/826250/"
    publisher: "Cybersecurity Dive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.michiganfarmnews.com/coca-cola-s-fairlife-production-resumes-hackers-claim-responsibility-for-ransomware-attack"
    publisher: "Michigan Farm News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ajc.com/business/2026/08/hackers-hit-coca-cola-and-chick-fil-a-now-come-the-data-breach-lawsuits/"
    publisher: "The Atlanta Journal-Constitution"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.claimdepot.com/data-breach/fairlife-2026"
    publisher: "ClaimDepot"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Coca-Cola reported a ransomware event that reached production-related systems. Anubis claims it encrypted Fairlife's Nutanix systems; the company has not described the encryption."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that Anubis threatened to publish stolen files unless Fairlife negotiated."
---

## Summary

A ransomware attack on Fairlife, the dairy company owned by Coca-Cola, stopped production at all four of its US plants in July 2026. Coca-Cola disclosed the attack on July 16. By July 27 most US production had resumed. Canadian production was not affected, and Coca-Cola said product quality and safety were not either.

The attackers also took data. Letters that Fairlife sent on October 15 say an unauthorized party was in its network between July 7 and 10 and obtained files. Some of the files held Social Security numbers, passport or driver's license numbers, bank account numbers, and health-related information. The total number of people affected is not given in the sources reviewed.

The ransomware group Anubis claimed the attack. Coca-Cola has not confirmed who was behind it. The company said on July 27 that it did not expect a material effect on its finances.

## Technical Analysis

Coca-Cola has given few technical details. Its filing with the US Securities and Exchange Commission (SEC) says a third party gained access to part of Fairlife's systems, including systems related to production. It does not say how the attacker got in, which ransomware was used, or whether factory equipment itself was affected.

Two accounts of the timing exist, and they fit together:

- **Fairlife's letters** place the access between July 7 and 10.
- **Anubis** claimed that it attacked about a week before Coca-Cola's announcement, BleepingComputer reported on July 21.

The public learned of the attack on July 16. None of the sources says on which day Fairlife first detected it.

Anubis also claimed that it had encrypted Fairlife's Nutanix systems, which companies use to run virtual servers. That is the group's statement. Arctic Wolf, quoted by Cybersecurity Dive, lists stolen passwords and unpatched flaws such as CitrixBleed 2 (CVE-2025-5777) among the ways Anubis gets into networks. Neither has been confirmed as the route used at Fairlife.

## Attack Chain

### Stage 1: Network Access

An unauthorized party entered part of Fairlife's network by July 7. The method has not been disclosed.

### Stage 2: Data Theft

Files were copied from some systems between July 7 and 10.

### Stage 3: Ransomware and Shutdown

A ransomware event disrupted systems, including some used for production. Fairlife suspended work at its US plants.

### Stage 4: Extortion

Anubis listed Fairlife on its leak site on July 20 and threatened to publish the stolen files. BleepingComputer reported on July 27 that the group's deadline had passed and the files were being offered for download.

## Impact Assessment

**Production.** Michigan Farm News lists the four plants as Coopersville, Michigan; Goodyear, Arizona; Dexter, New Mexico; and Webster, New York. Coca-Cola announced the stoppage 11 days before it said that most production was running again. On that day some systems were still being restored. Shops were largely unaffected because existing stock covered the gap.

**Finances.** Coca-Cola first said it could not tell whether the attack would be material. On July 27 it said the attack had not had, and was not reasonably likely to have, a material effect. Its results for the third quarter, published on October 27, do not mention the attack and list Fairlife among the brands that grew.

**Personal data.** Not every type of data was involved for each person. Fairlife offered two years of free credit monitoring. Its notice is on file with Massachusetts. ClaimDepot, a site that follows class actions, says 42 people in that state were notified and that Vermont and New Hampshire also received notices. Those details could not be confirmed in state records. No national total has been found.

**Lawsuit.** A former Fairlife employee filed a proposed class action against Coca-Cola and Fairlife in federal court in Atlanta, the Atlanta Journal-Constitution reported on August 3. It alleges that the companies failed to protect personal data. Coca-Cola declined to comment on the case.

**How much was taken.** Anubis claimed about one terabyte. Coca-Cola has confirmed that data was taken but not how much, and BleepingComputer could not verify the group's figure.

## Attribution

Anubis claimed responsibility on its leak site. It is a ransomware service that appeared in December 2024 and combines data theft with encryption. Coca-Cola declined to comment on the claim, and Michigan Farm News noted that nobody had confirmed it.

The company says it reported the attack to law enforcement. No arrests or charges were found.

## Timeline

### 2026-07-07 to 2026-07-10 — Unauthorized Access

According to Fairlife's letters, an intruder is in part of the network and obtains files.

### 2026-07-16 — Attack Disclosed

Coca-Cola files a report with the SEC. US production is suspended.

### 2026-07-20 — Anubis Claims the Attack

The group adds Fairlife to its leak site and threatens to publish data.

### 2026-07-27 — Production Mostly Restored

Coca-Cola confirms that data was taken and says most US production has resumed. BleepingComputer reports that the group's deadline has passed.

### 2026-08-03 — Lawsuit Reported

The Atlanta Journal-Constitution reports a proposed class action over the stolen data.

### 2026-10-15 — Letters to Affected People

Fairlife begins notifying people whose personal information was in the stolen files.

### 2026-10-27 — Third-Quarter Results

Coca-Cola reports its results without mentioning the attack.

## Remediation & Mitigation

People who received a letter should sign up for the free credit monitoring, which must be done by January 29, 2027, and consider a credit freeze, which is also free in the United States. Watch bank accounts, and be wary of messages that mention Fairlife or Coca-Cola and ask for personal details.

Fairlife has not published what it changed after the attack. The steps below are general advice for food producers and other manufacturers:

- Keep office networks and production networks apart, so that a problem in one does not stop the other.
- Protect the management consoles of virtual server platforms with multi-factor authentication, and allow access only from dedicated machines.
- Keep backups that cannot be changed or deleted from the main network, and practice restoring production systems from them.
- Install fixes quickly on remote access gateways, and end active sessions after patching.
- Alert on large outbound file transfers, which can show data theft before encryption starts.
- Plan for a stoppage. Stock already in the supply chain is what kept Fairlife products on shelves.

## Sources & References

- [The Coca-Cola Company: Form 8-K, July 16, 2026](https://www.sec.gov/Archives/edgar/data/21344/000162828026048466/ko-20260716.htm) — The Coca-Cola Company, 2026-07-16
- [The Coca-Cola Company: The Coca-Cola Company Announces Significant Progress in Restoring fairlife Operations Following Technology Disruption](https://investors.coca-colacompany.com/news-events/press-releases/detail/1167/the-coca-cola-company-announces-significant-progress-in-restoring-fairlife-operations-following-technology-disruption) — The Coca-Cola Company, 2026-07-27
- [Commonwealth of Massachusetts: Data breach notice 2026-1796, fairlife, LLC](https://www.mass.gov/doc/2026-1796-fairlife-llc/download) — Commonwealth of Massachusetts, 2026-10-15
- [The Coca-Cola Company: Coca-Cola Reports Third Quarter 2026 Results and Raises Full Year Guidance](https://investors.coca-colacompany.com/news-events/press-releases/detail/1176/coca-cola-reports-third-quarter-2026-results-and-raises-full-year-guidance) — The Coca-Cola Company, 2026-10-27
- [BleepingComputer: Anubis ransomware claims Coca-Cola Fairlife attack, threatens data leak](https://bleepingcomputer.com/news/security/anubis-ransomware-claims-coca-cola-fairlife-attack-threatens-data-leak) — BleepingComputer, 2026-07-21
- [BleepingComputer: Coca-Cola confirms data theft in Fairlife ransomware attack](https://bleepingcomputer.com/news/security/coca-cola-confirms-data-theft-in-fairlife-ransomware-attack) — BleepingComputer, 2026-07-27
- [Cybersecurity Dive: Coca-Cola restores most production capacity at dairy unit after ransomware attack](https://www.cybersecuritydive.com/news/coca-cola-restores-most-production-capacity-at-dairy-unit-after-ransomware/826250/) — Cybersecurity Dive, 2026-07-27
- [Michigan Farm News: Coca-Cola's fairlife production resumes, cyber hackers claim responsibility](https://www.michiganfarmnews.com/coca-cola-s-fairlife-production-resumes-hackers-claim-responsibility-for-ransomware-attack) — Michigan Farm News, 2026-07-28
- [The Atlanta Journal-Constitution: Hackers hit Coca-Cola and Chick-fil-A. Now come the data breach lawsuits.](https://www.ajc.com/business/2026/08/hackers-hit-coca-cola-and-chick-fil-a-now-come-the-data-breach-lawsuits/) — The Atlanta Journal-Constitution, 2026-08-03
- [ClaimDepot: Fairlife Data Breach Exposed Social Security Numbers](https://www.claimdepot.com/data-breach/fairlife-2026) — ClaimDepot, 2026-10-19

---
eventId: "TP-2026-0487"
title: "AGCO PTx Cyberattack Disrupts Farm-Equipment Facilities"
date: 2026-11-15
attackType: "Unauthorized Access"
severity: high
sector: "Manufacturing"
geography: "United States (headquarters); affected sites not disclosed"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "agco"
  - "ptx"
  - "agriculture"
  - "manufacturing"
  - "precision-agriculture"
  - "operational-disruption"
  - "sec-8-k"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/880266/000110465926135257/agco-20261206x8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/agco-agriculture-company-ptx-hacked"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/agco-cyberattack-disrupts-manufacturing-delays-customer-orders/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dysruptionhub.com/agco-ptx-cyber-intrusion-delays-orders/"
    publisher: "DysruptionHub"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.agcocorp.com/2022-05-16-AGCO-Provides-Update-on-Recovery-from-Ransomware-Cyber-Attack"
    publisher: "AGCO Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-05-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nasdaq.com/press-release/agco-launches-ptx-a-precision-ag-portfolio-to-accelerate-technology-transformation"
    publisher: "AGCO via Nasdaq"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-04-08"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "AGCO reports that operations at certain PTx facilities were temporarily unavailable. It has not said whether the intruder stopped systems or the company took them offline."
---

## Summary

AGCO, the U.S. maker of Fendt, Massey Ferguson, and Valtra farm machinery, detected an intruder in systems of its PTx business on November 15, 2026. PTx supplies precision farming technology, such as guidance and automated steering. The intruder had access to some of its business and manufacturing systems.

AGCO disclosed the attack to investors in a filing signed on December 7. It said that operations at certain PTx facilities were temporarily unavailable and that some customer orders were delayed. It expects a material effect on its results for the fourth quarter and full year of 2026, but not on its long-term financial condition.

The company believes the threat was contained within PTx. As of the filing, the full scope was not yet known. AGCO has not said who was responsible, how the intruder got in, or whether ransomware was used. No later update was found in searches on December 25, 2026.

## Technical Analysis

**Systems affected.** The filing refers to "certain business and manufacturing systems" of PTx. It does not name the systems, the sites, or the number of facilities.

**The business unit.** PTx was formed in 2024. It combines Precision Planting, an AGCO business, with PTx Trimble, a joint venture between AGCO and Trimble. Its products can also be added to equipment that farmers already own. AGCO has not said which part of PTx was affected.

**Containment.** AGCO says its investigation found no evidence of a wider compromise of its corporate environment.

**Products in use.** The company says there is no evidence that the quality or safety of PTx products already on the market was affected.

**Not disclosed.** No entry point, malware, or indicators of compromise have been published. The filing does not mention ransomware.

## Attack Chain

AGCO has described the results of the attack, not its steps.

### Stage 1: Unauthorized Access

A third party gained access to PTx business and manufacturing systems. The method and the starting date are not public.

### Stage 2: Detection and Response

AGCO detected the access on November 15 and activated its response and continuity plans.

### Stage 3: Disruption

Some facilities became unavailable, and orders were delayed. The company does not say whether the intruder caused this directly or whether systems were shut down as a precaution.

## Impact Assessment

**Operations.** Some PTx facilities were still unavailable when AGCO filed its report, about three weeks after detection. No restart date was given.

**Orders and revenue.** AGCO's ability to fill some PTx orders was affected. The company expects to recover a meaningful part of the delayed revenue as production increases and the backlog falls, but says the timing is uncertain. It gave no dollar figure or number of orders.

**Data.** AGCO told BleepingComputer that it had not identified any affected personal data belonging to employees, dealers, or customers. The investigation was still under way at that point.

**Other AGCO brands.** The filing reports disruption only at PTx.

## Attribution

No attacker has been named. The Record found no group claiming the attack as of December 8, and BleepingComputer also reported no ransomware claim that day. AGCO declined to speculate about who was behind it.

**Earlier attack.** AGCO was hit by ransomware in May 2022. It confirmed at the time that data had been taken and said that most affected production sites had resumed work within about two weeks. BleepingComputer notes that the BlackBasta group later claimed that attack. None of the sources reviewed connects the two events.

## Timeline

### 2026-11-15 — Unauthorized Access Detected

AGCO finds a third party in PTx systems.

### 2026-12-06 — Reportable Event Date

The filing gives this as the date of the event being reported.

### 2026-12-07 — Disclosure to Investors

AGCO reports the attack under Item 1.05 of Form 8-K, which covers material cybersecurity incidents.

### 2026-12-08 — Company Comments on Data

AGCO tells BleepingComputer that it has not identified affected personal data.

## Remediation & Mitigation

**Company response.** AGCO brought in outside advisors and notified law enforcement and its insurers. It says its investigation is continuing.

**For PTx customers and dealers.** AGCO has published no security steps for customers in the sources reviewed. As general advice, confirm order dates with a known contact, and check any message about changed payment details by calling a number already on file.

**For manufacturers.** The following is general advice:

1. Separate factory systems from office networks, and separate business units from each other.
2. Require multifactor authentication for remote access, including access used by suppliers and joint-venture partners.
3. Keep tested offline backups of order, planning, and production systems.
4. Plan how to take and fill orders by hand if those systems are unavailable.
5. When a business is acquired or a joint venture is formed, review its accounts, network links, and remote access.

## Sources & References

- [U.S. Securities and Exchange Commission: AGCO Corporation Form 8-K, Item 1.05](https://www.sec.gov/Archives/edgar/data/880266/000110465926135257/agco-20261206x8k.htm) — U.S. Securities and Exchange Commission, 2026-12-07
- [The Record: Farm equipment giant AGCO reports business and manufacturing disruption after cyberattack](https://therecord.media/agco-agriculture-company-ptx-hacked) — The Record, 2026-12-08
- [BleepingComputer: AGCO cyberattack disrupts manufacturing, delays customer orders](https://www.bleepingcomputer.com/news/security/agco-cyberattack-disrupts-manufacturing-delays-customer-orders/) — BleepingComputer, 2026-12-08
- [DysruptionHub: Cyber intrusion at AGCO's precision agriculture unit delays orders](https://dysruptionhub.com/agco-ptx-cyber-intrusion-delays-orders/) — DysruptionHub, 2026-12-07
- [AGCO Corporation: AGCO Provides Update on Recovery from Ransomware Cyber Attack](https://news.agcocorp.com/2022-05-16-AGCO-Provides-Update-on-Recovery-from-Ransomware-Cyber-Attack) — AGCO Corporation, 2022-05-16
- [AGCO via Nasdaq: AGCO Launches PTx, a Precision Ag Portfolio to Accelerate Technology Transformation](https://www.nasdaq.com/press-release/agco-launches-ptx-a-precision-ag-portfolio-to-accelerate-technology-transformation) — AGCO via Nasdaq, 2024-04-08

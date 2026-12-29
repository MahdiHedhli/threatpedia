---
eventId: "TP-2026-0520"
title: "North Carolina Ports Cyberattack"
date: 2026-08-04
attackType: "Cyberattack / Service Disruption"
severity: medium
sector: "Transportation"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "transnet-port-terminals-malware-2026"
tags:
  - "north-carolina-ports"
  - "maritime"
  - "ports"
  - "service-disruption"
  - "manual-operations"
  - "us-coast-guard"
sources:
  - url: "https://www.wect.com/2026/08/05/cyberattack-disrupts-operations-nc-ports-wilmington-morehead-city-charlotte/"
    publisher: "WECT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://maritime-executive.com/article/cyberattack-slows-operations-at-north-carolina-s-three-ports"
    publisher: "The Maritime Executive"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/cyberattack-north-carolina-ports"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/north-carolina-ports-cyberattack-coast-guard/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wxii12.com/article/north-carolina-ports-cyberattack-update-aug-7/73378112"
    publisher: "WXII"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.worldcargonews.com/business/2026/08/north-carolina-ports-restoring-gate-operations-after-cyber-attack/"
    publisher: "WorldCargo News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dysruptionhub.com/incidents/profiles/north-carolina-state-ports-authority-2026-01/"
    publisher: "DysruptionHub"
    publisherType: research
    reliability: R3
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ncports.com/about-the-ports/news/nc-ports-strengthens-foundation-for-future-growth-with-fy26-results/"
    publisher: "North Carolina Ports"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.news.uscg.mil/maritime-commons/Article/4247529/final-rule-cybersecurity-in-the-marine-transportation-system-implementation-tim/"
    publisher: "U.S. Coast Guard"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "North Carolina Ports described a systems-wide outage that delayed gates after an outside breach. It has not said whether the attacker or its own containment work stopped the systems."
---

## Summary

North Carolina Ports, the state authority that runs two seaports and an inland container terminal, was hit by a cyberattack on August 4, 2026. The breach disrupted the systems that process trucks at the gates of the Port of Wilmington, the Port of Morehead City, and the Charlotte Inland Port. Gates opened late, and staff in Wilmington processed trucks by hand.

A spokesperson said an outside actor or group had hacked the IT system. By August 5 the authority described the breach as contained and recovery as underway. Gates were listed on a normal schedule from August 6, though the authority still warned of delays while systems were being restored.

The authority has not explained how the attacker got in, whether ransomware was involved, or which systems were hit. No group had claimed the attack in the sources reviewed. The state's transportation and information technology departments and the U.S. Coast Guard were called in.

## Technical Analysis

Very little technical detail is public. The authority called the event a systems-wide outage and said its IT team had activated a cybersecurity contingency plan. The Record asked whether ransomware was involved and got no answer.

What the reports do establish is where the effect was felt. Gate processing generally depends on IT systems that match trucks, containers, and bookings. When those systems were unavailable, Wilmington moved to manual gate work so that the IT staff could focus on recovery.

DysruptionHub, which keeps records of disruptive cyber incidents, last updated its profile of the case on November 30. It lists the entry point, any malware, the length of the intrusion, and any effect on cranes or other industrial equipment as not established.

## Attack Chain

### Stage 1: Unauthorized Access

An outside party breached the authority's IT environment. The method has not been published.

### Stage 2: Disruption

The breach was detected late on August 4. Gate systems at all three facilities were affected, either by the attacker or by steps taken to contain the breach. The authority has not said which.

### Stage 3: Containment and Manual Work

The authority reported the breach as contained by the morning of August 5 and used manual processing during recovery.

## Impact Assessment

**Cargo movement.** Gates opened late on August 5, and truckers were told to expect delays. The Port of Wilmington typically handles more than 5,000 container gate moves a week, according to The Maritime Executive, so even a short outage can cause queues. The authority gave CyberScoop no estimate of the effect on truck or cargo traffic. It said vessel activity would proceed as scheduled. DysruptionHub says the authority later reported normal terminal operations, though no exact restoration date is public.

**Scale of the operator.** The two seaports moved 4.4 million short tons of bulk and breakbulk cargo in the 2026 fiscal year, according to the authority.

**Data.** Reports differ slightly. WECT reported on August 5 that the authority saw no sign, at that time, that sensitive data was compromised. The Maritime Executive, citing the broadcaster WCNC, said this was unclear. WorldCargo News wrote on August 7 that the authority had confirmed no data was compromised. No later statement with the result of an investigation was found.

## Attribution

No one has been identified. The Record found no claim by a hacking group as of August 6, and CyberScoop reported on August 7 that no public information tied the attack to a specific actor. DysruptionHub's profile lists no claim and no known ransom demand.

## Timeline

### 2026-08-04 — Attack Detected

The authority detects a breach late in the day.

### 2026-08-05 — Gates Delayed

All three facilities open late, and Wilmington uses manual processing. The authority confirms a cyberattack, says it is contained, and names the agencies that it contacted.

### 2026-08-06 — Delays Continue

The Record reports that gates will operate normally that day, with delays, and that some work is still done by hand.

### 2026-08-07 — Restoration Continues

The authority again lists a normal gate schedule at all three sites while systems are still being restored. The Coast Guard tells CyberScoop that it is coordinating with partner agencies.

## Remediation & Mitigation

The authority relied on a prepared contingency plan, state and federal support, and manual gate work. The Record reports that an outside forensics team was helping to assess and restore systems. The authority has not published lessons or technical guidance.

Rules for the sector are also changing. Under a Coast Guard regulation, reportable cyber incidents at covered maritime facilities have had to be reported to the National Response Center since July 16, 2025. Annual cybersecurity training was due for the first time by January 12, 2026. Covered operators must name a cybersecurity officer and submit a security plan by July 16, 2027.

Port and terminal operators can prepare with these general measures:

- Practice manual gate processing, including how to verify drivers, bookings, and container releases without the main system.
- Keep a recent offline copy of appointment, booking, and hold data.
- Separate gate, terminal, and office systems from each other and from equipment controls.
- Agree in advance on channels for telling truckers, shipping lines, and rail partners about delays.
- Preserve logs and system images before rebuilding, so that the cause and any data theft can be determined.

Shippers and truckers should confirm changed payment details or release instructions by phone after such an event, since criminals may exploit the confusion.

## Sources & References

- [WECT: Cyberattack disrupts operations at NC Ports in Wilmington, Morehead City and Charlotte](https://www.wect.com/2026/08/05/cyberattack-disrupts-operations-nc-ports-wilmington-morehead-city-charlotte/) — WECT, 2026-08-05
- [The Maritime Executive: Cyberattack Slows Operations at North Carolina's Three Ports](https://maritime-executive.com/article/cyberattack-slows-operations-at-north-carolina-s-three-ports) — The Maritime Executive, 2026-08-05
- [The Record: Cyberattack on North Carolina Ports 'contained' as Coast Guard, state officials investigate](https://therecord.media/cyberattack-north-carolina-ports) — The Record, 2026-08-06
- [CyberScoop: Coast Guard says it is monitoring cyberattack that disrupted North Carolina's ports](https://cyberscoop.com/north-carolina-ports-cyberattack-coast-guard/) — CyberScoop, 2026-08-07
- [WXII: North Carolina Ports cyberattack update | Gates at Port of Wilmington, Morehead City, and Charlotte Inland operating normal](https://www.wxii12.com/article/north-carolina-ports-cyberattack-update-aug-7/73378112) — WXII, 2026-08-07
- [WorldCargo News: North Carolina Ports restoring gate operations after cyber attack](https://www.worldcargonews.com/business/2026/08/north-carolina-ports-restoring-gate-operations-after-cyber-attack/) — WorldCargo News, 2026-08-07
- [DysruptionHub: Cyberattack disrupts North Carolina Ports operations](https://dysruptionhub.com/incidents/profiles/north-carolina-state-ports-authority-2026-01/) — DysruptionHub, 2026-11-30
- [North Carolina Ports: NC Ports Strengthens Foundation for Future Growth with FY26 Results](https://ncports.com/about-the-ports/news/nc-ports-strengthens-foundation-for-future-growth-with-fy26-results/) — North Carolina Ports, 2026-07-28
- [U.S. Coast Guard: Final Rule: Cybersecurity in the Marine Transportation System – Implementation Timeline](https://www.news.uscg.mil/maritime-commons/Article/4247529/final-rule-cybersecurity-in-the-marine-transportation-system-implementation-tim/) — U.S. Coast Guard, 2025-07-16

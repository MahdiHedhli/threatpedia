---
eventId: "TP-2026-0556"
title: "Orlando Health Cyberattack and System Outage, December 2026"
date: 2026-12-20
attackType: "Cyberattack / System Outage"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "artex-agentic-framework-intrusion-wave-2026"
  - "change-healthcare-ransomware-2024"
tags:
  - "orlando-health"
  - "baptist-health"
  - "healthcare"
  - "hospital"
  - "florida"
  - "alabama"
  - "artex"
  - "system-outage"
  - "vortex"
sources:
  - url: "https://www.orlandohealth.com/updates"
    publisher: "Orlando Health"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://www.ic3.gov/CSA/2026/261113.pdf"
    publisher: "Federal Bureau of Investigation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.clickorlando.com/news/local/2026/12/25/orlando-health-confirms-cyberattack-from-ai-powered-hacking-tool/"
    publisher: "WKMG News 6"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://baynews9.com/fl/tampa/news/2026/12/25/orlando-health-confirms-it-defended-against-cyberattack"
    publisher: "Spectrum Bay News 9"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/us/articles/orlando-health-confirms-cyberattack-nurse-044129834.html"
    publisher: "WFTV"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.clickorlando.com/news/local/2026/12/24/before-orlando-health-cyber-event-extortion-group-executed-data-breach-lawsuit-says/"
    publisher: "WKMG News 6"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/orlando-health-cyber-incident/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://healthcareitnews.com/news/cybersecurity-roundup-advancedmd-wellsky-and-orlando-health-deal-attacks"
    publisher: "Healthcare IT News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wbrc.com/2026/12/21/baptist-health-hospitals-recovering-after-cyber-event/"
    publisher: "WBRC"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wdbo.com/news/local/orlando-health-mychart-portal-back-online-patients-say-problems-persist/RN3YIEHWH5BILMFELW7ZB5EKUM/"
    publisher: "WDBO"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://mynews13.com/fl/orlando/news/2026/12/23/orlando-health-offers-few-answers-as-cyber-event-stretches-into-third-day"
    publisher: "Spectrum News 13"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cfpublic.org/health/2026-12-21/orlando-health-hit-with-system-outage-in-cyber-event"
    publisher: "Central Florida Public Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wesh.com/article/orlando-health-cyberattack-contained-system-restoration/74796422"
    publisher: "WESH"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-26"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://complexdiscovery.com/orlando-health-blames-artex-starts-epic-recovery-and-leaves-patient-data-question-open/"
    publisher: "ComplexDiscovery"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-28"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1588.002"
    techniqueName: "Tool"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: probable
    evidence: "Orlando Health says it is defending against Artex, which it calls an AI-enabled hacking tool. The FBI describes ARTEX as an openly published penetration-testing platform that threat actors have adopted. The hospital system has not released technical evidence."
---

## Summary

Orlando Health, a hospital system based in Florida, took some of its technology offline on the evening of December 20, 2026, to defend against a cyberattack. Phone lines and electronic systems failed at hospitals and clinics in Florida, and its Baptist Health affiliate in Alabama was also disrupted. Staff turned to paper records.

For four days the organization spoke only of a "cyber event." On December 24, it confirmed a cyberattack and said it was defending selected systems against Artex, an AI-enabled hacking tool. It has not said who was using the tool, how they got in, or whether patient information was taken.

On December 26, Orlando Health said it believed the incident was contained. By December 28, it had begun the first step toward bringing its Epic patient records system back in a limited form, and all of its emergency rooms in Florida were open. The MyChart patient portal has been partly working since December 24; at that point, appointment scheduling, bill payment, and prescription refill requests were still unavailable. No completion date had been found as of 2026-12-29.

An extortion group called Vortex had claimed a month earlier to have stolen data from Orlando Health. That claim is unverified, and nothing published so far connects it to the outage.

## Technical Analysis

Little technical information is public. What follows separates what Orlando Health has said from what others report.

**Stated by Orlando Health.** The shutdown was a deliberate decision by the organization, made to protect patients, staff, and the health system. Its update page attributes the cyberattack to Artex and says outside experts are helping with recovery. The page does not list the systems that were turned off.

**Reported by staff and local media.** Employees told Spectrum News that they lost access to Epic, the software that holds patient records, and worked with pen and paper. Orlando Health's updates of December 27 and 28 show that Epic was still being restored: the list of current hospital patients was being reloaded and checked before limited use could resume.

**What Artex is.** ARTEX is an open-source penetration-testing platform, published in July 2026, in which AI agents plan and run parts of an intrusion. Its developer removed the original repository in October, but copies still circulate. The FBI warned on November 13 that malicious actors had used it since at least August, and it listed healthcare among the affected sectors. Many unrelated groups use the tool, so its name does not identify an attacker. Background is in [the ARTEX intrusion wave](/campaigns/artex-agentic-framework-intrusion-wave-2026/).

**Not established as of December 29, 2026:**

- how the attacker gained access, and when
- whether ransomware was used
- whether files were copied
- how Orlando Health identified the tool; no indicators or outside analysis have been published

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Activity on the Network

Orlando Health attributes the attack to the Artex tool. It has not described what the attacker did or which systems were reached.

### Stage 3: Defensive Shutdown

On the evening of December 20, the organization took selected systems offline. At least part of the disruption therefore came from the response and not directly from the attacker.

### Stage 4: Recovery

The patient portal returned in limited form on December 24. On December 26, the organization said it was seeking confirmation from consultants that its systems were clean before it planned restoration with vendors, including Epic. On December 28, it said five hospitals had finished reconciling their patient lists in Epic and six more were close.

## Impact Assessment

**Hospitals.** The system has 28 hospitals across Florida, Alabama, and Puerto Rico, according to The HIPAA Journal, although other counts differ. Neither Orlando Health nor Baptist Health has said how many sites were affected. WBRC, a Birmingham station, reported that Orlando Health owns six hospitals in Alabama. No source consulted describes the effect in Puerto Rico.

**Patient care, December 21 to 24:**

- Some surgeries were postponed, and some appointments moved into January.
- Patients with December 22 appointments were told to come in unless they were contacted.
- Imaging centers stayed open but could not confirm appointments electronically. Patients without a paper order were told that staff could ask the referring provider for a verbal one.
- Callers still reported dropped calls on December 24.

**Emergency services.** Orange County Fire Rescue said on December 21 that the event was not affecting care by its ambulance crews. Orlando Health's statement that emergency rooms are open covers Florida only. No report of ambulance diversion was found.

**Data.** Orlando Health had not said whether personal or medical information was exposed as of its December 28 update. No breach count exists.

**Lawsuits.** Two proposed class actions filed on December 23 allege that weak security allowed a data breach. Local stations report that the filings cite the Vortex claim described below. A third proposed class action, brought by an employee and reported on December 24, alleges that the organization had no sufficiently independent way to reach essential information during the outage. These are allegations. Orlando Health had not commented on the merits.

## Attribution

No person, group, or country has been publicly blamed. Naming Artex identifies a tool, not its operator.

**The Vortex claim.** Vortex is a ransomware and data extortion group that The HIPAA Journal says emerged in September 2026. On November 19, it listed Orlando Health on its leak site and claimed 10.91 GB of data in more than 21,000 files. Orlando Health has not confirmed this. The HIPAA Journal found no indication that the claim is related to the outage. Some legal and press coverage presents the two together, but the sequence alone does not show a link.

## Timeline

### 2026-11-13 — FBI Alert on ARTEX

The FBI warned organizations about the tool and named healthcare among the targeted sectors.

### 2026-11-19 — Vortex Claim

The group listed Orlando Health on its leak site.

### 2026-12-20 — Systems Taken Offline

Orlando Health shut off selected systems in the evening. It announced a "cyber event" that night.

### 2026-12-21 — Wide Disruption

Hospitals and offices worked on paper. Baptist Health in Alabama was also affected.

### 2026-12-23 — First Lawsuits

Two proposed class actions were filed. Some patients and staff still had no access to medical records.

### 2026-12-24 — Cyberattack Confirmed

Orlando Health named Artex and reported that MyChart was back with limited functions. A third proposed class action, from an employee, was reported the same day.

### 2026-12-26 — Containment Reported

Orlando Health said it believed the incident was contained and that it was working to have its systems confirmed as clean.

### 2026-12-28 — Epic Recovery Begins

Five hospitals completed the first step toward limited use of Epic. Full recovery had not been announced.

## Remediation & Mitigation

**For patients**

1. Use orlandohealth.com/updates for current information. In an emergency, call 911 or go to an open emergency room.
2. Expect to handle refills, bills, and scheduling outside MyChart until those functions return. Bring medication lists and paper orders.
3. Be wary of unexpected calls, texts, or e-mails. Orlando Health warns that scammers use such events to pose as hospital staff and ask for money or personal information.
4. No notice of a personal data breach had been found as of December 29. If one arrives, follow it and confirm it through the official website.

**For other healthcare organizations.** The FBI's ARTEX alert is general guidance, not a finding about this case. It advises organizations to:

- inventory internet-facing applications, including those of partners and old systems, and limit administrative interfaces to trusted networks
- apply least privilege to applications with broad permissions and watch for new credentials and role changes
- find and rotate secrets stored in code repositories
- set rate limits and alerts for rapid sequential record lookups
- save sign-in and audit logs before cleanup, without delaying urgent containment
- check listed addresses against current data before blocking, because addresses are reassigned

This outage also shows the value of rehearsed downtime procedures: phones that do not depend on the main network, printed orders and medication lists, and a way for clinics, insurers, and pharmacies to reach staff.

## Sources & References

- [Orlando Health: Updates](https://www.orlandohealth.com/updates) — Orlando Health, 2026-12-28
- [Federal Bureau of Investigation: Threat Overview of ARTEX Autonomous Penetration Testing Framework](https://www.ic3.gov/CSA/2026/261113.pdf) — Federal Bureau of Investigation, 2026-11-13
- [WKMG News 6: Orlando Health confirms cyberattack from A.I.-powered hacking tool](https://www.clickorlando.com/news/local/2026/12/25/orlando-health-confirms-cyberattack-from-ai-powered-hacking-tool/) — WKMG News 6, 2026-12-24
- [Spectrum Bay News 9: Orlando Health confirms it took systems offline to defend against cyberattack](https://baynews9.com/fl/tampa/news/2026/12/25/orlando-health-confirms-it-defended-against-cyberattack) — Spectrum Bay News 9, 2026-12-24
- [WFTV: Orlando Health confirms cyberattack, nurse sues hospital over system outage](https://www.yahoo.com/news/us/articles/orlando-health-confirms-cyberattack-nurse-044129834.html) — WFTV, 2026-12-25
- [WKMG News 6: Before Orlando Health cyber event, extortion group executed data breach, lawsuit says](https://www.clickorlando.com/news/local/2026/12/24/before-orlando-health-cyber-event-extortion-group-executed-data-breach-lawsuit-says/) — WKMG News 6, 2026-12-24
- [The HIPAA Journal: Orlando Health Discloses Cyber Incident Affecting Florida and Alabama Hospitals](https://www.hipaajournal.com/orlando-health-cyber-incident/) — The HIPAA Journal, 2026-12-23
- [Healthcare IT News: Cybersecurity roundup: AdvancedMD, WellSky and Orlando Health deal with attacks](https://healthcareitnews.com/news/cybersecurity-roundup-advancedmd-wellsky-and-orlando-health-deal-attacks) — Healthcare IT News, 2026-12-23
- [WBRC: Baptist Health hospitals recovering after 'cyber event'](https://www.wbrc.com/2026/12/21/baptist-health-hospitals-recovering-after-cyber-event/) — WBRC, 2026-12-21
- [WDBO: Orlando Health MyChart portal back online, but patients say problems persist](https://www.wdbo.com/news/local/orlando-health-mychart-portal-back-online-patients-say-problems-persist/RN3YIEHWH5BILMFELW7ZB5EKUM/) — WDBO, 2026-12-24
- [Spectrum News 13: Orlando Health offers few answers as 'cyber event' stretches into 3rd day](https://mynews13.com/fl/orlando/news/2026/12/23/orlando-health-offers-few-answers-as-cyber-event-stretches-into-third-day) — Spectrum News 13, 2026-12-23
- [Central Florida Public Media: Orlando Health hit with system outage in 'cyber event'](https://www.cfpublic.org/health/2026-12-21/orlando-health-hit-with-system-outage-in-cyber-event) — Central Florida Public Media, 2026-12-21
- [WESH: Orlando Health says cyberattack contained, prepares for system restoration](https://www.wesh.com/article/orlando-health-cyberattack-contained-system-restoration/74796422) — WESH, 2026-12-26
- [ComplexDiscovery: Orlando Health blames ARTEX, starts Epic recovery and leaves patient data question open](https://complexdiscovery.com/orlando-health-blames-artex-starts-epic-recovery-and-leaves-patient-data-question-open/) — ComplexDiscovery, 2026-12-28

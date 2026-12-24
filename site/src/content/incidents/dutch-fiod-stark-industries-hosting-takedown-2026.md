---
eventId: TP-2026-0062
title: Dutch FIOD Seizes 800 Servers in Suspected Sanctions-Evasion Case
date: 2026-05-22
attackType: Law Enforcement Disruption
severity: high
sector: Cybercrime Infrastructure / Internet Infrastructure
geography: Netherlands / European Union
threatActor: Unknown
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-06-04
generation:
  provider: OpenAI
  model: Codex GPT-5.3 Spark
  tool: scripts/pipeline-run-task
  agent: dangermouse-bot
cves: []
relatedSlugs: []
tags:
  - law-enforcement
  - sanctions
  - bulletproof-hosting
  - infrastructure-seizure
  - fiod
  - stark-industries
  - worktitans
  - mirhosting
  - russia-linked
sources:
  - url: https://www.fiod.nl/fiod-houdt-twee-verdachten-aan-wegens-overtreding-sanctiewetgeving/
    publisher: Fiscal Information and Investigation Service
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-22"
    accessDate: "2026-12-24"
    archived: false
  - url: https://therecord.media/dutch-authorities-arrest-suspects-over-russian-cyber-operations
    publisher: The Record
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2026/05/netherlands-seizes-800-servers-arrests-2-for-aiding-cyberattacks/
    publisher: KrebsOnSecurity
    publisherType: research
    reliability: R2
    publicationDate: "2026-05-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.securityweek.com/admins-of-bulletproof-hosting-service-used-by-russian-hackers-arrested-in-netherlands/
    publisher: SecurityWeek
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-26"
    accessDate: "2026-12-24"
    archived: false
  - url: https://webhosting.today/2026/05/25/dutch-authorities-dismantle-stark-industries-the-rebrand-didnt-save-it/
    publisher: WebHosting.today
    publisherType: media
    reliability: R3
    publicationDate: "2026-05-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.datacenterdynamics.com/en/news/colo-provider-mirhosting-sees-equipment-disconnected-at-netherlands-data-center/
    publisher: DatacenterDynamics
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-18"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1583.004
    techniqueName: "Server"
    tactic: Resource Development
    attack-version: "v19"
    confidence: possible
    evidence: FIOD reported seizing more than 800 servers in a case about a hosting company that it says facilitated cyberattacks and disinformation.
---

## Summary

On May 18, 2026, the Dutch Fiscal Information and Investigation Service (FIOD) arrested two men and seized more than 800 servers in an investigation into suspected violations of sanctions law. It announced the case on May 22.

FIOD alleges that, around the time the European Union sanctioned a web-hosting company in May 2025, much of that company's infrastructure was moved to a new Dutch company acting as a front. FIOD named neither the companies nor the suspects. News organizations identified the sanctioned company as Stark Industries Solutions and the Dutch companies as WorkTitans and MIRhosting.

MIRhosting has denied the allegations. No conviction has been reported.

## Technical Analysis

FIOD says the sanctioned hosting company was founded on February 10, 2022, two weeks before Russia's full-scale invasion of Ukraine, and was used for interference, cyberattacks, and disinformation aimed at the European Union. The EU listed it on May 20, 2025.

According to FIOD, the 57-year-old suspect, from Amsterdam, is the director and indirect sole shareholder of the new Dutch company. The 39-year-old suspect, from The Hague, is the director and sole shareholder of a second company that is said to have connected the first one's servers to the internet.

WebHosting.today reported the sequence of the move. A network number, AS44477, passed to PQ Hosting Plus in Moldova on May 16, 2025, four days before the sanctions. On May 29, the brand THE.Hosting was announced, and address ranges moved to AS209847 under WorkTitans. The outlet cited GreyNoise, which found the same network fingerprints on both networks later that year.

Press reports connect the infrastructure to denial-of-service attacks attributed to NoName057(16) and to Reliable Recent News, a site linked to the Doppelgänger disinformation campaign. FIOD's statement names no group.

## Attack Chain

This was a hosting and sanctions case, not a single intrusion. The stages follow FIOD's allegations.

### Stage 1: Hosting

A company founded in 2022 provides infrastructure used for cyberattacks and disinformation.

### Stage 2: Transfer Around the Sanctions

Much of the infrastructure moves to a new Dutch company at about the time of the EU listing.

### Stage 3: Continued Connectivity

A second Dutch company keeps the servers online.

### Stage 4: Seizure

FIOD searches three business premises in Enschede and Almere and two data centers in Dronten and Schiphol-Rijk, and takes the servers, business records, laptops, and phones.

## Impact Assessment

FIOD took more than 800 servers. KrebsOnSecurity quoted a notice telling customers that data on the seized machines was lost and could not be recovered.

DatacenterDynamics reported in June 2026 that the data center operator nLighten had ended its relationship with MIRhosting. Power to equipment of MIRhosting's colocation customers at an nLighten site in Amsterdam had been cut on June 2, and the hosting company AlexHost said its servers in the Netherlands went offline.

FIOD did not publish a list of attacks, victims, or customers tied to the servers. An address in the companies' ranges does not by itself show malicious use.

## Attribution

The companies were named by de Volkskrant and Correctiv, whose reporting The Record and SecurityWeek cite. Being named in press coverage is not a finding of guilt.

MIRhosting said it only supplied space, power, and network connections, had no access to customer data, was cooperating with the authorities, and had suspended services to WorkTitans. Its operator told KrebsOnSecurity that the move to THE.Hosting was not meant to evade sanctions, and that hardware and customers had moved before they took effect. The Record said WorkTitans did not answer its questions, and KrebsOnSecurity said the same of its owner.

FIOD calls the two men suspects; KrebsOnSecurity wrote that they face charges of violating sanctions law. A search on December 24, 2026, found no later public report on a trial or on their custody.

## Timeline

### 2022-02-10 — Hosting Company Founded

FIOD gives this as the founding date of the company later sanctioned.

### 2025-05-20 — EU Sanctions

The European Union lists the hosting company.

### 2025-05-29 — THE.Hosting Brand Announced

The successor brand appears, according to WebHosting.today.

### 2026-05-18 — Arrests and Searches

Two men are arrested and more than 800 servers are seized.

### 2026-05-22 — FIOD Announcement

The agency publishes the case without naming the companies.

## Remediation & Mitigation

Organizations in the European Union that buy hosting or connectivity should check suppliers and resellers against the EU sanctions list, including companies formed shortly before or after a listing that took over the same address ranges or customers.

Network defenders who block or monitor hosting providers by network number should recheck those lists after a rebrand, because address ranges can move to a new operator. Keep logs of past traffic to the ranges involved in case investigators publish more detail.

## Sources & References

- [Fiscal Information and Investigation Service: FIOD houdt twee verdachten aan wegens overtreding sanctiewetgeving](https://www.fiod.nl/fiod-houdt-twee-verdachten-aan-wegens-overtreding-sanctiewetgeving/) — Fiscal Information and Investigation Service, 2026-05-22
- [The Record: Dutch authorities arrest men suspected of providing infrastructure for Russian cyber operations](https://therecord.media/dutch-authorities-arrest-suspects-over-russian-cyber-operations) — The Record, 2026-05-25
- [KrebsOnSecurity: Netherlands Seizes 800 Servers, Arrests 2 for Aiding Cyberattacks](https://krebsonsecurity.com/2026/05/netherlands-seizes-800-servers-arrests-2-for-aiding-cyberattacks/) — KrebsOnSecurity, 2026-05-25
- [SecurityWeek: Admins of Bulletproof Hosting Service Used by Russian Hackers Arrested in Netherlands](https://www.securityweek.com/admins-of-bulletproof-hosting-service-used-by-russian-hackers-arrested-in-netherlands/) — SecurityWeek, 2026-05-26
- [WebHosting.today: Dutch Authorities Dismantle Stark Industries. The Rebrand Didn't Save It.](https://webhosting.today/2026/05/25/dutch-authorities-dismantle-stark-industries-the-rebrand-didnt-save-it/) — WebHosting.today, 2026-05-25
- [DatacenterDynamics: Colo provider MIRhosting sees equipment disconnected at Netherlands data center](https://www.datacenterdynamics.com/en/news/colo-provider-mirhosting-sees-equipment-disconnected-at-netherlands-data-center/) — DatacenterDynamics, 2026-06-18

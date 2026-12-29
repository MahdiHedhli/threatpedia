---
eventId: "TP-2026-0492"
title: "Reported Breach of the US Air Force's Cloud One Platform"
date: 2026-11-27
attackType: "Unauthorized Access"
severity: high
sector: "Government"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "us-cyber-command-development-environment-intrusions-2026"
  - "defense-manpower-data-center-breach-2026"
  - "fbi-ncic-reported-hack-2026"
tags:
  - "us-air-force"
  - "cloud-one"
  - "department-of-defense"
  - "cloud-security"
  - "federal-government"
  - "unauthorized-access"
sources:
  - url: "https://www.insurancejournal.com/news/national/2026/11/30/893864.htm"
    publisher: "Reuters via Insurance Journal"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aflcmc.af.mil/NEWS/Article/3903974/cloud-one-expands-in-midst-of-great-power-competition/"
    publisher: "Air Force Life Cycle Management Center"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://siliconangle.com/2026/11/27/hackers-reportedly-breach-key-us-air-force-cloud-platform/"
    publisher: "SiliconANGLE"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dysruptionhub.com/us-air-force-cloud-one-cyberattack/"
    publisher: "DysruptionHub"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://defensescoop.com/2026/12/04/cyber-experts-call-for-accountability-following-cloud-one-breach/"
    publisher: "DefenseScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nextgov.com/cybersecurity/2026/12/cyber-command-other-defense-department-systems-targeted-foreign-hackers-people-familiar-say/417722/"
    publisher: "Nextgov/FCW"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://federalnewsnetwork.com/defense-main/2026/12/air-force-steps-up-logistics-it-reviews-after-cloud-breach/"
    publisher: "Federal News Network"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "One unnamed source told Reuters that the intruders exploited a software vulnerability. The vulnerability has not been identified, and the reports do not say whether the affected software faced the internet."
---

## Summary

Hackers broke into Cloud One, the US Air Force's main cloud hosting platform, according to a Reuters report of November 27, 2026, that cited people familiar with the matter. Cloud One hosts applications for personnel, pay, logistics, and maintenance, and other parts of the Department of Defense use it as well.

No formal Air Force statement confirming the breach was found. The service told Reuters that it does not comment on the security or operational status of specific systems. Reuters could not establish who was responsible, how far the intrusion went, or whether data was stolen. An unnamed source told the Associated Press (AP) that classified and mission-critical systems were not compromised.

On December 16, Federal News Network reported that the Air Force was reviewing hundreds of its logistics systems after the breach. James Kelly, the official who oversees technology for the logistics, engineering, and force protection branch, said the logistics community moved early to limit disruption, but declined to discuss specifics of the breach.

Almost everything known about the intrusion itself comes from unnamed sources. No official account of the cause or the damage was found in a search on December 25, 2026.

## Technical Analysis

### What Cloud One is

The Air Force describes Cloud One as a program that gives Department of Defense application owners a single place to obtain commercial cloud services. It draws on four providers: Amazon Web Services, Microsoft Azure, Google Cloud, and Oracle Cloud Infrastructure. A 2024 article from the Air Force Life Cycle Management Center says it can host workloads classified up to secret and serves all military services.

Leidos became prime contractor in May 2026, taking over from SAIC. Leidos referred DefenseScoop's questions to the Air Force, and SAIC declined to comment.

### What the reports say

| Question | What has been reported | Who said it |
| --- | --- | --- |
| How was it found? | During work to upgrade the platform, within about a month before the report | Reuters sources |
| How did the intruders get in? | Through a software vulnerability that has not been identified | One Reuters source |
| What did they reach? | The platform's control plane, which manages the rest of the system | One Reuters source |
| Was data stolen? | Not known | Reuters |
| Were classified systems affected? | No | An unnamed source, to the AP |
| Who is investigating? | US Cyber Command was asked to help assess the damage | One Reuters source |

A control plane is the administrative layer of a cloud environment. Access to it can be more serious than access to a single application, because it is used to manage many of them. That is a general point. No report shows what the intruders did with the access.

### When it began

The start date is unclear. DysruptionHub reports that the AP's source dated the intrusion to early 2026, and DefenseScoop also says the intruders got in earlier in the year. The Reuters sources spoke only about when it was discovered. If both accounts are right, the intruders had access for months before they were found, but no official has confirmed that.

## Attack Chain

This outline rests on unnamed sources quoted in the press.

### Stage 1: Initial access

Intruders reportedly exploited an unidentified software vulnerability. The AP's source places the intrusion in early 2026.

### Stage 2: Access to the management layer

They reportedly reached the Cloud One control plane.

### Stage 3: Discovery

The intrusion was found during an upgrade, within about a month before November 27.

### Stage 4: Response

Work to move more applications to the platform was paused, updates to hosted applications were held, and some users lost administrator rights, according to Reuters sources. Any later actions by the intruders have not been reported.

## Impact Assessment

**Operations.** An unnamed defense official told NewsNation that Cyber Command and other teams had dealt with the threat and that mission-critical applications kept running, according to DysruptionHub. As of November 30, the Air Force had not said whether the restrictions on Cloud One had been lifted. In mid-December it declined to tell Federal News Network what it was doing to recover.

**Data.** Reuters wrote that the breach could put sensitive tactical, personnel, and logistics information at risk. That describes what the platform holds. It is not a finding that such information was taken, and no notice to affected personnel was found.

**Oversight.** The founder of the program, former Air Force chief software officer Nicolas Chaillan, told DefenseScoop that the service had not met his requirements for continuous monitoring. Other specialists quoted by DefenseScoop called for more accountability from vendors. These are outside opinions, not investigation results.

## Attribution

No group or country has been named in connection with the Cloud One breach. Reuters could not identify the hackers.

The report came during a run of incidents at US agencies. BleepingComputer said it was unclear whether they were connected, and that it was not known whether ARTEX, an open-source penetration testing framework named in reports about some of the other cases, was used against the Air Force.

Nextgov/FCW reported on December 10 that Chinese government-linked hackers were suspected in separate intrusions affecting Cyber Command. It listed Cloud One among platforms believed to be affected when the Department of Defense ordered some software development environments offline, and said it was unclear whether the events were directly connected. The suspicion about Cyber Command should not be carried over to Cloud One.

## Timeline

### 2026-05 — Contractor change
Leidos takes over from SAIC as prime contractor for Cloud One.

### Month before 2026-11-27 — Discovery, by Reuters' account
The intrusion is found during an upgrade. The AP's source places the start of the intrusion in early 2026.

### 2026-11-27 — First report
Reuters reports the breach. The Air Force declines to discuss the status of specific systems.

### 2026-11-30 — Limits of the impact described
DysruptionHub summarizes comments from unnamed officials that mission-critical applications kept operating and that classified systems were not affected.

### 2026-12-04 — No official account
DefenseScoop reports that the Air Force has not commented publicly on the breach beyond its standard statement.

### 2026-12-10 — Wider defense network events
Nextgov/FCW reports intrusions affecting Cyber Command and says a link to Cloud One is unclear. A department official says the development environment affected in that case has been restored and patched and that no effect on classified networks was found.

### 2026-12-16 — Logistics systems under review
Federal News Network reports that the Air Force is checking the security of hundreds of logistics systems as it renews their authority to operate.

## Remediation & Mitigation

The Air Force said only that it takes prudent measures to protect its information, systems, and mission capabilities. The reported steps are the pause on migrations, the hold on updates, the removal of some administrator rights, Cyber Command's involvement, and the review of logistics systems.

No vulnerability, indicator, or guidance specific to this breach has been published. The points below are general practice for organizations that run a shared cloud platform:

- Give control plane administrator rights to as few accounts as possible, grant them only for the time needed, and require phishing-resistant multifactor authentication.
- Send management activity logs to a separate account that platform administrators cannot change, and alert on new roles, keys, and trust relationships.
- Separate hosted applications from one another so that access to the platform layer does not open all of them.
- Plan how urgent security updates will reach hosted applications if normal deployment has to stop during an investigation.
- If the management layer may have been accessed, replace the credentials and keys it could read, and review changes back to the earliest possible date of entry.

## Sources & References

- [Reuters via Insurance Journal: Hackers Breach Air Force Flagship Cloud One Computing Platform](https://www.insurancejournal.com/news/national/2026/11/30/893864.htm) — Reuters via Insurance Journal, 2026-11-30
- [Air Force Life Cycle Management Center: Cloud One expands in midst of Great Power Competition](https://www.aflcmc.af.mil/NEWS/Article/3903974/cloud-one-expands-in-midst-of-great-power-competition/) — Air Force Life Cycle Management Center, 2024-09-12
- [BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach](https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/) — BleepingComputer, 2026-11-27
- [SiliconANGLE: Hackers reportedly breach key US Air Force cloud platform](https://siliconangle.com/2026/11/27/hackers-reportedly-breach-key-us-air-force-cloud-platform/) — SiliconANGLE, 2026-11-27
- [DysruptionHub: Pentagon says it mitigated U.S. Air Force Cloud One cyberattack](https://dysruptionhub.com/us-air-force-cloud-one-cyberattack/) — DysruptionHub, 2026-11-30
- [DefenseScoop: Cyber experts call for accountability following Cloud One breach](https://defensescoop.com/2026/12/04/cyber-experts-call-for-accountability-following-cloud-one-breach/) — DefenseScoop, 2026-12-04
- [Nextgov/FCW: Cyber Command, other Defense Department systems targeted by foreign hackers, people familiar say](https://www.nextgov.com/cybersecurity/2026/12/cyber-command-other-defense-department-systems-targeted-foreign-hackers-people-familiar-say/417722/) — Nextgov/FCW, 2026-12-10
- [Federal News Network: Air Force steps up logistics IT reviews after cloud breach](https://federalnewsnetwork.com/defense-main/2026/12/air-force-steps-up-logistics-it-reviews-after-cloud-breach/) — Federal News Network, 2026-12-16

---
eventId: "TP-2026-0562"
title: "USPS Cybersecurity Incident Claimed by The Cabal"
date: 2026-12-22
attackType: "Unauthorized Access"
severity: medium
sector: "Government / Postal Services"
geography: "United States"
threatActor: "The Cabal (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "the-cabal"
  - "doordash-data-breach-2026"
  - "nestle-data-breach-2026"
tags:
  - "usps"
  - "postal-service"
  - "the-cabal"
  - "data-extortion"
  - "unverified-claim"
  - "postalone"
  - "government"
  - "united-states"
sources:
  - url: "https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.staradvertiser.com/2026/12/22/breaking-news/usps-tackles-cyber-incident-in-wake-of-hacking-group-claims/"
    publisher: "Honolulu Star-Advertiser"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/usps-contained-cyberattack-after-suspicious-activity"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberscoop.com/usps-confirms-cyberattack-the-cabal-extortion-group-data-theft/"
    publisher: "CyberScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govinfosecurity.com/usps-hit-by-emerging-data-extortion-group-a-33790"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itpro.com/cybersecurity/usps-cyber-attack-postal-service-launches-probe-following-hacker-breach-claims"
    publisher: "ITPro"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.clearancejobs.com/2026/12/24/usps-faces-unverified-breach-claims-as-hackers-allegedly-steal-databases/"
    publisher: "ClearanceJobs"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/"
    publisher: "KELA"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.usps.com/2026/12/14/this-is-the-season-for-holiday-text-scams/"
    publisher: "U.S. Postal Service"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.uspsoig.gov/sites/default/files/reports/2025-11/fy2025_fall_sarc.pdf"
    publisher: "USPS Office of Inspector General"
    publisherType: government
    reliability: R1
    publicationDate: "2025-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://about.usps.com/news/electronic-press-kits/faq/welcome.htm"
    publisher: "U.S. Postal Service"
    publisherType: government
    reliability: R1
    publicationDate: "2014-12-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "BleepingComputer and CyberScoop report that The Cabal demands payment over data it says it took from USPS. USPS has not confirmed that data was stolen."
---

## Summary

The United States Postal Service (USPS) said on December 22, 2026, that it had found suspicious activity, investigated it, and contained the incident. Three days earlier an extortion group called [The Cabal](/threat-actors/the-cabal/) had listed USPS on its leak site and claimed to hold stolen databases.

Two points have to be kept apart. USPS confirmed an incident. It did not confirm that any data was taken, did not name The Cabal, and gave no date for the intrusion. The group's claims had not been verified in any of the sources reviewed as of December 25, 2026.

USPS said it had no sign of a widespread attack on its enterprise and that its systems remained available and operational.

## Technical Analysis

**What USPS has said.** The agency gave its statement to several news outlets. No version on a USPS website was found as of December 25. According to the statement, USPS started its incident response procedures when it identified the activity, worked to contain and remediate it, and has put fixes in place. The agency qualified its assessment as based on the investigation so far.

**What USPS has not said.** Reuters reported that the agency would not answer whether data was stolen, when it learned of the incident, or whether a recent Microsoft software flaw was involved. It has not named the affected systems or explained how anyone got in.

**What the group claims.** The Cabal listed USPS on December 19. Reports on the listing describe:

- records of business mailers, including data from PostalOne, a USPS service for business customers
- customer business location ID numbers and corporate locations
- verified addresses and other customer records
- an employee directory
- postage transactions and check payments
- login details, including at least 5,700 passwords in plain text

ITPro reported that the group claimed ten databases. The group says it holds them in full.

**The sample.** Reports differ on whether anything was released. BleepingComputer described a 7.7 MB archive of samples that the group would hand over only for payment, and CyberScoop also said payment was demanded for a sample. Reuters said no samples were posted. The Record said a small sample was posted. None of them reported checking the data and finding it genuine.

## Attack Chain

USPS has published no technical account, so the steps of the intrusion are unknown.

### Stage 1: Entry

Not disclosed. Reuters asked about the Microsoft software flaw that affected at least 80 government agencies and got no answer. Nothing published links that flaw to USPS.

### Stage 2: Activity found and contained

USPS identified suspicious activity and responded. It has not said when.

### Stage 3: Extortion listing

The Cabal posted its claim on December 19 and asked for money. The sum was not reported.

## Impact Assessment

**Mail service.** USPS reported no disruption. The Record noted that the agency has more than 525,000 career employees and delivered 6.8 billion packages in 2025.

**Business mailers and staff.** If the claim is true, companies that use PostalOne and USPS employees would be affected most. No notices to customers or employees were found as of December 25, and no figure for affected people has been given.

**Supplier question.** ITPro cited a tracking service, Ransomtracker, which cautioned that the data might have come from an outside supplier. That is a possibility and not a finding.

**Earlier incidents.** This is not the first intrusion USPS has faced:

- In 2014 USPS disclosed an intrusion that may have exposed data on employees and on customers who had contacted its care center.
- In May 2025 an attacker used a flaw in third-party software to get into a server that managed mobile devices. The USPS Office of Inspector General reported that the attacker did not move from there into the wider Postal Service environment and did not steal USPS data.

No source connects either event with the December 2026 incident.

## Attribution

The only link to The Cabal is the group's own claim. USPS spoke of an incident and did not mention an attacker. No law enforcement agency had commented in the sources reviewed.

The Cabal appeared in November 2026 and has also claimed [DoorDash](/incidents/doordash-data-breach-2026/) and [Nestlé](/incidents/nestle-data-breach-2026/), among others. KELA, a threat intelligence company, published research on the group on December 22. It assesses that the two operators it identified are teenagers who use AI tools and have tried to buy stolen cloud credentials. That research does not cover USPS. Whether AI played any part in this incident is not known.

Some headlines state the theft as fact. The statements by USPS do not support that.

## Timeline

### 2026-12-14 — Seasonal scam warning

An unrelated USPS notice for employees warns of holiday text message scams.

### 2026-12-19 — Claim posted

The Cabal lists USPS on its leak site.

### 2026-12-22 — USPS confirms an incident

USPS tells reporters the activity has been contained and that it sees no sign of a widespread attack.

### 2026-12-24 — No further detail

ClearanceJobs reports that USPS has still not said publicly whether data was taken or when the intrusion happened.

## Remediation & Mitigation

USPS says it has contained the incident and taken remediation measures, without listing them. It had published no instructions for customers in the sources reviewed. The steps below are general precautions.

### Business customers

- Change the password for USPS business accounts, and anywhere the same password was used. Turn on multi-factor authentication if it is offered.
- Check recent mailing statements, postage charges, and payment settings for changes you did not make.
- Confirm any message about new bank details or payment instructions through a known contact.

### Consumers

- Be careful with texts and emails about parcels. In its December 14 notice, USPS advised against clicking links in unexpected messages and recommended checking through a trusted app, a known website, or a verified phone number.
- Report fraud to the FBI's Internet Crime Complaint Center at ic3.gov.

### Organizations that exchange data with USPS

- Review shared credentials and connections, and replace long-lived ones.
- Watch for logins from new locations on accounts that use USPS services.

## Sources & References

- [BleepingComputer: USPS confirms cyberattack after 'The Cabal' claims data theft](https://www.bleepingcomputer.com/news/security/usps-confirms-cyberattack-after-the-cabal-claims-data-theft/) — BleepingComputer, 2026-12-22
- [Honolulu Star-Advertiser: USPS tackles cyber incident in wake of hacking group claims (Reuters)](https://www.staradvertiser.com/2026/12/22/breaking-news/usps-tackles-cyber-incident-in-wake-of-hacking-group-claims/) — Honolulu Star-Advertiser, 2026-12-22
- [The Record: USPS says it contained cyberattack after finding suspicious activity on servers](https://therecord.media/usps-contained-cyberattack-after-suspicious-activity) — The Record, 2026-12-22
- [CyberScoop: USPS confirms cyberattack after extortion group claims theft of customer, employee data](https://cyberscoop.com/usps-confirms-cyberattack-the-cabal-extortion-group-data-theft/) — CyberScoop, 2026-12-22
- [GovInfoSecurity: USPS Hit by Emerging Data Extortion Group](https://www.govinfosecurity.com/usps-hit-by-emerging-data-extortion-group-a-33790) — GovInfoSecurity, 2026-12-22
- [ITPro: USPS cyber attack: Postal service launches probe following hacker breach claims](https://www.itpro.com/cybersecurity/usps-cyber-attack-postal-service-launches-probe-following-hacker-breach-claims) — ITPro, 2026-12-22
- [ClearanceJobs: USPS Faces Unverified Breach Claims as Hackers Allegedly Steal Databases](https://news.clearancejobs.com/2026/12/24/usps-faces-unverified-breach-claims-as-hackers-allegedly-steal-databases/) — ClearanceJobs, 2026-12-24
- [KELA: Unmasking The Cabal: How AI Helps Teenagers Break Into Global Brands](https://www.kelacyber.com/blog/the-cabal-teenage-hackers-ai/) — KELA, 2026-12-22
- [U.S. Postal Service: This is the season for holiday text scams](https://news.usps.com/2026/12/14/this-is-the-season-for-holiday-text-scams/) — U.S. Postal Service, 2026-12-14
- [USPS Office of Inspector General: Semiannual Report to Congress, April 1 – September 30, 2025](https://www.uspsoig.gov/sites/default/files/reports/2025-11/fy2025_fall_sarc.pdf) — USPS Office of Inspector General, 2025-11-20
- [U.S. Postal Service: USPS Cyber Intrusion and Employee Data Compromise (FAQ)](https://about.usps.com/news/electronic-press-kits/faq/welcome.htm) — U.S. Postal Service, 2014-12-18

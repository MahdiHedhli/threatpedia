---
eventId: TP-2026-0017
title: Stryker Corporation Destructive Cyberattack Claimed by Handala
date: 2026-03-11
attackType: wiper
severity: critical
sector: Healthcare / Medical Devices
geography: Global
threatActor: Handala
attributionConfidence: A2
reviewStatus: under_review
confidenceGrade: B
generatedBy: new-threat-intel-automation
generatedDate: 2026-03-11
cves: []
relatedSlugs:
  - "handala"
  - "shamoon-saudi-aramco-wiper-attack-2012"
tags:
  - "wiper"
  - "iran"
  - "medical-devices"
  - "destructive"
  - "mdm"
  - "handala"
  - "intune"
sources:
  - url: "https://www.stryker.com/us/en/about/news/2026/a-message-to-our-customers-03-2026.html"
    publisher: "Stryker"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/310764/000119312526149607/d112875d8ka.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://s22.q4cdn.com/857738142/files/doc_financials/2026/q1/syk10q3312026.pdf"
    publisher: "Stryker"
    publisherType: "vendor"
    reliability: "R1"
    publicationDate: "2026-05-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations"
    publisher: "U.S. Department of Justice"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cisa.gov/news-events/alerts/2026/03/18/cisa-urges-endpoint-management-system-hardening-after-cyberattack-against-us-organization"
    publisher: "CISA"
    publisherType: "government"
    reliability: "R1"
    publicationDate: "2026-03-18"
    accessDate: "2026-04-27"
    archived: false
  - url: "https://techcrunch.com/2026/03/11/stryker-hack-pro-iran-hacktivist-group-handala-says-it-is-behind-attack/"
    publisher: "TechCrunch"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-03-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/17/stryker-says-its-restoring-systems-after-pro-iran-hackers-wiped-thousands-of-employee-devices/"
    publisher: "TechCrunch"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-03-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/stryker-attack-wiped-tens-of-thousands-of-devices-no-malware-needed/"
    publisher: "BleepingComputer"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-03-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/19/cisa-urges-companies-to-secure-microsoft-intune-systems-after-hackers-mass-wipe-stryker-devices/"
    publisher: "TechCrunch"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-03-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/us-confirms-handala-link-to-iran-government-amid-takedown-of-hackers-sites/amp/"
    publisher: "SecurityWeek"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-03-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/stryker-takes-temporary-financial-hit-from-cyberattack/"
    publisher: "Becker's Hospital Review"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/employees-drop-class-action-lawsuit-against-stryker-cyberattack/"
    publisher: "HIPAA Journal"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-07-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.medtechdive.com/news/stryker-stock-falls-on-slower-peripheral-vascular-hip-sales/830060/"
    publisher: "MedTech Dive"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mddionline.com/orthopedic/stryker-s-ortho-slowdown-forces-a-reset-on-2026-expectations"
    publisher: "MD+DI"
    publisherType: "media"
    reliability: "R2"
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "BleepingComputer's source says an administrator account was compromised. Stryker has not published the entry point."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "Press reports say wipe commands were issued through Microsoft Intune, and CISA responded with guidance on hardening endpoint management systems."
  - techniqueId: "T1485"
    techniqueName: "Data Destruction"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Stryker's chief executive said 40,000 laptops were wiped, along with phones."
---

## Summary

Stryker, a U.S. medical technology company, disclosed on March 11, 2026 that a cyberattack had disrupted its global Microsoft environment. Attackers wiped employee laptops and phones, reportedly by sending remote-wipe commands through Microsoft Intune. Chief executive Kevin Lobo later put the number at 40,000 laptops. Manufacturing stopped for nearly three weeks, according to Becker's Hospital Review, and Stryker told investors the incident had a material effect on its operations and first-quarter results.

Handala claimed the attack the same day. On March 19 the U.S. Justice Department announced the seizure of the domain used for that claim and said it was run by Iran's Ministry of Intelligence and Security (MOIS). Stryker has not named the attacker.

## Technical Analysis

**What Stryker says.** The company says the incident was confined to its internal Microsoft environment and that its connected medical products were not affected. It first reported no sign of ransomware or malware. That changed on March 23, when it said Palo Alto Networks' Unit 42 had found a malicious file the attacker used to run commands and hide activity. Stryker said the file could not spread inside or outside its environment, and that the attacker had been removed. It maintains the event was not ransomware.

**What was reported.** BleepingComputer, citing a person familiar with the attack, said the attacker compromised an administrator account, created a new Global Administrator account and used Intune's wipe command on nearly 80,000 devices between 5:00 and 8:00 a.m. UTC on March 11. Stryker has not confirmed those details. BleepingComputer and TechCrunch reported that personal devices enrolled in the company's management system were among those wiped.

**What is not known.** Stryker has not said how the attacker first got in. Palo Alto Networks researchers said phishing may have been used, and IBM lists phishing among the group's methods. Neither is a confirmed finding about this case.

## Attack Chain

### Stage 1: Access to the Microsoft Environment

The entry point has not been disclosed. A compromised administrator account is reported, not confirmed.

### Stage 2: Control of Device Management

The attacker reportedly created a new Global Administrator account and used Microsoft Intune. According to Stryker, a malicious file helped the attacker run commands and conceal activity.

### Stage 3: Mass Wipe

Laptops and phones were erased on the morning of March 11, taking ordering, shipping and manufacturing support systems down with them.

## Impact Assessment

**Devices.** Three figures are in circulation: 40,000 laptops plus phones (Stryker's chief executive), nearly 80,000 devices (BleepingComputer's source) and more than 200,000 systems (Handala). Only the first comes from the company. Handala also claimed its attack closed offices in 79 countries. IBM X-Force has described the group as prone to inflated claims.

**Operations.** Some patient procedures scheduled for the week of March 16 were moved. Stryker said on April 1 that manufacturing, ordering and distribution were fully operational again. Effects lasted longer in one business: in September its chief financial officer said supply problems in peripheral vascular products, traced to the attack, could run into the fourth quarter.

**Finances.** Stryker's April 9 filing with the SEC called the incident material to its operations and first-quarter results, but not to its full-year guidance. Its first-quarter report linked higher manufacturing costs to idle production time. In late October Stryker lowered its 2026 sales growth and profit outlook, mainly because of weaker hip and knee demand. Lobo said the cyberattack was a contributing factor because it had made market conditions harder to track, MD+DI reported. No total cost has been published.

**Data.** Handala claimed to have taken 50 terabytes. Stryker's court filings, as reported by HIPAA Journal, refer to compromised files but say its investigation found no evidence that the suing employees' personal data was compromised. Those employees dropped their consolidated lawsuit on June 29, and it was dismissed without prejudice.

## Attribution

Handala said the attack was retaliation for a U.S. strike on a school in Iran. The Justice Department says MOIS controlled the domain on which the claim was posted and used it for psychological operations, including taking credit for hacks. Its release describes the victim as a U.S.-based multinational medical technologies firm and does not use Stryker's name.

SecurityWeek reports that security researchers widely regard Handala as a front for Void Manticore, a group believed to work for MOIS. No indictment over the Stryker attack was found as of December 24, 2026.

## Timeline

### 2026-03-11 — Attack, disclosure and claim

Devices are wiped, Stryker reports a global disruption, and Handala claims responsibility.

### 2026-03-18 — CISA alert

CISA urges organizations to harden endpoint management systems after an attack on a U.S. organization.

### 2026-03-19 — Domains seized

The Justice Department announces the seizure of four MOIS-run domains, two of them Handala's.

### 2026-03-23 — Malicious file disclosed

Stryker reports Unit 42's finding and says the attacker has been removed.

### 2026-04-01 — Operations restored

Stryker says its global manufacturing network is fully operational.

### 2026-04-09 — Incident declared material

An amended SEC filing records a material impact on operations and first-quarter results.

### 2026-06-29 — Employee lawsuit withdrawn

Plaintiffs voluntarily dismiss the consolidated case.

## Remediation & Mitigation

CISA's advice after the attack centered on endpoint management platforms such as Intune: sensitive actions, including device wipes, should need approval from a second administrator. For comparable environments, sensible steps are to:

- limit the number of Global Administrator and Intune administrator accounts, and require phishing-resistant multifactor authentication for them
- alert on new privileged accounts and on bulk wipe, retire or delete actions
- use app-level management on personal devices where a full wipe is not needed
- keep offline copies of the data and credentials needed to rebuild laptops at scale

Correction, 2026-12-24: earlier text here said there was no evidence of malware. Stryker's March 23 update supersedes that statement.

## Sources & References

- [Stryker: Customer Updates: Stryker Network Disruption](https://www.stryker.com/us/en/about/news/2026/a-message-to-our-customers-03-2026.html) — Stryker, 2026-04-01
- [U.S. Securities and Exchange Commission: Stryker Form 8-K/A, Item 1.05](https://www.sec.gov/Archives/edgar/data/310764/000119312526149607/d112875d8ka.htm) — U.S. Securities and Exchange Commission, 2026-04-09
- [Stryker: Form 10-Q for the quarter ended March 31, 2026](https://s22.q4cdn.com/857738142/files/doc_financials/2026/q1/syk10q3312026.pdf) — Stryker, 2026-05-11
- [U.S. Department of Justice: Justice Department Disrupts Iranian Cyber Enabled Psychological Operations](https://www.justice.gov/opa/pr/justice-department-disrupts-iranian-cyber-enabled-psychological-operations) — U.S. Department of Justice, 2026-03-19
- [CISA: CISA Urges Endpoint Management System Hardening After Cyberattack Against U.S. Organization](https://www.cisa.gov/news-events/alerts/2026/03/18/cisa-urges-endpoint-management-system-hardening-after-cyberattack-against-us-organization) — CISA, 2026-03-18
- [TechCrunch: Pro-Iran hacktivist group says it is behind attack on medical tech giant Stryker](https://techcrunch.com/2026/03/11/stryker-hack-pro-iran-hacktivist-group-handala-says-it-is-behind-attack/) — TechCrunch, 2026-03-11
- [TechCrunch: Stryker says it's restoring systems after pro-Iran hackers wiped thousands of employee devices](https://techcrunch.com/2026/03/17/stryker-says-its-restoring-systems-after-pro-iran-hackers-wiped-thousands-of-employee-devices/) — TechCrunch, 2026-03-17
- [BleepingComputer: Stryker attack wiped tens of thousands of devices, no malware needed](https://www.bleepingcomputer.com/news/security/stryker-attack-wiped-tens-of-thousands-of-devices-no-malware-needed/) — BleepingComputer, 2026-03-16
- [TechCrunch: CISA urges companies to secure Microsoft Intune systems after hackers mass-wipe Stryker devices](https://techcrunch.com/2026/03/19/cisa-urges-companies-to-secure-microsoft-intune-systems-after-hackers-mass-wipe-stryker-devices/) — TechCrunch, 2026-03-19
- [SecurityWeek: US Confirms Handala Link to Iran Government Amid Takedown of Hackers' Sites](https://www.securityweek.com/us-confirms-handala-link-to-iran-government-amid-takedown-of-hackers-sites/amp/) — SecurityWeek, 2026-03-20
- [Becker's Hospital Review: Stryker takes temporary financial hit from cyberattack](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/stryker-takes-temporary-financial-hit-from-cyberattack/) — Becker's Hospital Review, 2026-05-01
- [HIPAA Journal: Employees Drop Class Action Lawsuit Against Stryker Over Hamdala Cyberattack](https://www.hipaajournal.com/employees-drop-class-action-lawsuit-against-stryker-cyberattack/) — HIPAA Journal, 2026-07-03
- [MedTech Dive: Stryker stock falls on slower peripheral vascular, hip sales](https://www.medtechdive.com/news/stryker-stock-falls-on-slower-peripheral-vascular-hip-sales/830060/) — MedTech Dive, 2026-09-10
- [MD+DI: Stryker's Ortho Slowdown Forces a Reset on 2026 Expectations](https://www.mddionline.com/orthopedic/stryker-s-ortho-slowdown-forces-a-reset-on-2026-expectations) — MD+DI, 2026-10-30

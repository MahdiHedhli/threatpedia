---
eventId: "TP-2026-0523"
title: "AdaptHealth Data Breach Affecting 4.1 Million Patients"
date: 2026-06-05
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
  - "mckesson-shinyhunters-data-theft-2026"
  - "aesto-health-data-breach-2026"
  - "unlimited-technology-systems-data-breach-2026"
tags:
  - "healthcare"
  - "home-medical-equipment"
  - "social-engineering"
  - "third-party-risk"
  - "cloud-applications"
  - "patient-data"
  - "extortion"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1725255/000110465926080297/ahco-20260627x8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://adapthealth.com/blogs/notices/adapthealth-notice-of-cybersecurity-incident-1"
    publisher: "AdaptHealth"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/AdaptHealth%20-%20Sample%20Individual%20Notice%20Letter.pdf"
    publisher: "California Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1725255/000162828026069116/ahco-20261103x8k_ex991.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/adapthealth-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/august-2026-healthcare-data-breach-report/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/adapthealth-confirms-41-million-people-exposed-in-july-cyberattack/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/4-1-million-impacted-by-adapthealth-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ransomware.live/id/QWRhcHQqKioqKipAc2hpbnlodW50ZXJz"
    publisher: "Ransomware.live"
    publisherType: community
    reliability: R3
    publicationDate: "2026-06-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wcax.com/2026/08/21/data-breach-health-product-company-impacts-48000-vermonters/"
    publisher: "WCAX"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-21"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "AdaptHealth's SEC filing says a social engineering attack compromised a user session tied to a third-party contractor."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "AdaptHealth's SEC filing says the intruder used the compromised contractor session to reach cloud-based business applications."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "AdaptHealth's SEC filing says a stored password file used for insurance billing was taken."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "AdaptHealth's SEC filing says patient management systems and document storage platforms were accessed and data was taken."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reports that the intruder contacted AdaptHealth on June 15, 2026 and demanded payment for not leaking the data."
---

## Summary

AdaptHealth, a U.S. supplier of home medical equipment, sleep therapy, and diabetes products, says an intruder reached its cloud applications on June 5, 2026 and took patient data. The company became aware on June 15, when the intruder sent it a message claiming to have the data. It told the U.S. Department of Health and Human Services (HHS) that 4,115,802 people were affected.

The way in was a contractor. AdaptHealth says social engineering was used to compromise a user session that belonged to a third party. From there the intruder opened patient management and document storage systems, took a file of stored insurance billing passwords, and reached outside health record portals.

Names, contact details, health insurance information, and health information were exposed. The company says Social Security numbers and payment data were not. The HIPAA Journal links the theft to the extortion group ShinyHunters. AdaptHealth has not named the attacker, and the link has not been confirmed.

## Technical Analysis

AdaptHealth's filing with the Securities and Exchange Commission (SEC) of July 2, 2026 gives the fullest account. It describes a social engineering attack against a contractor and a compromised user session, not a software flaw. It does not say how the contractor was deceived or which cloud products were involved.

Three kinds of systems were affected:

- **Internal applications.** The intruder accessed cloud-based patient management systems and document storage platforms.
- **Stored passwords.** A password file used for insurance billing was taken. The company says it reset affected credentials.
- **Outside portals.** The intruder accessed external electronic health record portals. The filing does not name their owners or say how many were reached.

The filing calls these portals external, so other organizations may be involved. Whether data was taken from the portals themselves, and whether their owners sent separate notices, is not stated in the sources reviewed.

No source reviewed reports encryption, malware, or technical indicators.

## Attack Chain

### Stage 1: Contractor Deceived

On June 5, 2026 a social engineering attack compromised a contractor's user session. BleepingComputer describes the account as privileged.

### Stage 2: Cloud Applications Accessed

The intruder used that access to open patient management systems and document storage.

### Stage 3: Passwords and Portals

A stored password file for insurance billing was taken, and external health record portals were accessed. The company does not say that the stolen passwords were the means of reaching the portals.

### Stage 4: Extortion

On June 15 the intruder contacted AdaptHealth and claimed to hold its data. BleepingComputer reports a demand for payment in return for not leaking it.

## Impact Assessment

| Figure | Source of the figure |
| --- | --- |
| 4,115,802 people | AdaptHealth's report to HHS, as cited by the press |
| More than 48,000 in Vermont | Vermont attorney general, reported by WCAX |

The Vermont number is part of the national total. The HIPAA Journal ranked the breach as the largest reported in August 2026 and the fourth largest reported by a HIPAA-regulated organization in 2026 up to that point.

**Data involved.** The types vary by person:

- name, contact information, and demographic information;
- health insurance information;
- health information, such as details of medical equipment orders.

AdaptHealth says it does not store Social Security numbers and that the affected systems did not hold financial account or payment card information.

**Misuse.** In its August notice the company said it knew of no actual or attempted identity theft or fraud resulting from the incident. That describes what it knew at the time, not the absence of risk.

**Business effect.** On June 27 the company judged the incident to be material because of the kind and possible amount of data. It said in July that operations had not been materially affected, that it could not yet estimate the full cost, and that insurance might cover part of it. Its third-quarter results release of November 3, 2026 does not mention the incident or list a cost for it.

## Attribution

AdaptHealth refers only to an unauthorized third party or threat actor. The HIPAA Journal reports that [ShinyHunters](/threat-actors/shinyhunters/) listed the company on its leak site and threatened to publish the data unless it was paid. By September 2026 neither The HIPAA Journal nor BleepingComputer could find that entry, which suggests that it had been removed. BleepingComputer relied on The HIPAA Journal for the link, so the two are not independent confirmation. SecurityWeek's report does not name a group.

The tracker Ransomware.live recorded a ShinyHunters listing on June 24, 2026 for a victim shown only as "Adapt******," with a final warning to pay. The timing and the partial name fit AdaptHealth, but the listing does not give the full name, and the tracker does not verify such claims. The attacker remains unidentified.

The company said it had taken steps to reduce the risk that the data would spread. It did not explain those steps, and no source reviewed says whether a ransom was paid. The sources reviewed do not report publication of the data. No law enforcement attribution was found as of December 25, 2026.

## Timeline

### 2026-06-05 — Intrusion

The intruder gains access through a contractor's compromised session.

### 2026-06-15 — Company Contacted

AdaptHealth receives a message from someone who claims to have its data. It starts its response and notifies law enforcement.

### 2026-06-27 — Judged Material

The company decides that the incident is material for investors.

### 2026-07-02 — SEC Filing

AdaptHealth discloses the incident in a Form 8-K. Headlines that refer to a July attack reflect this disclosure, not the date of the intrusion.

### 2026-08-14 — Notice to Patients

The company posts a public notice and dates its letters to patients.

### 2026-08-21 — Vermont Count Reported

WCAX reports that more than 48,000 Vermonters are affected.

### 2026-09-09 — National Total Reported

BleepingComputer reports the HHS figure of 4,115,802.

## Remediation & Mitigation

AdaptHealth says it disabled the compromised account, reset affected credentials, and added access controls. It offers at least 12 months of free identity protection, including credit monitoring, through Kroll. Its call center is at (844) 958-8963.

People who may be affected can take these steps:

- Use the monitoring offer before the deadline in the letter.
- Read insurer statements for equipment or supplies that were never ordered or received, and report them.
- Treat calls about medical equipment orders with caution, even when the caller knows real details. Hang up and call the supplier's published number.

Healthcare organizations can take these general steps:

- Hold contractors to the same sign-in rules as staff, including phishing-resistant multi-factor authentication and short sessions.
- Limit each contractor account to the applications and records it needs, and alert on bulk downloads.
- Keep billing and portal passwords in a managed vault, not in a file.
- If you run a record portal that suppliers use, ask AdaptHealth whether your portal was involved, review its access logs from June 5, 2026 onward, and reset shared logins.
- Verify requests to reset or share access through a second, known channel.

## Sources & References

- [U.S. Securities and Exchange Commission: AdaptHealth Corp. Form 8-K, Item 1.05 Material Cybersecurity Incidents](https://www.sec.gov/Archives/edgar/data/1725255/000110465926080297/ahco-20260627x8k.htm) — U.S. Securities and Exchange Commission, 2026-07-02
- [AdaptHealth: AdaptHealth Notice of Cybersecurity Incident](https://adapthealth.com/blogs/notices/adapthealth-notice-of-cybersecurity-incident-1) — AdaptHealth, 2026-08-14
- [California Attorney General: AdaptHealth - Sample Individual Notice Letter](https://oag.ca.gov/system/files/AdaptHealth%20-%20Sample%20Individual%20Notice%20Letter.pdf) — California Attorney General, 2026-08-14
- [U.S. Securities and Exchange Commission: AdaptHealth Corp. Announces Third Quarter 2026 Results (Exhibit 99.1)](https://www.sec.gov/Archives/edgar/data/1725255/000162828026069116/ahco-20261103x8k_ex991.htm) — U.S. Securities and Exchange Commission, 2026-11-03
- [The HIPAA Journal: AdaptHealth Data Breach Affects 4.1 Million Individuals](https://www.hipaajournal.com/adapthealth-data-breach/) — The HIPAA Journal, 2026-09-10
- [The HIPAA Journal: August 2026 Healthcare Data Breach Report](https://www.hipaajournal.com/august-2026-healthcare-data-breach-report/) — The HIPAA Journal, 2026-10-30
- [BleepingComputer: AdaptHealth confirms 4.1 million people exposed in July cyberattack](https://www.bleepingcomputer.com/news/security/adapthealth-confirms-41-million-people-exposed-in-july-cyberattack/) — BleepingComputer, 2026-09-09
- [SecurityWeek: 4.1 Million Impacted by AdaptHealth Data Breach](https://www.securityweek.com/4-1-million-impacted-by-adapthealth-data-breach/) — SecurityWeek, 2026-09-10
- [Ransomware.live: Victim: Adapt******](https://www.ransomware.live/id/QWRhcHQqKioqKipAc2hpbnlodW50ZXJz) — Ransomware.live, 2026-06-25
- [WCAX: Data breach at health product company impacts 48,000 Vermonters](https://www.wcax.com/2026/08/21/data-breach-health-product-company-impacts-48000-vermonters/) — WCAX, 2026-08-21

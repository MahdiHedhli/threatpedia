---
eventId: "TP-2026-0470"
title: "iRhythm Data Breach Affecting 8.2 Million People"
date: 2026-06-03
attackType: "Data Breach"
severity: high
sector: "Healthcare / Medical Devices"
geography: "United States / Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "irhythm"
  - "zio"
  - "healthcare"
  - "medical-devices"
  - "data-breach"
  - "patient-data"
  - "social-engineering"
  - "extortion"
  - "third-party-applications"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1388658/000138865826000055/irtc-20260610.htm"
    publisher: "iRhythm Holdings"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://investors.irhythmtech.com/news/news-details/2026/iRhythm-Provides-Update-on-Cybersecurity-Incident-Previously-Disclosed-in-June-2026/default.aspx"
    publisher: "iRhythm Holdings"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.irhythmtech.com/jp/en/notice-of-leakage-of-customer-personal-information"
    publisher: "iRhythm Japan"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/hhs-filing-puts-irhythm-data-breach-toll-at-8-2-million/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/irhythm-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/heart-monitor-firm-notifying-at-least-370000-patients-hack-a-33091"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/irhythm-data-breach-reports"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "iRhythm says unauthorized individuals accessed and downloaded data held in certain third-party-hosted business applications between June 3 and June 8, 2026."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "iRhythm's Form 8-K says a threat actor demanded payment in exchange for not publicly disclosing the data."
---

## Summary

iRhythm, the U.S. maker of the Zio heart monitoring patches, says unauthorized individuals downloaded patient data between June 3 and June 8, 2026. The data was held in business applications hosted by third parties and was obtained through social engineering, according to the company's regulatory filing.

The company detected the activity on June 8. A day later, a threat actor claimed to have the data and demanded payment for not publishing it. iRhythm disclosed the incident to investors on June 15 and began notifying patients on October 2.

The breach affects 8,179,772 people according to the breach portal of the U.S. Department of Health and Human Services (HHS), as reported by SecurityWeek and The HIPAA Journal. The data includes contact details, dates of birth, insurance numbers, device serial numbers, and dates of service. iRhythm says that its clinical and medical device systems were not affected and that it does not store payment card or bank account details.

## Technical Analysis

**Entry.** The June filing says the data was obtained through social engineering. It does not say who was deceived, by what means, or whether credentials or session tokens were taken.

**Systems involved.** iRhythm refers to "certain third-party-hosted business applications." It has not named the applications or their providers, and no source reviewed describes a software vulnerability or malware.

**Systems not involved.** The company says it found no effect on its products, clinical and medical device systems, customer connections, manufacturing, distribution, or patient safety. The breach therefore concerns records about patients and devices, not the operation of the monitors.

**Length of access.** The October update puts access at June 3 to June 8, 2026. The incident was detected at the end of that window.

## Attack Chain

### Stage 1: Social engineering

The attacker used deception to gain access. The details are not public.

### Stage 2: Access to hosted applications

The attacker reached patient data in applications run by outside providers from June 3.

### Stage 3: Download of patient data

iRhythm's October update says the data was both accessed and downloaded.

### Stage 4: Demand for payment

On June 9, the threat actor contacted the company, claimed to hold proprietary data, health information, and other personal information, and demanded payment. iRhythm has not said whether it paid, BankInfoSecurity reported.

## Impact Assessment

### Number of people

| Figure | What it measures | Source |
|---|---|---|
| 8,179,772 | People affected | HHS breach portal, reported by SecurityWeek and The HIPAA Journal; SecurityWeek says iRhythm had earlier given Oregon's attorney general the same number |
| 298,647 | People in Texas | State filing, reported by The Record |
| 69,526 | People in South Carolina | State filing, reported by The Record |

Early October headlines of 360,000 to 370,000 people came from adding the Texas and South Carolina figures. They were partial counts, not a separate total. iRhythm's own October 2 release gives no number.

### Types of data

iRhythm's update lists the following. It describes the affected data as a whole and does not say that every item applies to every person.

- Name, address, email address, and phone number
- Date of birth
- iRhythm patient account number and device serial number
- Patient insurance number
- Date of service

A separate, undated notice from iRhythm Japan says the data may have included the names, account numbers, and device serial numbers of customers there. It says medical records and health information of customers in Japan were not affected. It does not say how many people in Japan are involved.

### Risk to patients

The combination of a device serial number, a date of service, and an insurance number can make a fraudulent call or bill look genuine. It also shows that a person was given a heart monitor. iRhythm says it has no evidence that the information has been or will be used to commit identity theft.

### Effect on the company

iRhythm judged the incident material on June 10 because of the volume of data that might be involved. It also said it did not expect a material effect on its finances, and repeated that view in October. It holds cyber insurance that may cover part of the losses.

## Attribution

iRhythm has not named the attacker. The Record reported on October 9 that no group had publicly claimed the attack, and no named group appears in the other sources reviewed. The demand for payment points to a financial motive.

## Timeline

### 2026-06-03 — Access begins

### 2026-06-08 — Incident detected

iRhythm identifies unauthorized activity involving data in hosted business applications. This is also the last day of access.

### 2026-06-09 — Payment demanded

### 2026-06-10 — Incident judged material

### 2026-06-15 — Disclosure to investors

iRhythm files a Form 8-K with the U.S. Securities and Exchange Commission.

### 2026-10-02 — Notifications begin

The company publishes an update and starts to notify people for whom it holds contact information. The HIPAA Journal dates the letters to October 9.

### 2026-10-09 — State figures reported

The Record reports the counts filed in Texas and South Carolina.

### 2026-10-16 — Total reaches 8.2 million

BankInfoSecurity updates its report with the higher number.

### 2026-10-29 — Federal listing reported

SecurityWeek reports that the HHS breach portal lists 8,179,772 people.

## Remediation & Mitigation

iRhythm says it started its incident response plan, brought in outside security specialists, and set up a call center at 1-844-770-7175 for questions about the incident.

For patients:

- Follow the company's advice to consider a fraud alert or security freeze and to review account statements and free credit reports.
- Check explanation-of-benefits statements for heart monitoring or other services that were not received.
- Treat unexpected calls, emails, or bills about a Zio device with caution, even when they quote a correct serial number. Use contact details from the device paperwork or the company's website.

For healthcare organizations that use hosted business applications, as general guidance:

- Require phishing-resistant sign-in for hosted applications, and make help desks verify identity before resetting access.
- Limit who can run bulk exports, and alert on large downloads and new connected applications.
- Keep only the patient fields that each business application needs, and delete old records.
- List which hosted applications hold patient data, so that the number of people affected can be established quickly after an incident.

## Sources & References

- [iRhythm Holdings: Form 8-K, Item 1.05 Material Cybersecurity Incidents](https://www.sec.gov/Archives/edgar/data/1388658/000138865826000055/irtc-20260610.htm) — iRhythm Holdings, 2026-06-15
- [iRhythm Holdings: iRhythm Provides Update on Cybersecurity Incident Previously Disclosed in June 2026](https://investors.irhythmtech.com/news/news-details/2026/iRhythm-Provides-Update-on-Cybersecurity-Incident-Previously-Disclosed-in-June-2026/default.aspx) — iRhythm Holdings, 2026-10-02
- [iRhythm Japan: Notice of Leakage of Customer Personal Information](https://www.irhythmtech.com/jp/en/notice-of-leakage-of-customer-personal-information) — iRhythm Japan, 2026-12-25
- [SecurityWeek: HHS Filing Puts iRhythm Data Breach Toll at 8.2 Million](https://www.securityweek.com/hhs-filing-puts-irhythm-data-breach-toll-at-8-2-million/) — SecurityWeek, 2026-10-29
- [The HIPAA Journal: iRhythm Data Breach Affects 8.2 Million Individuals](https://www.hipaajournal.com/irhythm-data-breach/) — The HIPAA Journal, 2026-10-19
- [BankInfoSecurity: Heart Monitor Firm Notifying at Least 370,000 Patients of Hack](https://www.bankinfosecurity.com/heart-monitor-firm-notifying-at-least-370000-patients-hack-a-33091) — BankInfoSecurity, 2026-10-13
- [The Record: Hundreds of thousands impacted by data breach at biosensor firm iRhythm](https://therecord.media/irhythm-data-breach-reports) — The Record, 2026-10-09

---
eventId: "TP-2026-0411"
title: "Aesto Health Data Breach Affecting 9.5 Million Patients"
date: 2025-12-02
attackType: "Data Breach"
severity: critical
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "mckesson-shinyhunters-data-theft-2026"
  - "carecloud-healthcare-breach-2026"
  - "change-healthcare-ransomware-2024"
tags:
  - "aesto-health"
  - "healthcare"
  - "data-breach"
  - "aws"
  - "cloud-security"
  - "third-party-risk"
  - "business-associate"
  - "hipaa"
  - "patient-data"
sources:
  - url: "https://oag.ca.gov/system/files/Allied%20Health%20-%20Aesto%20Consumer%20Notice%20Letter%20Template_Redacted.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-632148"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://aspirerhs.org/notice-of-data-security-incident/"
    publisher: "Aspire Rural Health System"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/aesto-health-data-breach-hits-9-5-million-patients-what-to-know/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/aesto-health-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/9-5-million-impacted-by-aesto-health-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/aesto-health-says-data-breach-affects-over-95-million-patients/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hintonnews.com/2026/08/19/monroe-health-center-provides-notice-of-data-security-incident-involving-aesto-health/"
    publisher: "The Hinton News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.calhipaa.com/multiple-healthcare-providers-affected-by-aesto-health-data-security-incident/"
    publisher: "calHIPAA"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Aesto says patient information in its AWS environment may have been accessed or acquired; the storage service involved is not named."
---

## Summary

Aesto LLC, which operates as Aesto Health, moves and archives patient records for healthcare providers. On or about December 18, 2025, it detected an intrusion in part of its Amazon Web Services (AWS) environment. Its notices put the unauthorized access between about December 2 and December 18.

On May 26, 2026, the company concluded that patient information belonging to its provider clients may have been accessed or acquired in that period. It began notifying those clients on June 26. The breach reported to the US Department of Health and Human Services (HHS) covers 9,540,683 people, a figure that HHS published on August 31. Becker's Hospital Review described it as one of the largest healthcare breaches disclosed in 2026.

Many affected patients would not know the company, because its customers are hospitals, clinics, and medical practices. The HIPAA Journal's running list names 40 affected providers. BleepingComputer reported on September 1 that no group had publicly claimed the attack. No later claim was found in the sources reviewed.

## Technical Analysis

Aesto, based in Birmingham, Alabama, provides data migration, archiving of older records, and exchange of electronic health records. That work places data from many unrelated providers in one company's systems. One intrusion therefore put patients of dozens of organizations at risk.

Aesto's notices say the incident affected a limited portion of its AWS infrastructure. They do not explain how the intruder got in, which AWS services were involved, or what weakness was used, and the other sources reviewed do not either. AWS itself was not reported to have been breached.

Sources use different wording on whether data was taken. Aesto's notices say information may have been accessed or acquired. SecurityWeek wrote that hackers exfiltrated it. The company's more cautious wording is used here.

## Attack Chain

### Stage 1: Entry

An unauthorized party gained access to part of Aesto's AWS environment. The method has not been made public. The notices give December 2, 2025, as the approximate start.

### Stage 2: Access to patient data

Patient information held for provider clients may have been accessed or acquired between December 2 and December 18.

### Stage 3: Detection

Aesto detected the activity on or about December 18. It said it contained the incident immediately and brought in outside specialists to investigate.

No source reviewed mentions encryption, a ransom demand, or publication of the data.

## Impact Assessment

**People affected.** The HHS figure of 9,540,683 comes from Aesto's own report. Some clients chose to report or notify separately, so state totals are partial and should not be added to it. The HIPAA Journal lists 80,622 people in South Carolina, 37,253 in Washington, 731 in Oregon, and 91 in Vermont. It also reports that Village Practice Management confirmed more than 25,000 affected patients, and that Everside Health reported about 22,000 in Washington.

**Data involved.** Notices from Aesto's clients list names, dates of birth, medical information, health insurance information, driver's license numbers, financial account numbers, taxpayer identification numbers, and other government identification numbers. They say Social Security numbers were potentially involved for a limited number of people. The combination differed from person to person.

**Misuse.** Aesto said it had no evidence of identity theft or financial fraud related to the incident.

**Delay.** About five months passed between detection and the conclusion of the data review, and another month before clients were told. One client, Allied Health, received its list of affected people on July 15. Patients were informed later still, in many cases in August or afterward.

**Providers.** As calHIPAA explains, US health privacy rules leave the provider responsible for ensuring that patients are notified, although it can delegate the letters to the vendor. Published notices came from rural hospitals, community health centers, and women's health and orthopedic practices, among others.

## Attribution

No person or group has been publicly named. The notices refer only to an unauthorized actor. The sources reviewed do not connect the intrusion with other healthcare breaches reported in the same period, including the [McKesson data theft](/incidents/mckesson-shinyhunters-data-theft-2026/).

## Timeline

### 2025-12-02 — Unauthorized access begins

Aesto's notices give this as the approximate start of the period in which data may have been accessed.

### 2025-12-18 — Intrusion detected

Aesto identifies unauthorized activity in its AWS infrastructure and begins an investigation.

### 2026-05-26 — Data review completed

Aesto concludes that patient information of its clients may have been accessed or acquired.

### 2026-06-24 — First public notice

BleepingComputer dates the notice on Aesto's website to June 24.

### 2026-06-26 — Clients notified

Aesto begins informing affected provider clients.

### 2026-07-31 — Report to HHS

Becker's Hospital Review gives this as the date of Aesto's report.

### 2026-08-31 — Total made public

HHS lists the breach with 9,540,683 people affected.

### 2026-10-30 — Further state filing

California's Department of Justice posts a breach notification submitted by Aesto itself. Individual providers had filed there since August.

## Remediation & Mitigation

Aesto said it contained the incident, had a forensic investigation carried out, and continues to review and improve its security practices. It has not published technical details of the changes it made.

Protection services differ between letters. BleepingComputer reported 24 months of credit monitoring and identity theft protection through Experian. The letter prepared for Allied Health patients offers services from a different provider, Cyberscout, with enrollment open for 90 days from the date of the letter. Recipients should follow the instructions in their own letter.

Steps suggested to patients in the notices:

- Place a free fraud alert or security freeze with the credit bureaus.
- Review credit reports, financial statements, and explanation of benefits statements for unfamiliar activity.
- Contact the insurer or provider about any service that was not received.

For healthcare organizations, general steps that follow from the case include:

- Keep a list of every vendor that holds patient data, including former vendors used for a past migration. Confirm that data is deleted when the work ends.
- Set contract terms for how quickly a vendor must report a suspected incident, not only a confirmed one.
- For cloud environments that hold archived records, limit which accounts can read them, log access, and alert on unusual volumes of reads or downloads.

## Sources & References

- [California Department of Justice: Allied Health, Aesto Consumer Notice Letter Template](https://oag.ca.gov/system/files/Allied%20Health%20-%20Aesto%20Consumer%20Notice%20Letter%20Template_Redacted.pdf) — California Department of Justice, 2026-08-24
- [California Department of Justice: Submitted Breach Notification Sample, Aesto, LLC](https://oag.ca.gov/ecrime/databreach/reports/sb24-632148) — California Department of Justice, 2026-10-30
- [Aspire Rural Health System: Notice of Data Security Incident](https://aspirerhs.org/notice-of-data-security-incident/) — Aspire Rural Health System, 2026-08-06
- [Becker's Hospital Review: Aesto Health data breach hits 9.5 million patients: What to know](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/aesto-health-data-breach-hits-9-5-million-patients-what-to-know/) — Becker's Hospital Review, 2026-09-01
- [The HIPAA Journal: Aesto Health Data Breach Affects 9.5 Million Patients](https://www.hipaajournal.com/aesto-health-data-breach/) — The HIPAA Journal, 2026-09-01
- [SecurityWeek: 9.5 Million Impacted by Aesto Health Data Breach](https://www.securityweek.com/9-5-million-impacted-by-aesto-health-data-breach/) — SecurityWeek, 2026-09-01
- [BleepingComputer: Aesto Health says data breach affects over 9.5 million patients](https://www.bleepingcomputer.com/news/security/aesto-health-says-data-breach-affects-over-95-million-patients/) — BleepingComputer, 2026-09-01
- [The Hinton News: Monroe Health Center Provides Notice of Data Security Incident Involving Aesto Health](https://hintonnews.com/2026/08/19/monroe-health-center-provides-notice-of-data-security-incident-involving-aesto-health/) — The Hinton News, 2026-08-19
- [calHIPAA: Multiple Healthcare Providers Affected by Aesto Health Data Security Incident](https://www.calhipaa.com/multiple-healthcare-providers-affected-by-aesto-health-data-security-incident/) — calHIPAA, 2026-08-17

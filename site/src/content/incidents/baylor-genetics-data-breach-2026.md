---
eventId: TP-2026-0527
title: "Baylor Genetics Data Breach Affecting 2.8 Million People"
date: 2026-06-11
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "quest-diagnostics-quanum-breach-2026"
  - "aesto-health-data-breach-2026"
  - "cegedim-sante-health-breach-2026"
tags:
  - "data-breach"
  - "healthcare"
  - "genetic-testing"
  - "laboratory"
  - "patient-data"
  - "veterans"
  - "third-party-risk"
  - "texas"
sources:
  - url: "https://www.globenewswire.com/news-release/2026/08/14/3345640/0/en/baylor-genetics-provides-notice-of-data-security-incident.html"
    publisher: "Baylor Genetics"
    publisherType: community
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA42352.pdf"
    publisher: "Washington State Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/baylor-genetics-data-breach/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/august-2026-healthcare-data-breach-report/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fedscoop.com/veterans-affairs-email-baylor-genetics-cybersecurity-breach/"
    publisher: "FedScoop"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.military.com/over-30000-veterans-medical-results-personal-information-exposed-cyber-data-breach"
    publisher: "Military.com"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://natlawreview.com/article/privacy-tip-509-genetic-information-military-members-compromised"
    publisher: "National Law Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://dockets.justia.com/docket/texas/txsdce/4:2026cv06781/2104028"
    publisher: "Justia"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.iongenomics.bio/p/natera-faces-lawsuits-after-baylor"
    publisher: "Ion Genomics"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Baylor Genetics says an unauthorized third party accessed parts of its network and data stored there between 2026-06-11 and 2026-06-17. It does not say how the data was collected."
---

## Summary

Baylor Genetics, a genetic testing laboratory in Texas, says that an unauthorized third party accessed part of its network and data stored there between 2026-06-11 and 2026-06-17. The company noticed suspicious activity on or around 2026-06-15 and began to notify people on 2026-08-14. HIPAA Journal reports that 2,810,878 people are affected, citing the US Department of Health and Human Services (HHS).

The data varies by person. For patients it includes names with dates of birth, medical testing information, laboratory results, or health insurance information. Social Security numbers were involved for what the company calls a very limited group of patients. For some current and former employees, the data includes Social Security numbers, government ID numbers, and financial account information.

A total of 30,263 veterans who were tested through the Department of Veterans Affairs (VA) are among those affected, according to a VA email to congressional staff that FedScoop saw. No attacker had been named in any source reviewed as of 2026-12-25. The company has not said how the intruder got in.

## Technical Analysis

Baylor Genetics has published little technical detail. It has not explained the entry point, whether ransomware was used, or whether a ransom was demanded. HHS lists the case as a hacking incident involving a network server, according to HIPAA Journal's August report.

**The timing.** The access window that the company gives ends on 2026-06-17, about two days after it noticed the activity. The company's notices do not explain the overlap.

**A possible cloud element.** The VA asked Baylor Genetics to replace its access keys for Amazon Web Services S3, a cloud file storage service, FedScoop reported. The VA had reviewed material from the investigation by the consulting firm Charles River Associates. The request may have been a precaution. No source reviewed says that the keys were stolen or that cloud storage was the way in.

**Genetic data.** Public notices refer to "medical testing information" and laboratory test results. They do not say whether raw genetic sequence files were accessed. Some headlines speak of exposed genetic information, but the articles behind them list the same general categories. For a genetic testing company, a laboratory result can still reveal an inherited condition or risk, which may also concern relatives.

## Attack Chain

Only the outline is public.

### Stage 1: Entry

The method is unknown.

### Stage 2: Access to Stored Data

The intruder had access to parts of the network from 2026-06-11 to 2026-06-17. HIPAA Journal says that data was viewed or obtained.

### Stage 3: Detection and Response

Baylor Genetics found the activity on or around 2026-06-15. It says that it secured its systems, hired outside specialists, and informed law enforcement. A review of the affected data ended on or about 2026-07-30.

## Impact Assessment

The counts come from different places and overlap, so they should not be added together.

| Count | Who is covered | Source |
|---|---|---|
| 2,810,878 | Everyone reported to HHS | HHS, through HIPAA Journal |
| 30,263 | Veterans, of whom 29,483 are to receive letters | VA email, through FedScoop |
| About 250,000 | Texas residents | State filing, through HIPAA Journal |
| About 57,000 | Massachusetts residents | State filing, through HIPAA Journal |
| 27,243 | Washington residents | Company filing with the state attorney general |
| 2,630 | Vermont residents | State filing, through HIPAA Journal |

HIPAA Journal ranked it as the second-largest US healthcare breach reported in August 2026. Reports from mid-August that speak of about 310,000 people added up a few state filings and came before the national figure.

**Services.** A Baylor Genetics spokesperson told FedScoop that the incident had no impact on the company's ability to provide genetic testing.

**Misuse.** The company says that it knows of no confirmed identity theft, fraud, or misuse linked to the incident. This describes what it knows and does not rule out later misuse.

**Veterans.** The VA agreed with Baylor Genetics in November 2025 on genetic testing across its healthcare system, according to the National Law Review. The VA email says that the exposed data included partial Social Security numbers. It also says that the company's first notice and later information did not meet the VA's expectations for timely, complete, and coordinated notification. The VA has since revised its security agreement with the company to address delays.

**Partner companies and lawsuits.** Natera, which sells tests that Baylor Genetics helped to process, says that its own systems were not accessed. Ion Genomics reported on 2026-11-11 that two Natera customers had filed federal suits. One, filed in California in August, names both companies, and the other was filed in Texas in October. Natera has asked Baylor Genetics to take over the defense of both and cover the cost, the newsletter said. A separate suit against Baylor Genetics was filed in the Southern District of Texas on 2026-08-18, court listings show. The claims are unproven.

## Attribution

The attacker is unknown. Baylor Genetics refers only to an unauthorized third party, and HIPAA Journal's August report describes an unknown hacker. Searches through 2026-12-25 found no credible claim of responsibility by a ransomware or extortion group, and no report that the data had been published.

## Timeline

### 2026-06-11 — Unauthorized Access Begins

This is the earliest date in the company's notices.

### 2026-06-15 — Suspicious Activity Noticed

The company gives the date as "on or around" this day.

### 2026-06-17 — Access Ends

The last date on which the third party had access, according to the company.

### 2026-07-30 — Data Review Completed

Baylor Genetics finishes identifying the people and data involved.

### 2026-08-14 — Notification Begins

The company issues a press release, starts sending letters, and informs state authorities.

### 2026-09-02 — National Total Reported

HIPAA Journal reports the figure of 2,810,878 from HHS.

### 2026-09-21 — VA Criticism Reported

FedScoop describes the VA email on the affected veterans.

### 2026-11-14 — Credit Monitoring Deadline

The enrollment date given in the notification letter filed in Washington State.

## Remediation & Mitigation

**For people who received a letter:**

- Check it for the data types that apply to you and for any credit monitoring offer. The Washington filing describes 12 months of free service through IDX "where required." The enrollment date in that letter, 2026-11-14, has passed, so ask the company's support line whether it still accepts requests.
- Read statements from your health insurer and question any test or treatment that you do not recognize.
- Consider a free credit freeze, above all if the letter mentions a Social Security number.
- Be wary of calls or messages that mention your test results. Criminals can use real medical details to appear genuine.

**For clinics, agencies, and test companies that use outside laboratories:**

- Set a firm deadline for breach notices in the contract, along with the details the notice must contain. The VA changed its agreement after this incident.
- Ask the laboratory which of your patients' records were affected, and do not rely on public totals.
- Replace shared credentials, storage keys, and connection secrets after a partner reports an intrusion.
- Send laboratories only the identifiers that a test needs, and agree on how long records are kept.

The recommendations for organizations are general and are not based on a published root cause.

## Sources & References

- [Baylor Genetics: Baylor Genetics Provides Notice of Data Security Incident](https://www.globenewswire.com/news-release/2026/08/14/3345640/0/en/baylor-genetics-provides-notice-of-data-security-incident.html) — Baylor Genetics, 2026-08-14
- [Washington State Office of the Attorney General: Exhibit 1 (Baylor Genetics notice)](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA42352.pdf) — Washington State Office of the Attorney General, 2026-08-14
- [HIPAA Journal: Baylor Genetics: ePHI of 2.8M Patients Exposed in Cybersecurity Incident](https://www.hipaajournal.com/baylor-genetics-data-breach/) — HIPAA Journal, 2026-09-02
- [HIPAA Journal: August 2026 Healthcare Data Breach Report](https://www.hipaajournal.com/august-2026-healthcare-data-breach-report/) — HIPAA Journal, 2026-10-30
- [FedScoop: 30,000-plus veterans affected by Baylor Genetics' cybersecurity breach](https://fedscoop.com/veterans-affairs-email-baylor-genetics-cybersecurity-breach/) — FedScoop, 2026-09-21
- [Military.com: Over 30,000 Veterans' Medical Results, Personal Information Exposed by Cyber Data Breach](https://www.military.com/over-30000-veterans-medical-results-personal-information-exposed-cyber-data-breach) — Military.com, 2026-09-22
- [National Law Review: Privacy Tip #509 – Genetic Information of Military Members Compromised](https://natlawreview.com/article/privacy-tip-509-genetic-information-military-members-compromised) — National Law Review, 2026-09-24
- [Justia: Osborne v. Baylor Miraca Genetics Laboratories, LLC](https://dockets.justia.com/docket/texas/txsdce/4:2026cv06781/2104028) — Justia, 2026-08-18
- [Ion Genomics: Natera Faces Lawsuits After Baylor Genetics Data Breach: Newsletter, Nov. 11](https://www.iongenomics.bio/p/natera-faces-lawsuits-after-baylor) — Ion Genomics, 2026-11-11

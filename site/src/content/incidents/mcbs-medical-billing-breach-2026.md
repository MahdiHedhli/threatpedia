---
eventId: "TP-2026-0516"
title: "MCBS Medical Billing Breach Affecting 1.26 Million Patients"
date: 2025-09-25
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "PEAR (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "aesto-health-data-breach-2026"
  - "carecloud-healthcare-breach-2026"
  - "conduent-data-breach-2026"
  - "mckesson-shinyhunters-data-theft-2026"
tags:
  - "healthcare"
  - "medical-billing"
  - "business-associate"
  - "patient-data"
  - "social-security-numbers"
  - "pear"
  - "extortion"
  - "georgia"
sources:
  - url: "https://ismg-cdn.nyc3.cdn.digitaloceanspaces.com/asset_files/external/mcbs-data-breach-complaint-2025.pdf"
    publisher: "Plaintiffs in Neff v. MCBS"
    publisherType: community
    reliability: R3
    publicationDate: "2025-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.comparitech.com/news/medical-billing-firm-mcbs-warns-300000-patients-of-data-breach/"
    publisher: "Comparitech"
    publisherType: research
    reliability: R2
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/mcbs-cyberattack-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/medical-billing-vendor-hack-affects-13-million-patients-a-32350"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/data-breach-at-medical-billing-firm-mcbs-affects-126-million-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/rcm-vendor-data-breach-affects-1-2-million-patients/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mass.gov/doc/2026-1037-mcbs-llc/download"
    publisher: "Commonwealth of Massachusetts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.prnewswire.com/news-releases/individuals-impacted-by-the-mcbs-llc-data-incident-could-be-eligible-for-benefits-from-a-class-action-settlement-302968414.html"
    publisher: "Kroll Settlement Administration"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "The PEAR extortion group claimed the theft, and The HIPAA Journal reports that it published data after a ransom went unpaid. MCBS has not named the group."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "MCBS says files containing personal information may have been acquired from its network without authorization. It has not described the systems or method."
---

## Summary

MCBS, LLC (Medical Computer Business Services), a medical billing company in Augusta, Georgia, says someone may have gained unauthorized access to its network in September 2025 and copied files with personal information. The company learned of the problem on or about September 25, 2025. Its review of the files ended on May 28, 2026, and notices followed in June.

The company reported 1,261,464 affected people to the U.S. Department of Health and Human Services (HHS), according to BleepingComputer and Becker's Hospital Review. They are patients of seven medical practices that used MCBS for billing, so many may not recognize the company's name.

The files may have held Social Security numbers, health insurance details, and medical information. An extortion group called PEAR claimed the theft in September 2025 and is reported to have published the data. MCBS has not named the group. A proposed class action settlement of up to $2.3 million was announced on December 16, 2026.

## Technical Analysis

MCBS's notification letter, filed with Massachusetts, says that an unauthorized person may have gained access to the network and that certain files may have been acquired between about September 22 and September 26, 2025. It does not say how the person got in, which systems were reached, or whether data was encrypted. No source cited here gives technical indicators.

The HIPAA Journal and Comparitech describe PEAR as a group that steals data and demands payment without encrypting files. Coverage that calls the case a ransomware attack refers to the group's label. A court complaint alleges that many networked systems went offline and that billing services were disrupted, but that is an allegation and MCBS's letter does not mention it.

## Attack Chain

### Stage 1: Network Access

An unauthorized person gained access to the network, on dates MCBS puts at about September 22 to 26, 2025. The entry point has not been disclosed.

### Stage 2: Possible File Theft

MCBS says files may have been acquired. PEAR claims it took 3.3 terabytes.

### Stage 3: Extortion and Publication

PEAR listed MCBS on its leak site on September 30, 2025, according to Comparitech. The HIPAA Journal reports that the data was published after a ransom was not paid.

## Impact Assessment

**People affected.** The figures come from different stages of reporting:

| Figure | Source of the figure |
| --- | --- |
| 1,261,464 | MCBS's report to HHS, as cited by the press |
| 295,625 in South Carolina | State disclosure, reported by Comparitech |
| 13,302 in Texas | State disclosure, reported by Comparitech |
| 382 in Massachusetts | State disclosure, reported by Comparitech |

Comparitech's early total of 309,309 covered only those three states and left out Georgia. Headlines that say 1.2 million or 1.3 million round the same HHS figure.

**Practices named.** The notice lists seven clients, according to BankInfoSecurity and The HIPAA Journal:

- C&C MD
- Nuclear Medicine and Pathology Associates
- Radiation Oncology Associates
- SkinPath Solutions
- South Georgia Radiology Consultants
- Stephen W. Brown & Radiology Associates of Augusta
- Vascular Radiology Associates II

**Data involved.** The types vary by person. They include name, address, date of birth, Social Security number, health plan and policy numbers, medical history, conditions, diagnoses, and treatment information.

**Misuse.** MCBS says it is not aware of any misuse linked to the incident. BankInfoSecurity reports PEAR's claim that the data is available for download. BleepingComputer says it was fully leaked online but that it could not confirm the files are authentic. PEAR also claims to hold human resources, financial, and email data.

**Time to notice.** About eight months passed between detection and the end of the file review, and about nine between detection and the June notices.

### Litigation

A proposed class action, Neff v. MCBS, was filed in federal court in the Southern District of Georgia in 2025, before patients had been notified. An amended complaint of November 20, 2025 alleges poor security and late notice. The current status of that case was not confirmed as of December 25, 2026.

A settlement has been proposed in a separate case, McCollum v. MCBS, in the State Court of Fulton County, Georgia. The settlement administrator, Kroll, announced it on December 16, 2026. MCBS would pay up to $2.3 million and denies any wrongdoing. The offer includes one year of medical data monitoring and payments of up to $2,500 for documented losses. People whose Social Security numbers were involved could claim a further payment. The court still has to approve the settlement, at a hearing set for no earlier than March 16, 2027.

## Attribution

PEAR, whose name is given as "Pure Extraction and Ransom" or "Pure Extortion and Ransom," claimed responsibility. MCBS has not acknowledged that claim, and no law enforcement statement was found. The 3.3-terabyte figure is the group's own and has not been verified.

Comparitech says PEAR began claiming attacks in August 2025, while BankInfoSecurity says the group surfaced in June 2025.

## Timeline

### 2025-09-22 — Access Window Opens

MCBS puts the possible file theft between about this date and September 26.

### 2025-09-25 — Incident Detected

MCBS learns that someone may have gained access to its network and starts an investigation with outside specialists.

### 2025-09-30 — PEAR Claims the Theft

The group lists MCBS on its leak site, according to Comparitech.

### 2025-11-20 — Amended Federal Complaint

Plaintiffs file an amended class action complaint in federal court in Georgia.

### 2026-05-28 — File Review Completed

MCBS finishes identifying the affected files.

### 2026-06 — Notices Issued

MCBS posts a public notice late in the month, and Massachusetts lists its notification letter.

### 2026-07-27 — National Total Reported

The HIPAA Journal reports 1,261,464 affected people. Other outlets follow over the next two days.

### 2026-12-16 — Settlement Announced

The administrator announces a proposed class action settlement in a Georgia state court.

## Remediation & Mitigation

The letter filed with Massachusetts offers 24 months of free identity protection. Comparitech found no mention of such an offer in the company's public website notice, so patients elsewhere should check their own letter. MCBS has not described changes to its security in the letter.

People who may be affected can take these steps:

- Ask any practice on the list above, or another provider in Georgia, whether it used MCBS for billing.
- If MCBS sent them a notice, check whether they are covered by the proposed settlement. The claim deadline is March 8, 2027, and the deadline to opt out or object is March 1, 2027.
- Place a credit freeze or fraud alert, since Social Security numbers may be involved.
- Read benefits statements for care that was not received, and report errors to the insurer.
- Be cautious with calls or letters that quote genuine medical or billing details.

Medical practices that use billing companies can take these general steps:

- Keep a list of which vendors hold patient data, and limit what is sent to what billing needs.
- Set contract deadlines for a first notice after an intrusion, before the vendor's full file review is complete.
- Ask vendors to delete old records and to show evidence of multi-factor authentication, network segmentation, and monitoring for large outbound transfers.
- Decide in advance who will notify patients and regulators when a vendor is breached.

## Sources & References

- [Plaintiffs in Neff v. MCBS: Amended Class Action Complaint, Case No. 1:25-cv-00235](https://ismg-cdn.nyc3.cdn.digitaloceanspaces.com/asset_files/external/mcbs-data-breach-complaint-2025.pdf) — Plaintiffs in Neff v. MCBS, 2025-11-20
- [Comparitech: Medical billing firm MCBS warns 300,000+ patients of data breach](https://www.comparitech.com/news/medical-billing-firm-mcbs-warns-300000-patients-of-data-breach/) — Comparitech, 2026-07-02
- [The HIPAA Journal: MCBS Announces Cybersecurity Incident Impacting 1.26M Individuals](https://www.hipaajournal.com/mcbs-cyberattack-data-breach/) — The HIPAA Journal, 2026-07-27
- [BankInfoSecurity: Medical Billing Vendor Hack Affects 1.3M Patients](https://www.bankinfosecurity.com/medical-billing-vendor-hack-affects-13-million-patients-a-32350) — BankInfoSecurity, 2026-07-28
- [BleepingComputer: Data breach at medical billing firm MCBS affects 1.26 million people](https://www.bleepingcomputer.com/news/security/data-breach-at-medical-billing-firm-mcbs-affects-126-million-people/) — BleepingComputer, 2026-07-28
- [Becker's Hospital Review: RCM vendor data breach affects 1.2 million patients](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/rcm-vendor-data-breach-affects-1-2-million-patients/) — Becker's Hospital Review, 2026-07-29
- [Commonwealth of Massachusetts: Data Breach Notification Letter 2026-1037: MCBS, LLC](https://www.mass.gov/doc/2026-1037-mcbs-llc/download) — Commonwealth of Massachusetts, 2026-06-30
- [Kroll Settlement Administration: Individuals impacted by the MCBS, LLC Data Incident could be eligible for benefits from a class action settlement](https://www.prnewswire.com/news-releases/individuals-impacted-by-the-mcbs-llc-data-incident-could-be-eligible-for-benefits-from-a-class-action-settlement-302968414.html) — Kroll Settlement Administration, 2026-12-16

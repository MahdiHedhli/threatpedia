---
eventId: "TP-2026-0521"
title: "Unlimited Technology Systems Breach Affecting 3.8 Million Patients"
date: 2025-10-05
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
  - "mcbs-medical-billing-breach-2026"
  - "carecloud-healthcare-breach-2026"
  - "aesto-health-data-breach-2026"
  - "conduent-data-breach-2026"
tags:
  - "healthcare"
  - "medical-billing"
  - "practice-management-software"
  - "business-associate"
  - "ransomware"
  - "patient-data"
  - "social-security-numbers"
  - "ohio"
sources:
  - url: "https://www.iowaattorneygeneral.gov/media/cms/712026_Unlimited_Technology_Systems_203BE379627AC.pdf"
    publisher: "Iowa Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/Unlimited%20-%20Exhibit%20A%20-%20Sample%20Individual%20Notice.pdf"
    publisher: "California Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://westcancercenter.org/wp-content/uploads/2026/08/Unlimited-Customer-Substitute-Notice-Example-002540803278.3.pdf"
    publisher: "West Cancer Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://marybird.org/wp-content/uploads/2026/07/Unlimited-Systems-Incident-Patient-Substitute-Notice.pdf"
    publisher: "Mary Bird Perkins Cancer Center"
    publisherType: community
    reliability: R1
    publicationDate: "2026-07-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.commonspirit.org/content/dam/shared/en/pdfs/legal-and-privacy-notices/unlimited-financials-notice-of-data-breach.pdf"
    publisher: "CommonSpirit Health"
    publisherType: community
    reliability: R1
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/ransomware-attack-at-health-it-vendor-exposes-442000-patients-data/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/ransomware-breach-at-health-it-vendor-tops-3-8-million-patients/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.hipaajournal.com/patient-data-exposed-ohio-revenue-cycle-management-company/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/practice-management-firm-notifies-38m-2025-breach-a-32477"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/unlimited-technology-systems-breach-impacts-38-million-people"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-07"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Becker's reports that the company confirmed a ransomware attack and said several systems hosting its g4-Centricity for Vector platform were encrypted. The notices to patients do not mention encryption."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The company says someone obtained copies of personal information from its commercial datacenter between October 5 and 10, 2025. It has not described the method."
---

## Summary

Unlimited Technology Systems, LLC, an Ohio company that sells practice management software and billing services to medical practices, says someone copied patient information from its commercial datacenter between October 5 and October 10, 2025. It found the activity on October 19, 2025. State regulators received sample notices on July 1, 2026, more than eight months later.

The company reported 3,803,750 affected people to the U.S. Department of Health and Human Services (HHS), according to The HIPAA Journal and BleepingComputer. They are patients of practices that use the software, so many may not recognize the vendor's name. The data varies by person and can include Social Security numbers, diagnoses, insurance details, and scanned identity documents.

Becker's Hospital Review reports that the company confirmed a ransomware attack that encrypted several systems. The patient notices do not say so. No group had claimed the attack when the press covered it in August 2026, and none has been named by the company.

## Technical Analysis

The notices say little about method. They describe unauthorized activity in the company's commercial datacenter, a review by an outside forensic firm, and a report to law enforcement. They do not say how the intruder got in, and none of the sources cited here gives technical indicators.

The most specific account comes from Becker's. It reported in July 2026 that systems in the datacenter hosting the company's g4-Centricity for Vector platform were encrypted, and that the vendor suspended access to the hosted systems. Becker's attributes this to the company. This explains why coverage differs: some outlets call the case ransomware, while others describe only an intrusion with data theft.

The practices' own networks are not described as breached. What was exposed is patient data that the practices kept in a system the vendor hosted.

## Attack Chain

### Stage 1: Access to the Datacenter

An unauthorized person reached the vendor's commercial datacenter. The entry point has not been disclosed.

### Stage 2: Data Theft

Files with patient information were copied between October 5 and October 10, 2025.

### Stage 3: Encryption

Several hosted systems were encrypted, according to the company's account to Becker's. The date of the encryption has not been given, and no source reviewed mentions a ransom demand or payment.

## Impact Assessment

**People affected.** The reported total grew as filings appeared:

| Figure | Source of the figure |
| --- | --- |
| 3,803,750 | Company report to HHS, as cited by The HIPAA Journal and BleepingComputer |
| At least 442,000 | Becker's count from state filings, July 29, 2026 |
| About 162,000 in Iowa | State notice, reported by Becker's |
| About 148,000 in South Carolina | State filing, reported by Becker's |

The two state figures are part of the total and should not be added to it. The smaller July total was a partial count, not a separate breach.

**Ranking.** BankInfoSecurity wrote on August 7, 2026 that this was the largest health breach posted on the HHS site that year. The HIPAA Journal called it the second largest, behind a DentaQuest breach affecting 15 million people. The rankings are of the year to date in August and may have changed.

**Data involved.** The sample letters list a name together with one or more of these:

- health insurance and patient balance information, including claims and benefits;
- medical record numbers, dates of service, and diagnoses;
- scanned documents, such as driver's licenses or other government IDs, insurance cards, and intake forms;
- Social Security numbers;
- date of birth, email address, mailing address, phone number, and demographic details.

The company says full medical records, medical images, and financial information such as card or bank account numbers were not included.

**Practices.** The company has not published a client list. BleepingComputer says it serves 4,500 clinics and 6,500 specialty providers, and BankInfoSecurity says 6,500 practices. Those figures describe its customer base, not the number of practices affected. West Cancer Center and Mary Bird Perkins Cancer Center are among the organizations that posted notices, and CommonSpirit Health's website carries one for an organization called Unlimited Financials, which describes itself as a user of the software.

**Misuse.** The company told Becker's that it had no evidence of misuse, and its sample letter says it is unaware of any.

**Time to notice.** The delay had two parts. West Cancer Center says the vendor informed it on May 20, 2026, seven months after discovery. Letters to its patients began on July 21, 2026.

## Attribution

The attacker has not been identified. The HIPAA Journal, BankInfoSecurity, and BleepingComputer each reported in August 2026 that no group appeared to have claimed responsibility. No law enforcement statement was found as of December 25, 2026.

## Timeline

### 2025-10-05 — Data Copying Begins

The company puts the theft between this date and October 10.

### 2025-10-19 — Activity Discovered

The company finds unauthorized activity in its commercial datacenter and begins an investigation.

### 2026-05-20 — Practice Informed

West Cancer Center is told of the incident, according to its notice.

### 2026-07-01 — Sample Notices Filed

Sample letters go to state authorities. BleepingComputer notes that they did not disclose how many people were affected.

### 2026-07-20 — Letters to Patients

Mailing begins on or around this date, according to the notice posted by Mary Bird Perkins. BleepingComputer gives an earlier start, July 1.

### 2026-07-29 — Ransomware Reported

Becker's reports the company's confirmation of ransomware and a count of at least 442,000.

### 2026-08-06 — National Total Reported

The HIPAA Journal reports the HHS figure of 3,803,750. Becker's says the company had sent the count to HHS on July 21.

### 2026-08-17 — Further Letters

Letters begin going to people whose data was held for Unlimited Financials. Its public notice is dated September 15.

## Remediation & Mitigation

The company says it added security measures but does not describe them. It offers two years of free identity monitoring through Kroll, including credit monitoring, fraud consultation, and identity theft restoration. The letters list a call center at (844) 576-3063.

People who may be affected can take these steps:

- Ask a specialist practice or cancer center whether it used Unlimited Technology Systems, since the letter may come under an unfamiliar name.
- Enroll in the monitoring offer before the deadline printed in the letter.
- Place a credit freeze or fraud alert if a Social Security number or identity document was involved.
- Check benefits statements for care that was not received.
- Be cautious with callers who quote genuine medical or billing details.

Medical practices that rely on hosted software can take these general steps:

- Set a contract deadline for the vendor's first notice after an intrusion, before its full file review is complete.
- Limit how long scanned identity documents and intake forms are kept in billing systems.
- Ask vendors for evidence of multi-factor authentication, network segmentation, offline backups, and alerts on large outbound transfers.
- Keep a plan for working without the hosted system if the vendor suspends access.

## Sources & References

- [Iowa Attorney General: Notice of Data Breach (Unlimited Technology Systems, LLC)](https://www.iowaattorneygeneral.gov/media/cms/712026_Unlimited_Technology_Systems_203BE379627AC.pdf) — Iowa Attorney General, 2026-07-01
- [California Attorney General: Unlimited - Exhibit A - Sample Individual Notice](https://oag.ca.gov/system/files/Unlimited%20-%20Exhibit%20A%20-%20Sample%20Individual%20Notice.pdf) — California Attorney General, 2026-07-01
- [West Cancer Center: Unlimited Technology Systems, LLC Notice of Data Breach](https://westcancercenter.org/wp-content/uploads/2026/08/Unlimited-Customer-Substitute-Notice-Example-002540803278.3.pdf) — West Cancer Center, 2026-12-25
- [Mary Bird Perkins Cancer Center: Unlimited Systems Incident Patient Substitute Notice](https://marybird.org/wp-content/uploads/2026/07/Unlimited-Systems-Incident-Patient-Substitute-Notice.pdf) — Mary Bird Perkins Cancer Center, 2026-07-21
- [CommonSpirit Health: Unlimited Financials - Notice of Data Breach](https://www.commonspirit.org/content/dam/shared/en/pdfs/legal-and-privacy-notices/unlimited-financials-notice-of-data-breach.pdf) — CommonSpirit Health, 2026-09-15
- [Becker's Hospital Review: Ransomware attack at health IT vendor exposes 442,000 patients' data](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/ransomware-attack-at-health-it-vendor-exposes-442000-patients-data/) — Becker's Hospital Review, 2026-07-29
- [Becker's Hospital Review: Ransomware breach at health IT vendor tops 3.8 million patients](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/ransomware-breach-at-health-it-vendor-tops-3-8-million-patients/) — Becker's Hospital Review, 2026-08-11
- [The HIPAA Journal: Unlimited Technology Systems Data Breach Affects 3.8 Million Patients](https://www.hipaajournal.com/patient-data-exposed-ohio-revenue-cycle-management-company/) — The HIPAA Journal, 2026-08-06
- [BankInfoSecurity: Practice Management Firm Notifies 3.8M of 2025 Breach](https://www.bankinfosecurity.com/practice-management-firm-notifies-38m-2025-breach-a-32477) — BankInfoSecurity, 2026-08-07
- [BleepingComputer: Unlimited Technology Systems breach impacts 3.8 million people](https://bleepingcomputer.com/news/security/unlimited-technology-systems-breach-impacts-38-million-people) — BleepingComputer, 2026-08-07

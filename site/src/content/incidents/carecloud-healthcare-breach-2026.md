---
eventId: "TP-2026-0032"
title: "CareCloud Healthcare EHR System Breach Exposes Patient Records"
date: 2026-03-10
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "cegedim-sante-health-breach-2026"
  - "conduent-data-breach-2026"
  - "docketwise-immigration-data-breach-2026"
tags:
  - "healthcare"
  - "ehr"
  - "data-breach"
  - "patient-records"
  - "hipaa"
  - "sec-disclosure"
  - "aws"
  - "class-action"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1582982/000149315226013239/form8-k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/healthcare-tech-firm-carecloud-says-hackers-stole-patient-data/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/03/31/carecloud-breach-hackers-accessed-patients-medical-records-ehr/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1582982/000149315226021730/form10-q.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://oag.ca.gov/system/files/CareCloud_-_SSN_39739837v1.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/07/30/carecloud-begins-to-notify-hundreds-of-thousands-after-hackers-stole-medical-records/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/carecloud-data-breach/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/08/19/carecloud-confirms-3-7m-patients-had-their-medical-records-stolen-in-data-breach"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/healthtech-firm-carecloud-data-breach-impacts-37-million-patients"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/carecloud-data-breach-impact-grows-to-3-7-million-individuals/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ir.carecloud.com/wp-content/uploads/2026/11/Form10-Q.pdf"
    publisher: "CareCloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1582982/000149315226056440/form8-k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/carecloud-data-breach-settlement/"
    publisher: "HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "CareCloud's November 2026 quarterly report says patient information was exfiltrated from the affected environment. Its breach notice says the intruder claimed to have taken it from databases."
---

## Summary

An intruder had access to a CareCloud environment on Amazon Web Services from March 10 to March 16, 2026, and took patient records. CareCloud, which supplies electronic health record (EHR) software to medical practices, reported 3,756,469 affected people to the U.S. Department of Health and Human Services (HHS).

The company first described the incident as an eight-hour disruption of one of its six EHR environments. In May it said the access had begun about a week earlier and that data had been taken. Notices filed with states in July gave the dates. The exposed data varies by person and can include Social Security numbers, identity document numbers, financial details, medical information and health insurance information.

No group has publicly claimed the attack in the reporting cited here, and CareCloud has not explained how the intruder got in. In December 2026, the company agreed to settle a class action for up to $4 million. The settlement still needs court approval.

## Technical Analysis

CareCloud detected a network disruption in its CareCloud Health division on March 16, 2026. Its first filing with the Securities and Exchange Commission (SEC) said the disruption partly affected one of six EHR environments for about eight hours. The company said it contained the incident the same day and that its other platforms, divisions and systems were not affected.

The eight hours describe the disruption, not the length of the intrusion. The later investigation found that an unauthorized party had been in one of the company's AWS environments between March 10 and March 16.

CareCloud's breach notice says only that the intruder claimed to have copied data from databases in that environment. The company's quarterly reports go further. In May it said an undetermined amount of data had been exfiltrated. In November it said the investigation found that an unauthorized party gained access to one cloud account supporting the EHR environment and exfiltrated patient information.

CareCloud has not published the entry method or any technical indicators. TechCrunch reported in August that the company had not said whether it paid the attackers.

## Attack Chain

### Stage 1: Unauthorized Access

The intruder reached a cloud account in one of CareCloud's AWS environments, starting on March 10. How access was gained has not been disclosed.

### Stage 2: Data Theft

Patient information was taken from the environment, according to CareCloud's quarterly reports. The breach notice refers to databases. The exact method has not been described.

### Stage 3: Disruption and Containment

The EHR environment was partly unavailable for about eight hours on March 16. CareCloud restored it that evening and says it found no continuing unauthorized access.

## Impact Assessment

The count grew as filings appeared. In late July and early August, listings from state attorneys general added up to at least 345,000 people, including 270,197 in Texas. In mid-August, the HHS breach portal showed 3,371,508 and then, a day later, 3,756,469. HHS told SecurityWeek that the higher number was accurate and reflected the latest data it had been given. TechCrunch ranked it as the fifth-largest theft of health data reported in 2026 at that time.

According to HIPAA Journal and TechCrunch, the exposed data can include:

- names, postal addresses and dates of birth
- Social Security numbers
- driver's license, passport and other government identification numbers
- bank account and payment card numbers
- medical and health insurance information

CareCloud says its technology serves more than 45,000 healthcare providers, but it has not said how many of them had patients in the affected environment. BleepingComputer noted that patients deal with their doctors rather than with CareCloud, so many may first hear of the company through a breach letter.

CareCloud judged the incident material on March 24 because of the sensitivity of the data and the possible legal, regulatory and reputational costs. It also said it did not expect a material effect on its finances and that it believed its cyber insurance was sufficient.

### Litigation

Several proposed class actions followed in federal and state courts. The settlement was reached in a consolidated case in the Circuit Court for Broward County, Florida, Arslanian, et al. v. CareCloud, Inc. and CareCloud Health, Inc. Under the proposed settlement, CareCloud would pay up to $2 million for documented losses and put another $2 million into a fund for cash payments. HIPAA Journal says that fund also pays for one year of medical data monitoring, legal fees and administration. CareCloud denies fault and expects insurance to cover the payments.

## Attribution

The attacker is unknown. TechCrunch in July, and BleepingComputer, HIPAA Journal and SecurityWeek in August, reported that they knew of no group claiming responsibility. CareCloud's notice says the intruder claimed to have taken data, but not how or to whom the claim was made.

## Timeline

### 2026-03-10 — Access Begins

An unauthorized party gains access to one of CareCloud's AWS environments.

### 2026-03-16 — Disruption and Containment

CareCloud finds the disruption, contains the incident and restores the affected EHR environment that evening.

### 2026-03-24 — Judged Material

CareCloud concludes that the incident is material.

### 2026-03-27 — First SEC Filing

The company discloses the incident on Form 8-K. It says law enforcement and its insurer have been told and that it is still assessing whether data was taken.

### 2026-05-07 — Data Theft Reported

CareCloud's quarterly report says forensic analysis found that data was exfiltrated, in an amount not yet determined.

### 2026-06-24 — Affected Data Identified

CareCloud completes its determination of which data was involved.

### 2026-07-25 — Notices Begin

CareCloud starts sending breach notices, according to BleepingComputer. California's Department of Justice lists its copy as reported on the same day.

### 2026-08-18 — HHS Total Rises

The HHS breach portal raises the count from 3,371,508 to 3,756,469, according to SecurityWeek.

### 2026-11-05 — Investigation Findings

CareCloud's quarterly report says a cloud account was accessed and patient information was exfiltrated. It also says affected healthcare customers have been notified.

### 2026-12-08 — Settlement Agreement

CareCloud enters into the class action settlement and discloses it to the SEC on December 11.

### 2026-12-16 — Approval Pending

HIPAA Journal reports that the settlement is waiting for preliminary court approval.

## Remediation & Mitigation

CareCloud hired a response team from a Big Four accounting firm, reported the incident to law enforcement and says it is strengthening its systems. Its letters offer 12 or 24 months of identity protection through IDX. The enrollment deadline was December 17, 2026. HIPAA Journal says the offer went to certain people, where state law requires it.

People who received a letter can take these steps:

- Place a credit freeze and review credit reports, which matters most if a Social Security number was exposed.
- Read insurance statements for care they did not receive.
- Treat unexpected calls or messages about the breach or the settlement with caution, and check them through a known contact.

Practices that use hosted EHR services can take these general precautions:

- Ask the vendor in writing whether their patients were affected and who will send the notices.
- Set contract terms on how quickly a vendor must report an incident and what logs it must keep.
- Ask how the vendor monitors access to cloud databases and large data exports.

## Sources & References

- [U.S. Securities and Exchange Commission: CareCloud, Inc. Form 8-K, Item 1.05](https://www.sec.gov/Archives/edgar/data/1582982/000149315226013239/form8-k.htm) — U.S. Securities and Exchange Commission, 2026-03-27
- [BleepingComputer: Healthcare tech firm CareCloud says hackers stole patient data](https://www.bleepingcomputer.com/news/security/healthcare-tech-firm-carecloud-says-hackers-stole-patient-data/) — BleepingComputer, 2026-03-30
- [TechCrunch: Health data giant CareCloud says hackers accessed patients' medical records](https://techcrunch.com/2026/03/31/carecloud-breach-hackers-accessed-patients-medical-records-ehr/) — TechCrunch, 2026-03-31
- [U.S. Securities and Exchange Commission: CareCloud, Inc. Form 10-Q for the quarter ended March 31, 2026](https://www.sec.gov/Archives/edgar/data/1582982/000149315226021730/form10-q.htm) — U.S. Securities and Exchange Commission, 2026-05-07
- [California Department of Justice: CareCloud Notice of Data Breach](https://oag.ca.gov/system/files/CareCloud_-_SSN_39739837v1.pdf) — California Department of Justice, 2026-07-25
- [TechCrunch: CareCloud begins to notify hundreds of thousands after hackers stole medical records](https://techcrunch.com/2026/07/30/carecloud-begins-to-notify-hundreds-of-thousands-after-hackers-stole-medical-records/) — TechCrunch, 2026-07-30
- [HIPAA Journal: CareCloud Data Breach Affects 3.75 Million Individuals](https://www.hipaajournal.com/carecloud-data-breach/) — HIPAA Journal, 2026-08-18
- [TechCrunch: CareCloud confirms 3.7M patients had their medical records stolen in data breach](https://techcrunch.com/2026/08/19/carecloud-confirms-3-7m-patients-had-their-medical-records-stolen-in-data-breach) — TechCrunch, 2026-08-19
- [BleepingComputer: Healthtech firm CareCloud data breach impacts 3.7 million patients](https://bleepingcomputer.com/news/security/healthtech-firm-carecloud-data-breach-impacts-37-million-patients) — BleepingComputer, 2026-08-19
- [SecurityWeek: CareCloud Data Breach Impact Grows to 3.7 Million Individuals](https://www.securityweek.com/carecloud-data-breach-impact-grows-to-3-7-million-individuals/amp/) — SecurityWeek, 2026-08-19
- [CareCloud: Form 10-Q for the quarter ended September 30, 2026](https://ir.carecloud.com/wp-content/uploads/2026/11/Form10-Q.pdf) — CareCloud, 2026-11-05
- [U.S. Securities and Exchange Commission: CareCloud, Inc. Form 8-K, Class Action Settlement Agreement](https://www.sec.gov/Archives/edgar/data/1582982/000149315226056440/form8-k.htm) — U.S. Securities and Exchange Commission, 2026-12-11
- [HIPAA Journal: CareCloud Agrees to Pay $4 Million to Settle Class Action Data Breach Litigation](https://www.hipaajournal.com/carecloud-data-breach-settlement/) — HIPAA Journal, 2026-12-16

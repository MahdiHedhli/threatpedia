---
eventId: "TP-2026-0475"
title: "Quest Diagnostics Quanum Lab Services Manager Data Breach"
date: 2026-10-12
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
  - "carecloud-healthcare-breach-2026"
  - "aesto-health-data-breach-2026"
  - "mckesson-shinyhunters-data-theft-2026"
  - "oracle-health-cerner-data-breach-2025"
tags:
  - "quest-diagnostics"
  - "quanum"
  - "healthcare"
  - "clinical-laboratory"
  - "data-breach"
  - "patient-records"
  - "social-security-numbers"
  - "sec-disclosure"
  - "class-action"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1022079/000094787126001111/ss7181133_8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/1022079/000094787126000941/ss6979200_8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.questdiagnostics.com/links/quanum-notice"
    publisher: "Quest Diagnostics"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/quest-diagnostics-network-intrusion"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/10/23/lab-testing-giant-quest-diagnostics-confirms-patients-personal-and-health-data-was-compromised-during-breach/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/quest-diagnostics-reports-cyber-breach-affecting-certain-patient-records/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://topclassactions.com/lawsuit-settlements/lawsuit-news/quest-diagnostics-faces-multiple-class-action-lawsuits-over-lab-data-breach/"
    publisher: "Top Class Actions"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/quest-diagnostics-data-breach-impacts-2-45-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/quest-cyberattack-data-sec"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Quest says an unauthorized party accessed patient information through Quanum Lab Services Manager and that the underlying data sat in a repository reachable through that system."
---

## Summary

An unauthorized party had access to patient records in a Quest Diagnostics ordering and results system between October 12 and October 21, 2026. Quest, one of the largest clinical laboratory companies in the United States, is notifying about 2.45 million people.

The system is Quanum Lab Services Manager (LSM). Some of Quest's clients use it to order tests and to receive and look up results. Depending on the person, the exposed information may include a Social Security number, tests ordered, diagnosis codes, test results, and health insurance identifiers. Quest says that bank and payment card details and driver's license numbers were not involved.

Quest found the intrusion on October 21, told investors the next day, and published the number of people affected on December 18. It has not said how the intruder got in or who was responsible. SecurityWeek and The Record reported on December 21 that no group had claimed the attack.

## Technical Analysis

Quest has released few technical details. Its filings and public notice establish the following:

- **System involved.** The company says the access was limited to Quanum LSM. The Record reported in October that several other systems were paused during the investigation, although Quest said no other part of the company was affected.
- **Duration.** Access began on October 12 and was detected on October 21, a window of about nine days.
- **Electronic health record connections.** Quest says its direct interfaces with customers' record systems, such as Epic and Cerner, were not compromised. That does not mean that patients of those customers are unaffected. The underlying patient data sat in a repository that could be reached through Quanum LSM.
- **Not the PHP flaws.** Quest says the incident is unrelated to the PHP programming language problem. The breach became public in the same week as warnings about [PHP2Shell](/zero-days/php-php2shell-cve-2026-109618/), and the company addressed the question directly.

Quest's notice says the company reset user passwords as part of its response. It does not say whether stolen credentials were used, so the reset should not be read as evidence of the entry method. No indicators of compromise or malware names have been published.

**Accessed or stolen.** Quest's filings say the responsible party obtained access to patient information. The company says it has no evidence that personal information remains in unauthorized hands. Several news reports describe the data as stolen, but neither the filings nor the notice says that it was copied or taken.

## Attack Chain

### Stage 1: Access to Quanum LSM

An unauthorized party gained access to the system on October 12. The method has not been disclosed.

### Stage 2: Access to patient information

Between October 12 and October 21, the intruder could reach patient records in the repository behind the system. Quest has not described how the records were searched or whether they were copied.

### Stage 3: Detection and shutdown

Quest identified the access on October 21. The Record reported that the system was taken offline the next day. By October 23, Quest says, it had ended the intruder's access and restored the platform.

## Impact Assessment

**People affected.** Quest gives the figure as approximately 2.45 million. Its December 18 filing warns that the final number could still change.

**Data involved.** The information varied by person, and not every record contained every item. It may include:

- name, contact information, gender, and date of birth
- Social Security number
- tests ordered, results, and diagnosis codes
- health insurance plan name, or group or member identification numbers

**Misuse.** As of December 18, Quest said it had no evidence that the information had been misused, sold, offered for sale, or published. One plaintiff in a lawsuit claims that their information is on the dark web. That claim has not been tested in court, and the available account of the complaint does not show that the information came from this breach.

**Customers.** Healthcare providers temporarily used paper forms to order tests while the system was offline, The Record reported. TechCrunch noted that Quest's own materials say about half a million clinicians use the Quanum product line. Quest has not said how many of its clients had patients in the affected data.

**Business.** Quest says the incident did not materially disrupt operations and that it does not expect a material effect on its finances. It filed both reports under Item 8.01, for other events, and not under Item 1.05, which is used for material cybersecurity incidents. It also says it has insurance for certain liabilities and costs.

**Lawsuits.** At least seven proposed class actions were filed in federal court in New Jersey on October 22 and 23, according to Top Class Actions. They accuse Quest of failing to secure and encrypt patient information. The complaints came before Quest published its findings, and some of them name data types, such as payment card and driver's license numbers, that the company says were not involved. The allegations have not been proven.

## Attribution

The attacker is unknown. Quest refers only to an unauthorized party and has not named a suspect. TechCrunch reported in October that the company would not say whether it had received a ransom demand. SecurityWeek and The Record found no claim of responsibility as of December 21, 2026.

One of the October lawsuits alleges that employees opened files containing ransomware. Neither Quest nor any other source reviewed supports that account.

This breach is separate from an earlier one involving Quest patients. In 2019, a hack of the billing collector American Medical Collection Agency exposed data on about 11.9 million of them.

## Timeline

### 2026-10-12 — Access begins

An unauthorized party gains access to Quanum LSM, according to Quest's notice.

### 2026-10-21 — Detection

Quest identifies the access and starts its incident response.

### 2026-10-22 — First SEC filing

The company tells investors that it believes certain patient records were accessed. It says it has notified federal law enforcement and hired outside experts. The first lawsuits are filed.

### 2026-10-23 — System restored

By this date Quest has ended the unauthorized access and restored Quanum LSM.

### 2026-12-18 — Number of people published

A second SEC filing and an updated website notice give the figure of about 2.45 million and list the data types. Quest says it is mailing letters and notifying regulators.

### 2026-12-21 — No claim of responsibility

SecurityWeek and The Record report that no group has claimed the attack.

## Remediation & Mitigation

**What Quest did.** The company ended the unauthorized access, reset user passwords, and restored the system. It hired a forensics firm and reported the breach to federal law enforcement, the Office for Civil Rights at the U.S. Department of Health and Human Services, and state attorneys general. Letters are going to affected people for whom it has a valid mailing address.

**For people who receive a letter.** Quest is offering free identity monitoring through Kroll, including credit monitoring, fraud consultation, and identity theft restoration. The letter explains how to enroll. People who believe they are affected but receive nothing can call the number in [Quest's notice](https://www.questdiagnostics.com/links/quanum-notice). General precautions also apply:

- Consider a credit freeze, especially if a Social Security number was exposed.
- Check insurance statements for tests or treatment that were never received.
- Be wary of calls or messages that mention real test details. Knowledge of a lab result does not prove that the caller is genuine.

**For healthcare providers that use Quanum LSM.** These are general steps, not instructions from Quest:

- Ask Quest whether your patients are included, even if your practice connects only through a record system.
- Confirm in writing who will notify patients and regulators.
- Remove unused accounts, and make sure staff did not reuse the old Quanum password elsewhere.
- Keep a paper ordering procedure ready for outages.

## Sources & References

- [U.S. Securities and Exchange Commission: Quest Diagnostics Incorporated Form 8-K, December 18, 2026](https://www.sec.gov/Archives/edgar/data/1022079/000094787126001111/ss7181133_8k.htm) — U.S. Securities and Exchange Commission, 2026-12-18
- [U.S. Securities and Exchange Commission: Quest Diagnostics Incorporated Form 8-K, October 22, 2026](https://www.sec.gov/Archives/edgar/data/1022079/000094787126000941/ss6979200_8k.htm) — U.S. Securities and Exchange Commission, 2026-10-22
- [Quest Diagnostics: Notice of Quanum LSM Data Breach](https://www.questdiagnostics.com/links/quanum-notice) — Quest Diagnostics, 2026-12-18
- [The Record: Quest Diagnostics warns of potential data theft after attack on lab service system](https://therecord.media/quest-diagnostics-network-intrusion) — The Record, 2026-10-23
- [TechCrunch: Lab testing giant Quest Diagnostics confirms patients' personal and health data was compromised during breach](https://techcrunch.com/2026/10/23/lab-testing-giant-quest-diagnostics-confirms-patients-personal-and-health-data-was-compromised-during-breach/) — TechCrunch, 2026-10-23
- [SecurityWeek: Quest Diagnostics Data Breach Exposed "Certain Patient Records"](https://www.securityweek.com/quest-diagnostics-reports-cyber-breach-affecting-certain-patient-records/) — SecurityWeek, 2026-10-23
- [Top Class Actions: Quest Diagnostics faces multiple class action lawsuits over lab data breach](https://topclassactions.com/lawsuit-settlements/lawsuit-news/quest-diagnostics-faces-multiple-class-action-lawsuits-over-lab-data-breach/) — Top Class Actions, 2026-10-28
- [BleepingComputer: Quest Diagnostics breach exposes health data of 2.45 million patients](https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/) — BleepingComputer, 2026-12-18
- [SecurityWeek: Quest Diagnostics Data Breach Impacts 2.45 Million People](https://www.securityweek.com/quest-diagnostics-data-breach-impacts-2-45-million-people/) — SecurityWeek, 2026-12-21
- [The Record: Quest Diagnostics says data stolen in cyberattack affects more than 2.4 million people](https://therecord.media/quest-cyberattack-data-sec) — The Record, 2026-12-21

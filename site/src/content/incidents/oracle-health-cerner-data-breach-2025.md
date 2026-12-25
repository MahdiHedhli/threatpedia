---
eventId: "TP-2025-0002"
title: "Oracle Health (Cerner) Legacy Server Data Breach"
date: 2025-01-22
attackType: "Data Breach"
severity: critical
sector: "Healthcare"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "change-healthcare-ransomware-2024"
  - "carecloud-healthcare-breach-2026"
tags:
  - "oracle-health"
  - "cerner"
  - "healthcare"
  - "electronic-health-records"
  - "stolen-credentials"
  - "extortion"
  - "third-party-risk"
sources:
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-606163"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://oag.ca.gov/system/files/EXP_SampleIndividual%20Letter_1_Redacted.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2025-07-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.union.health/news/noticeoforaclehealthcernerdatasecurityincident"
    publisher: "Union Health"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://christianacare.org/us/en/campaigns/oracle-alert"
    publisher: "ChristianaCare"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.albanymed.org/wp-content/uploads/sites/2/2025/08/GFH-Website-Notice-105121317v2-c.pdf"
    publisher: "Glens Falls Hospital"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/oracle-health-breach-compromises-patient-data-at-us-hospitals/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2025-03-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/union-health-system-data-breach-oracle-health-cerner/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2025-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/oracle-health-8-health-systems-must-face-data-breach-lawsuit/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfosecurity.com/oracle-healths-cerner-ehr-breach-figure-soars-to-20-million-a-33033"
    publisher: "GovInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/oracle-health-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/oracle-health-data-breach-tally-climbs-to-nearly-20-million/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fiercehealthcare.com/health-tech/oracle-health-data-breach-2025-compromised-data-20m-people-report"
    publisher: "Fierce Healthcare"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Oracle's notice to customers, as reported by BleepingComputer, says the attacker used compromised customer credentials to access the servers."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Union Health and other providers say Oracle told them that patient data in its legacy Cerner and data migration systems was accessed."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "BleepingComputer's sources say a person using the name Andrew demanded cryptocurrency from hospitals. No source confirms a payment."
---

## Summary

In early 2025, an unauthorized party used stolen customer credentials to reach old Cerner servers run by Oracle Health and copied patient data. Oracle bought Cerner, an electronic health record company, in 2022. The servers held data that had not yet been moved to Oracle Cloud. Access began on or after January 22, 2025, and Oracle told customers that it learned of it on February 20, 2025.

Oracle has not published a total. For more than a year, the scale could be seen only through separate notices from hospitals and state filings. In October 2026, Bloomberg reported, citing information released by the Texas attorney general, that nearly 20 million people were affected, including about 3 million Texans.

An extortionist using the name "Andrew" was reported to be pressing hospitals for payment. No one has been publicly identified as the attacker. A consolidated class action against Oracle Health and eight health systems is moving ahead in federal court in Missouri.

## Technical Analysis

The accounts come from three kinds of source, which do not always agree.

### What Oracle said

Oracle described the event in private notices to customers, not in a public advisory. BleepingComputer, which reported their contents on March 28, 2025, says Oracle gave this account:

- It became aware on February 20, 2025, of unauthorized access to legacy Cerner data migration servers.
- The attacker used compromised customer credentials some time after January 22, 2025.
- Data was copied to a remote server and may have included patient information from electronic health records.

Oracle did not explain how the credentials were stolen. BleepingComputer noted that it was unclear how one customer's credentials could expose data from several organizations.

### What providers published

Union Health in Indiana says the affected data sat in Oracle's data migration environment, not in its live health record system. ChristianaCare in Delaware and Glens Falls Hospital in New York also say their own systems were not involved. Glens Falls had stopped using the Cerner system on November 2, 2024, before the breach.

### Two discovery dates

February 20, 2025, is Oracle's date, as Union Health and BleepingComputer report it. A sample letter filed with California's attorney general gives March 7, 2025, as the day when the provider sending the letter learned of the breach. The HIPAA Journal has given March 7 as the date Oracle identified it. The letter itself does not say that.

### Not the same as the Oracle Cloud claims

In March 2025, an attacker separately claimed to have taken login data for 6 million people from Oracle Cloud sign-on servers. Oracle denied a breach of Oracle Cloud and later said that two obsolete servers had been accessed. BleepingComputer reported that customers confirmed samples of that data as valid. None of the sources listed here links that case to the Cerner servers.

## Attack Chain

### Stage 1: Stolen credentials

The attacker obtained credentials that belonged to an Oracle Health customer. How is not public.

### Stage 2: Access to legacy servers

The credentials opened Cerner servers awaiting migration, on or after January 22, 2025.

### Stage 3: Copying of data

Patient data was copied to a remote server. Oregon's filing lists the breach period as January 22 to April 1, 2025, according to SecurityWeek. That end date falls after Oracle says it found the intrusion, and no source explains it.

### Stage 4: Extortion

According to BleepingComputer's sources, "Andrew" demanded millions of dollars in cryptocurrency from hospitals and set up public websites to add pressure. Union Health says an unknown party contacted it with patient information, which it verified on February 24, 2025, almost three weeks before Oracle notified it.

## Impact Assessment

### Data

The sample letter filed in California lists names, Social Security numbers and details from medical records, such as record numbers, doctors, diagnoses, medicines, test results, images and treatment. Union Health adds dates of birth, driver's license numbers and insurance information. Exposure varied by person.

### People

| Count | Source |
| --- | --- |
| Nearly 20 million in total | Bloomberg, citing information released by the Texas attorney general, as reported by SecurityWeek and Fierce Healthcare |
| 2,992,244 in Texas | State breach portal, October 2, 2026 |
| 1,978,661 in Oregon | State filings, compiled by The HIPAA Journal |
| 283,903 in South Carolina | State filing, compiled by The HIPAA Journal |
| 69,238 in Washington | State filing, compiled by The HIPAA Journal |
| 262,831 | Union Health's report to the federal health department |
| About 145,300 | Mosaic Life Care's report to the federal health department |

The provider counts overlap with state and national totals and should not be added to them. The HIPAA Journal notes that the 20 million figure has not been independently verified. In October 2026, the federal breach portal still showed a placeholder of 501 people for Cerner's own report of June 17, 2025.

### Organizations

Oracle's lawyers told a plaintiff's lawyer that up to 80 hospitals may have been affected, The HIPAA Journal reports. Oracle has not published a list.

### Who had to notify

Oracle told hospitals that it would not notify patients directly and that each had to decide whether the event was reportable under HIPAA, BleepingComputer reported. It offered templates and agreed to pay for credit monitoring and mailing.

Patient lists arrived at different times: March 22, 2025, at Union Health, June 6 at Glens Falls and September 29 at ChristianaCare. The California letter and ChristianaCare also say that federal law enforcement asked for patient notices to be delayed.

### Litigation

Fierce Healthcare says 29 class actions from 13 states were combined in the Western District of Missouri. On June 22, 2026, Judge Beth Phillips let negligence claims proceed against Oracle Health and eight health systems, and dismissed others, including unjust enrichment and invasion of privacy, according to Becker's Hospital Review. This was a ruling on whether the claims can go forward, not a finding of fault.

## Attribution

The attacker is not publicly known. "Andrew" claimed no tie to a known ransomware or extortion group, according to BleepingComputer. It could not establish whether ransomware was used. Provider notices say federal law enforcement has investigated. Searches on December 24, 2026, found no report of an arrest or charges.

## Timeline

### 2025-01-22 — Earliest access
Notices give this as the earliest date of unauthorized access.

### 2025-02-20 — Oracle becomes aware
Oracle gives this date in its notices to customers.

### 2025-02-24 — Union Health verifies stolen data
The health system confirms that an unknown party holds some of its patient information.

### 2025-03-15 — Union Health notified
Oracle informs Union Health of the event.

### 2025-03-28 — Public report
BleepingComputer describes the breach and the extortion attempts.

### 2025-06-17 — Federal report
Cerner's entry on the federal breach portal carries this date, with a placeholder count of 501.

### 2025-07-25 — California filing
A sample patient letter carries this date, which also matches the entry on the state attorney general's site.

### 2026-06-22 — Court ruling
A federal judge allows the main claims to continue.

### 2026-10-02 — Texas count updated
The state portal lists 2,992,244 Texans. Bloomberg reports the national figure on October 5. Oracle declines to comment to Bloomberg.

## Remediation & Mitigation

**People who receive a letter**

- Use the credit monitoring on offer and check the enrollment deadline. The terms differ between providers.
- Freeze your credit if your Social Security number was listed.
- Read statements from insurers and providers for care you did not receive.
- Be wary of anyone who quotes medical details and asks for money. Contact the provider through a number you already have.

**Healthcare organizations that used Cerner**

- Confirm in writing whether your data was on the affected servers, including data left behind after you changed systems.
- Reset credentials issued for the vendor's hosting or migration services, and require multifactor authentication on them.
- Keep records of when the vendor told you what, because notification deadlines depend on it.

**Organizations planning a system migration**

- Apply the same access controls and monitoring to old and temporary servers as to live ones.
- Limit each customer account to that customer's own data.
- Set a deletion date for migration copies, and ask for proof of deletion when a contract ends.

## Sources & References

- [California Department of Justice: Submitted Breach Notification Sample](https://oag.ca.gov/ecrime/databreach/reports/sb24-606163) — California Department of Justice, 2025-07-25
- [California Department of Justice: Sample individual letter, Cerner Corporation (redacted)](https://oag.ca.gov/system/files/EXP_SampleIndividual%20Letter_1_Redacted.pdf) — California Department of Justice, 2025-07-25
- [Union Health: Notice of Oracle Health/Cerner Data Security Incident](https://www.union.health/news/noticeoforaclehealthcernerdatasecurityincident) — Union Health, 2025-04-21
- [ChristianaCare: Notice of Oracle Health/Cerner Security Incident](https://christianacare.org/us/en/campaigns/oracle-alert) — ChristianaCare, 2026-12-24
- [Glens Falls Hospital: Notice of Oracle Health/Cerner Data Security Incident](https://www.albanymed.org/wp-content/uploads/sites/2/2025/08/GFH-Website-Notice-105121317v2-c.pdf) — Glens Falls Hospital, 2026-12-24
- [BleepingComputer: Oracle Health breach compromises patient data at US hospitals](https://www.bleepingcomputer.com/news/security/oracle-health-breach-compromises-patient-data-at-us-hospitals/) — BleepingComputer, 2025-03-28
- [The HIPAA Journal: Union Health System: Almost 263,000 Individuals Affected by Oracle Health/Cerner Hack](https://www.hipaajournal.com/union-health-system-data-breach-oracle-health-cerner/) — The HIPAA Journal, 2025-05-13
- [Becker's Hospital Review: Oracle Health, 8 health systems must face data breach lawsuit](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/oracle-health-8-health-systems-must-face-data-breach-lawsuit/) — Becker's Hospital Review, 2026-06-23
- [GovInfoSecurity: Oracle Health's Cerner EHR Breach Figure Soars to 20 Million](https://www.govinfosecurity.com/oracle-healths-cerner-ehr-breach-figure-soars-to-20-million-a-33033) — GovInfoSecurity, 2026-10-07
- [The HIPAA Journal: Almost 20 Million Individuals Affected by 2025 Data Breach at Oracle Health/Cerner](https://www.hipaajournal.com/oracle-health-data-breach/) — The HIPAA Journal, 2026-10-08
- [SecurityWeek: Oracle Health Data Breach Tally Climbs to Nearly 20 Million](https://www.securityweek.com/oracle-health-data-breach-tally-climbs-to-nearly-20-million/) — SecurityWeek, 2026-10-08
- [Fierce Healthcare: Oracle Health data breach in 2025 compromised data of 20M people: report](https://www.fiercehealthcare.com/health-tech/oracle-health-data-breach-2025-compromised-data-20m-people-report) — Fierce Healthcare, 2026-10-09

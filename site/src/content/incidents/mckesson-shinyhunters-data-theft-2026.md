---
eventId: "TP-2026-0410"
title: "McKesson Data Theft Claimed by ShinyHunters (August 2026)"
date: 2026-08-25
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "United States"
threatActor: "ShinyHunters"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "shinyhunters"
  - "hims-hers-shinyhunters-breach-2026"
  - "aesto-health-data-breach-2026"
tags:
  - "mckesson"
  - "shinyhunters"
  - "healthcare"
  - "data-breach"
  - "extortion"
  - "voice-phishing"
  - "third-party-risk"
  - "oncology"
  - "patient-data"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/927653/000092765326000247/mck-20260825.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/927653/000092765326000281/R19.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/McKesson"
    publisher: "Have I Been Pwned"
    publisherType: community
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/mckesson-discloses-breach-after-shinyhunters-claims-patient-data-theft/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/mckesson-confirms-data-breach-as-attacker-deadline-looms/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/08/31/healthcare-company-mckesson-data-breach/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.hipaajournal.com/mckesson-data-breach/"
    publisher: "The HIPAA Journal"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/mckesson-says-cyber-incident-affected-oncology-multispecialty-customers/"
    publisher: "Becker's Hospital Review"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.medicaldaily.com/mckesson-data-breach-oncology-multispecialty-patient-notifications-478987"
    publisher: "Medical Daily"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.esecurityplanet.com/news/news-mckesson-breach-6-4-million-shinyhunters/"
    publisher: "eSecurity Planet"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-11"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1566.004"
    techniqueName: "Spearphishing Voice"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters told BleepingComputer it used voice phishing against several McKesson employees; McKesson has not said how access was gained."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters claimed it used compromised Okta single sign-on accounts to reach Salesforce and Snowflake; McKesson confirmed only that third-party applications were involved."
  - techniqueId: "T1213.004"
    techniqueName: "Customer Relationship Management Software"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters claimed it took data from McKesson's Salesforce environment, including support cases; McKesson has not named the applications."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "BleepingComputer reported that the group said it demanded $55,236,150 within 72 hours; Have I Been Pwned describes the case as a pay-or-leak extortion campaign."
---

## Summary

McKesson, a major US distributor of drugs and medical supplies, discovered on August 25, 2026, that an intruder had accessed third-party applications it uses and taken data. It disclosed the incident on August 28. The company first said the theft concerned some customers of two business units. On September 21 it said the incident was limited to applications serving some customers of its Oncology & Multispecialty business, and that data tied to its Medical-Surgical business was mainly business contact and order information.

The extortion group [ShinyHunters](/threat-actors/shinyhunters/) claimed the theft and demanded about $55 million. It claimed 284 million patient-related records, and told BleepingComputer that this counts database rows, not people. The group later published a large data set in which Have I Been Pwned counted 6.4 million unique email addresses.

No official number of affected people was found in the sources available on December 24, 2026. McKesson did not name an attacker in the statements reviewed.

## Technical Analysis

The account of the theft has two parts that should be kept separate: what McKesson has said, and what the group claims.

**What McKesson has said.** The company's filing with the Securities and Exchange Commission describes a cybersecurity incident affecting its information systems. Its customer notice added that third-party applications were involved and that data was accessed without authorization and removed. McKesson did not say which applications these were or how the intruder got in.

On September 8 the company described the information that was likely involved, according to The HIPAA Journal. It may include:

- names, addresses, phone numbers, email addresses, patient IDs, and dates of birth
- health insurance details, including Medicaid and Medicare numbers
- medical information such as record numbers, diagnoses, and test results
- billing and payment information, including card and bank details
- Social Security numbers and similar data used to verify identity

The list covers what could have been taken overall. It does not mean that every person's record contained each item.

**What ShinyHunters claims.** The group told BleepingComputer that it phoned several McKesson employees, took over their Okta single sign-on accounts, and used them to enter Salesforce and Snowflake. It claimed to have copied about 1 TB of data between August 21 and 25, to have taken the 284 million records from Snowflake, and to have fully compromised the Salesforce environment, including support cases. BleepingComputer said it had not independently verified the claims. McKesson has not confirmed the method or named either service.

One detail points the same way without proving the claim. A source told BleepingComputer that the attackers used the domain mckesson[.]claims. BleepingComputer said the pattern matches a ShinyHunters campaign that ReliaQuest had described, in which such domains imitate a company's help desk or IT team. ReliaQuest later removed its post.

## Attack Chain

### Stage 1: Account access, as claimed

ShinyHunters says it obtained single sign-on access by voice phishing. McKesson has not disclosed the entry point.

### Stage 2: Third-party applications

The intruder reached third-party applications holding McKesson customer data. McKesson confirms this step. The names of the applications come only from the group.

### Stage 3: Data theft

McKesson confirms that data was taken. The dates of August 21 to 25 and the volume of about 1 TB are the group's.

### Stage 4: Extortion and publication

The group said it contacted McKesson after finishing the theft on August 25, demanded $55,236,150 with a 72-hour limit, and got no response. SecurityWeek later reported a deadline of September 1. The group then published data it said came from McKesson.

## Impact Assessment

Three numbers have been reported, and none is a count of victims:

| Figure | What it measures | Source |
|---|---|---|
| 284 million | Rows of data, by the group's own explanation | ShinyHunters claim |
| 6.4 million | Unique email addresses in the published data | Have I Been Pwned |
| About 1 TB | Volume of data the group says it took | ShinyHunters claim |

Have I Been Pwned says the published data concerned marketing contacts, patients, staff, and healthcare provider contacts. It lists names, dates of birth, genders, employers, physical addresses, phone numbers, email addresses, and personal health data. It does not list Social Security numbers, which McKesson included among the data that may have been involved. A patient whose record has no email address would not appear in the 6.4 million, and many of the addresses may belong to people who are not patients.

**Patients.** Oncology and specialty practices hold detailed treatment and insurance information. Where such records were taken, people face a lasting privacy risk as well as a risk of fraud.

**Customers.** The data relates to healthcare providers that use McKesson's services, so patients may not recognize the company's name.

**Operations.** McKesson said it continued to operate in all lines of business, although customers could see intermittent service problems. It said it had no indication that data from other units was affected, and named North American pharmaceutical distribution and CoverMyMeds.

**Financial effect.** In the August 28 filing, McKesson said it had not determined that the incident was material.

**Lawsuits.** McKesson's quarterly report of November 4 says it has been served since September with several proposed class actions over the incident, filed in federal court in the Northern District of Texas.

## Attribution

ShinyHunters claimed responsibility, supplied details of the method, and published data. Have I Been Pwned links the published data to the group's extortion campaign. McKesson did not identify the attacker in the statements reviewed, and no government agency was found to have attributed the theft.

The described method matches other intrusions claimed under the ShinyHunters name, including the [Hims & Hers support ticket theft](/incidents/hims-hers-shinyhunters-breach-2026/), where a compromised single sign-on account was reported. Similarity supports the claim but does not settle it, because several crews have used the name.

## Timeline

### 2026-08-21 — Theft begins, according to the group

ShinyHunters says it copied data between August 21 and 25.

### 2026-08-25 — McKesson discovers the incident

The company detects the intrusion. The group says it finished copying data that day and then contacted McKesson.

### 2026-08-28 — Public disclosure

McKesson files a Form 8-K and notifies customers. BleepingComputer publishes the ShinyHunters claims.

### 2026-09-08 — Data types described

McKesson says the data likely included personal and health information and lists the categories.

### 2026-09-10 — Published data indexed

Have I Been Pwned adds 6.4 million accounts from the data the group released.

### 2026-09-21 — Scope narrowed

McKesson says the incident was limited to applications serving some Oncology & Multispecialty customers. It says affected people will be notified as the law requires.

### 2026-11-04 — Lawsuits reported

McKesson's quarterly report discloses proposed class actions over the incident.

## Remediation & Mitigation

McKesson said its investigation gave it reasonable assurance that there was no ongoing unauthorized activity. It said it would offer credit monitoring and identity protection to affected people, and it posted a notice with further resources.

People who receive a notice, or who are patients of a practice that uses McKesson's oncology or specialty services, can take these general steps:

- Use credit monitoring if it is offered, and consider freezing credit files.
- Review insurance statements for treatment they did not receive.
- Be wary of calls or messages that cite real medical, billing, or order details. Contact the practice or insurer through a known number.

Organizations that rely on single sign-on for cloud services can reduce exposure to the method the group describes:

- Require phishing-resistant multi-factor authentication, and verify identity by a separate channel before a help desk resets access.
- Tell staff that IT support will not ask them to sign in to an unfamiliar page during a call.
- Limit which accounts can export records in bulk from customer databases and data warehouses, and alert on unusual volumes.
- Watch for newly registered domains that combine the company name with terms such as "claims" or "help".

## Sources & References

- [U.S. Securities and Exchange Commission: McKesson Corporation Form 8-K, August 25, 2026](https://www.sec.gov/Archives/edgar/data/927653/000092765326000247/mck-20260825.htm) — U.S. Securities and Exchange Commission, 2026-08-28
- [U.S. Securities and Exchange Commission: McKesson Corporation Form 10-Q, Commitments and Contingent Liabilities](https://www.sec.gov/Archives/edgar/data/927653/000092765326000281/R19.htm) — U.S. Securities and Exchange Commission, 2026-11-04
- [Have I Been Pwned: McKesson Data Breach](https://haveibeenpwned.com/Breach/McKesson) — Have I Been Pwned, 2026-09-10
- [BleepingComputer: McKesson Discloses Breach After ShinyHunters Claims Patient Data Theft](https://www.bleepingcomputer.com/news/security/mckesson-discloses-breach-after-shinyhunters-claims-patient-data-theft/) — BleepingComputer, 2026-08-28
- [SecurityWeek: McKesson Confirms Data Breach as Attacker Deadline Looms](https://www.securityweek.com/mckesson-confirms-data-breach-as-attacker-deadline-looms/) — SecurityWeek, 2026-08-31
- [Help Net Security: ShinyHunters claims it stole 284 million patient records from McKesson](https://www.helpnetsecurity.com/2026/08/31/healthcare-company-mckesson-data-breach/) — Help Net Security, 2026-08-31
- [The HIPAA Journal: McKesson Cyberattack: Stolen Data Includes 6.4 Million Unique Email Addresses](https://www.hipaajournal.com/mckesson-data-breach/) — The HIPAA Journal, 2026-09-18
- [Becker's Hospital Review: McKesson says cyber incident affected oncology, multispecialty customers](https://www.beckershospitalreview.com/healthcare-information-technology/cybersecurity/mckesson-says-cyber-incident-affected-oncology-multispecialty-customers/) — Becker's Hospital Review, 2026-09-22
- [Medical Daily: McKesson Narrows Confirmed Data Theft from Its Cyberattack to Oncology and Multispecialty Customers, Promises Patient Notices](https://www.medicaldaily.com/mckesson-data-breach-oncology-multispecialty-patient-notifications-478987) — Medical Daily, 2026-09-23
- [eSecurity Planet: McKesson Data Leak Includes 6.4M Email Addresses After $55.2M Extortion Demand](https://www.esecurityplanet.com/news/news-mckesson-breach-6-4-million-shinyhunters/) — eSecurity Planet, 2026-09-11

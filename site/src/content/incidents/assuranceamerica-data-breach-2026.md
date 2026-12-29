---
eventId: "TP-2026-0447"
title: "AssuranceAmerica Data Breach Exposes Driver's License Data of Nearly 7 Million People"
date: 2026-03-16
attackType: "Data Breach"
severity: high
sector: "Insurance"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "assuranceamerica"
  - "insurance"
  - "drivers-license"
  - "data-breach"
  - "personal-data"
  - "compromised-credentials"
  - "api-security"
sources:
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-625034"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/AA%20-%20Individual%20Notice%20Letter%20-%20CA.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://consumer.sc.gov/index.php/identity-theft-unit/security-breach-notices"
    publisher: "South Carolina Department of Consumer Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://consumer.sc.gov/sites/consumer/files/Documents/Security%20Breach%20Notices/2026/Consumer%20Letter-%20AssuranceAmerica%20Managing%20General%20Agency%2C%20Inc..pdf"
    publisher: "South Carolina Department of Consumer Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://consumer.sc.gov/sites/consumer/files/Documents/Security%20Breach%20Notices/2026/Consumer%20Letter%20-%20AssuranceAmerica%20Managing%20General%20Agency%2C%20LLC.pdf"
    publisher: "South Carolina Department of Consumer Affairs"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mass.gov/doc/2026-1781-assuranceamerica-managing-general-agency-llc/download"
    publisher: "Commonwealth of Massachusetts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA41355.pdf"
    publisher: "Washington State Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.atg.wa.gov/data-breach-notifications?page=2"
    publisher: "Washington State Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aol.com/articles/notice-data-breach-011500000.html"
    publisher: "AssuranceAmerica"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/assuranceamerica-data-breach-exposes-records-of-69-million-drivers/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/07/08/another-massive-data-breach-exposed-millions-of-drivers-license-numbers/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.foxnews.com/tech/insurance-breach-exposes-7m-drivers-licenses"
    publisher: "Fox News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.malwarebytes.com/blog/data-breaches/2026/07/6-9-million-drivers-license-numbers-stolen-from-assuranceamerica"
    publisher: "Malwarebytes"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.claimdepot.com/data-breach/assuranceamerica-2026"
    publisher: "ClaimDepot"
    publisherType: media
    reliability: R3
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The company said malicious activity targeted one employee and that it disabled compromised credentials and ended unauthorized sessions."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The company said an unauthorized third party accessed its IT systems and copied a number of data files."
---

## Summary

AssuranceAmerica Managing General Agency, an Atlanta-based car insurer that sells through independent agents, says an intruder copied data files from its IT systems in March 2026. The activity began on March 16 with an attack on one employee, and the company detected it the next day. The total reported to state authorities is 6,998,886 people. Driver's license numbers, contact details, and insurance records were involved. For a limited number of people, the files also held a tax ID or Social Security number.

A second, separate incident followed. The company says that on August 27, 2026, it detected suspicious requests to a programming interface that returned insurance quote information to business partners, and that personal data was affected there too, including driver's license numbers and dates of birth. No national total for that incident was found.

No group is known to have claimed either incident, and no public agency was found to have named an attacker. The company has not said whether it received a ransom demand.

## Technical Analysis

**The March intrusion.** The company's notices say suspicious activity was detected on part of its IT systems on March 17, 2026, and that it appeared to result from malicious activity on March 16 that targeted an employee. An unauthorized third party then accessed the systems and copied a number of data files.

The company disabled compromised credentials and ended unauthorized sessions, which indicates that an employee's account was misused. It has not explained how the employee was targeted. Malwarebytes described the start as a phishing attack; the company's own notices do not use that word, and TechCrunch wrote that it was unclear how the credentials were obtained.

Notices to individuals say each person's name was involved together with one or more of the following:

- contact information
- car insurance policy or account information
- driver or vehicle information
- information related to claims
- driver's license number
- tax ID information or Social Security number, for a limited number of people

State versions of the letter differ. The California and South Carolina versions list tax ID and Social Security numbers, while the version filed in Washington State does not.

**The August incident.** A later letter, filed in Massachusetts and South Carolina, describes suspicious external requests to a single application programming interface (API) endpoint that supplied quote information to some business partners. The company blocked the source addresses and stopped the activity. By September 8 it had identified the data involved: name, driver's license number, address, email address, telephone number, and date of birth. The letter does not mention the March intrusion, and no source reviewed links the two.

## Attack Chain

### Stage 1: An employee is targeted

Malicious activity on March 16 was directed at one employee. The method has not been disclosed.

### Stage 2: Access to company systems

An unauthorized third party reached parts of the IT environment. Compromised credentials were later disabled.

### Stage 3: Files copied

The intruder copied data files. The review to identify the people in them took until June 15.

### Stage 4: Separate quote interface incident

In August, external requests to one quote interface exposed further personal data. This was a distinct event with its own notices.

## Impact Assessment

| Figure | Incident | Source |
|---|---|---|
| 6,998,886 people in total | March | State attorney general filings in Maine (reported by BleepingComputer) and Indiana (reported by Fox News) |
| 611,046 South Carolina residents | March | South Carolina Department of Consumer Affairs, reported June 18 |
| 500,987 Texas residents | March | Texas filing, reported by ClaimDepot |
| 237,141 Indiana residents | March | Indiana filing, reported by ClaimDepot |
| 8,950 Washington residents | March | Washington State attorney general, reported June 17 |
| 22,952 South Carolina residents | August | South Carolina Department of Consumer Affairs, reported October 14 |

State figures are part of the national total for the same incident. The two incidents should not be added together, because some people may appear in both. Several headlines rounded the March total down to 6.9 million; the filed number is closer to 7 million.

**Identity fraud.** A driver's license number combined with a name, address, and date of birth can support false applications for credit, insurance, or benefits, and can make an impersonation attempt more convincing. The number usually stays the same for years. TechCrunch described the breach in July as the largest known exposure of US driver's license information in 2026 up to that point.

**People who may not expect a letter.** The files included driver, vehicle, and claims information. People may therefore be affected as listed drivers or parties to a claim, not only as policyholders.

The August letter says the company had no indication that the information in that incident had been misused.

## Attribution

No attacker has been named for either incident. Malwarebytes reported in July that nothing public tied the March intrusion to a known group, ransomware operation, or state. TechCrunch asked the company's leadership whether it had been in contact with the attackers or paid a ransom and received no answer.

## Timeline

### 2026-03-16 — Employee targeted

Malicious activity is directed at an AssuranceAmerica employee, according to the company.

### 2026-03-17 — Suspicious activity detected

The company finds the activity, brings in forensic specialists, and notifies law enforcement.

### 2026-06-15 — File review completed

The company finishes identifying the people whose data was in the copied files.

### 2026-06-17 — State filings begin

California's attorney general publishes the breach report, and Washington State records it the same day. South Carolina records it on June 18.

### 2026-07-08 — Press reports

TechCrunch reports the scale of the breach.

### 2026-07-10 — Letters mailed

Notices go out on or about this date, and the company issues a public notice on July 13.

### 2026-08-27 — Second incident detected

The company detects suspicious requests to a quote interface and blocks them.

### 2026-09-08 — Data in the second incident identified

The investigation establishes which personal information was affected.

### 2026-10-14 — Second incident recorded in South Carolina

The state lists 22,952 affected residents.

## Remediation & Mitigation

After the March intrusion, the company says it took affected servers offline, reset passwords, added monitoring and threat detection software, and gave staff further security instruction. After the August incident, it said it was reviewing its systems for improvements.

**For people who receive a letter:**

- Check whether it refers to March or August, and whether it lists a Social Security number. Some people may receive two letters.
- Use the monitoring if it is offered. Versions of both letters include 12 months of credit monitoring through IDX, but the versions filed in South Carolina and Washington for the March incident contained no such offer.
- Place a free credit freeze with Equifax, Experian, and TransUnion.
- Ask the state licensing agency what it offers for an exposed license number. Practice differs between states.
- Be careful with calls or messages about a policy, claim, or refund. Contact the insurer or agent through a known number.

**For insurers and others who run quote services.** These are general measures, not findings from this case:

- Return only the fields a partner needs, and mask license numbers and dates of birth.
- Authenticate every partner request, limit request rates, and alert on unusual volumes or patterns.
- Require phishing-resistant multi-factor authentication for staff, and be ready to revoke sessions as well as passwords.
- Limit how long driver and claims records are kept on systems that ordinary staff accounts can reach.

## Sources & References

- [California Department of Justice: AssuranceAmerica Managing General Agency, LLC breach report](https://oag.ca.gov/ecrime/databreach/reports/sb24-625034) — California Department of Justice, 2026-06-17
- [California Department of Justice: AssuranceAmerica individual notice letter (California)](https://oag.ca.gov/system/files/AA%20-%20Individual%20Notice%20Letter%20-%20CA.pdf) — California Department of Justice, 2026-06-17
- [South Carolina Department of Consumer Affairs: Security Breach Notices](https://consumer.sc.gov/index.php/identity-theft-unit/security-breach-notices) — South Carolina Department of Consumer Affairs, 2026-10-14
- [South Carolina Department of Consumer Affairs: AssuranceAmerica consumer letter (March incident)](https://consumer.sc.gov/sites/consumer/files/Documents/Security%20Breach%20Notices/2026/Consumer%20Letter-%20AssuranceAmerica%20Managing%20General%20Agency%2C%20Inc..pdf) — South Carolina Department of Consumer Affairs, 2026-06-18
- [South Carolina Department of Consumer Affairs: AssuranceAmerica consumer letter (August incident)](https://consumer.sc.gov/sites/consumer/files/Documents/Security%20Breach%20Notices/2026/Consumer%20Letter%20-%20AssuranceAmerica%20Managing%20General%20Agency%2C%20LLC.pdf) — South Carolina Department of Consumer Affairs, 2026-10-14
- [Commonwealth of Massachusetts: 2026-1781 AssuranceAmerica Managing General Agency, LLC](https://www.mass.gov/doc/2026-1781-assuranceamerica-managing-general-agency-llc/download) — Commonwealth of Massachusetts, 2026-12-17
- [Washington State Office of the Attorney General: AssuranceAmerica individual notice letter (Washington)](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA41355.pdf) — Washington State Office of the Attorney General, 2026-06-17
- [Washington State Office of the Attorney General: Data Breach Notifications](https://www.atg.wa.gov/data-breach-notifications?page=2) — Washington State Office of the Attorney General, 2026-07-16
- [AssuranceAmerica: Notice of Data Breach](https://www.aol.com/articles/notice-data-breach-011500000.html) — AssuranceAmerica, 2026-07-13
- [BleepingComputer: AssuranceAmerica data breach exposes records of 6.9 million drivers](https://www.bleepingcomputer.com/news/security/assuranceamerica-data-breach-exposes-records-of-69-million-drivers/) — BleepingComputer, 2026-07-09
- [TechCrunch: Another massive data breach exposed millions of driver's license numbers](https://techcrunch.com/2026/07/08/another-massive-data-breach-exposed-millions-of-drivers-license-numbers/) — TechCrunch, 2026-07-08
- [Fox News: Insurance breach exposes 7M driver's licenses](https://www.foxnews.com/tech/insurance-breach-exposes-7m-drivers-licenses) — Fox News, 2026-07-15
- [Malwarebytes: 6.9 million driver's license numbers stolen from AssuranceAmerica](https://www.malwarebytes.com/blog/data-breaches/2026/07/6-9-million-drivers-license-numbers-stolen-from-assuranceamerica) — Malwarebytes, 2026-07-09
- [ClaimDepot: AssuranceAmerica Data Breach Exposes Sensitive Info for 6.9 Million Individuals](https://www.claimdepot.com/data-breach/assuranceamerica-2026) — ClaimDepot, 2026-06-22

---
eventId: TP-2015-0003
title: U.S. Office of Personnel Management Breach
date: 2015-06-04
attackType: Data Breach
severity: critical
sector: Government
geography: United States
threatActor: "Unnamed China-linked actor"
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs: []
tags:
  - opm
  - data-breach
  - background-investigations
  - personnel-records
  - federal-government
  - social-security-numbers
  - fingerprints
  - identity-protection
  - us-cert
sources:
  - url: https://www.opm.gov/cybersecurity-resource-center
    publisher: U.S. Office of Personnel Management
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
  - url: https://oversight.house.gov/report/opm-data-breach-government-jeopardized-national-security-generation/
    publisher: U.S. House Committee on Oversight and Government Reform
    publisherType: government
    reliability: R1
    publicationDate: "2016-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://oversight.house.gov/wp-content/uploads/2016/09/Timeline-of-Key-Events-.pdf
    publisher: U.S. House Committee on Oversight and Government Reform
    publisherType: government
    reliability: R1
    publicationDate: "2016-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2016/09/congressional-report-slams-opm-on-data-breach/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2016-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.nbcnews.com/tech/security/clapper-china-leading-suspect-opm-hack-n381881
    publisher: NBC News
    publisherType: media
    reliability: R2
    publicationDate: "2015-06-25"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.presidency.ucsb.edu/documents/press-briefing-the-national-cyber-strategy
    publisher: The American Presidency Project
    publisherType: research
    reliability: R1
    publicationDate: "2018-09-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.gao.gov/products/gao-17-614
    publisher: U.S. Government Accountability Office
    publisherType: government
    reliability: R1
    publicationDate: "2017-08-03"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govexec.com/pay-benefits/2022/10/judge-finalized-63m-opm-hack-settlement-feds-two-months-damages/378950/
    publisher: Government Executive
    publisherType: media
    reliability: R2
    publicationDate: "2022-10-26"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govexec.com/management/2026/05/10-years-after-opm-breach-identity-protection-services-affected-feds-expire/413336/
    publisher: Government Executive
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2020-02-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.govexec.com/management/2026/08/opm-breach-victims-could-get-identity-protection-life/415167/
    publisher: Government Executive
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-03"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1078
    techniqueName: Valid Accounts
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: The House Oversight Committee timeline says the intruder gained a foothold on May 7, 2014 with the credentials of a background investigation contractor.
  - techniqueId: T1056.001
    techniqueName: Keylogging
    tactic: Collection
    attackVersion: v19.0
    confidence: confirmed
    evidence: Krebs on Security, summarizing the House report, described keystroke-logging malware on the workstations of database administrators.
  - techniqueId: T1213
    techniqueName: Data from Information Repositories
    tactic: Collection
    attackVersion: v19.0
    confidence: confirmed
    evidence: OPM said background investigation and personnel records were stolen from its systems.
---

## Summary

Intruders stole personnel files and background investigation records from the U.S. Office of Personnel Management (OPM) in 2014 and early 2015. The agency disclosed the loss of personnel records on June 4, 2015 and the loss of background investigation data on July 9, 2015.

OPM's final figures are 21.5 million people in the background investigation incident and 4.2 million current and former federal employees in the personnel records incident. Most of the second group were also in the first, and about 600,000 were affected only by the personnel records theft. About 5.6 million records included fingerprints.

Senior U.S. officials, including the Attorney General in 2020, have publicly blamed China without publishing evidence.

## Technical Analysis

The fullest public account is a September 2016 report by the House Committee on Oversight and Government Reform. It describes two intrusions that it considered likely connected and possibly coordinated.

**First intrusion.** The committee dated the earliest known access to OPM's network to July 2012. A third party told OPM about a breach in March 2014, and OPM watched that intruder until it expelled them on May 27, 2014. Before that, the intruder had taken documents describing the systems that held background investigation data.

**Second intrusion.** On May 7, 2014, while the first was still being watched, an intruder logged in with the credentials of KeyPoint, a contractor that carried out background investigations. They installed malware and set up a backdoor. The May 27 cleanup missed this foothold.

According to Krebs on Security's summary of the report, OPM had seen keystroke-logging malware on the workstations of database administrators. The report concluded that two-factor authentication for remote logins, which OPM adopted in early 2015, would have cut off the second intruder had it come earlier.

The committee's overall finding was that the breach had been preventable and that OPM's leaders had not acted on repeated warnings from the agency's inspector general.

## Attack Chain

### Stage 1: Early Access and Reconnaissance

The first intruder was inside the network by July 2012 and later took technical documents about OPM's systems.

### Stage 2: Entry With Contractor Credentials

The second intruder logged in on May 7, 2014 with a contractor's credentials, then installed malware and a backdoor.

### Stage 3: Reaching Sensitive Servers

In June 2014 a remote desktop session reached sensitive servers. The committee believed the intruder first reached the mainframe around this time.

### Stage 4: Data Theft

Background investigation data was taken in July and August 2014. Personnel records followed in December 2014, from an Interior Department data center that held OPM data. Fingerprint data appears to have been taken around March 26, 2015.

## Impact Assessment

Background investigation files hold far more than identity data. OPM listed Social Security numbers for all 21.5 million people, and said that usernames and passwords used to fill in the investigation forms were also taken. The files cover applicants for security clearances and, in many cases, their spouses or partners.

Congress required identity protection for the victims, later extended to ten years with up to $5 million in insurance. Government Executive reported in May 2026 that OPM's two contracts with the provider were worth $340 million and up to $416 million.

A class action over the breach was settled for $63 million, and a federal judge gave final approval in October 2022. Claimants had to show out-of-pocket costs or lost time. By May 2026 just over 5,000 people had received a total of $4.8 million, and the remaining $58.2 million had gone back to the Treasury.

## Attribution

Three senior U.S. officials have named China in public:

- **James Clapper**, then Director of National Intelligence, called China "the leading suspect" at a conference in June 2015.
- **John Bolton**, then National Security Adviser, referred to "the hacking of the Office of Personnel Management by China" at a White House briefing on September 20, 2018.
- **William Barr**, then Attorney General, listed the theft of OPM's personnel records among examples of China's appetite for Americans' personal data when he announced charges in the Equifax case on February 10, 2020.

None of them gave evidence or named a unit or group, and no charges for the OPM breach were found in a search on 2026-12-24. OPM's own pages do not name anyone. The House committee wrote of a "foreign adversary."

## Timeline

### 2012-07 — Earliest Known Access

The House committee's timeline places the first known intrusion in this month.

### 2014-03 — First Intruder Detected

A third party identified the breach and OPM was notified.

### 2014-05-07 — Second Intruder Enters

An intruder used a contractor's credentials to get into the network.

### 2014-05-27 — First Intruder Expelled

OPM removed the intruder it had been watching but not the second one.

### 2014-07 — Background Data Theft Begins

Background investigation data was stolen in July and August. In the same month OPM acknowledged an earlier theft of material but said that no personal information had been lost.

### 2014-12 — Personnel Records Stolen

Records were taken from an Interior Department data center.

### 2015-03-26 — Fingerprint Data

The committee's timeline places the likely theft of fingerprint data around this date.

### 2015-04-15 — Discovery

OPM told US-CERT about suspicious traffic tied to the domain opmsecurity[.]org.

### 2015-06-04 — Personnel Records Breach Disclosed

OPM said that the records of 4.2 million people had been compromised.

### 2015-07-09 — Background Investigation Breach Disclosed

OPM announced the larger incident.

### 2016-09-07 — House Report

The Oversight Committee published its findings.

### 2017-08-03 — GAO Review

GAO found that OPM had completed 11 of 19 US-CERT recommendations and was still working on the rest.

### 2020-02-10 — Attorney General Blames China

The U.S. Attorney General cited the OPM theft while announcing the Equifax charges.

### 2022-10-26 — Settlement Approved

A judge approved the $63 million settlement.

### 2026-05 — Protection Expiring

Government Executive reported that coverage was ending for victims on the tenth anniversary of their enrollment. In August it reported that the program was due to close on September 30, and that members of Congress planned a bill to give victims protection for life.

## Remediation & Mitigation

GAO's 2017 review made five recommendations of its own, on tracking and checking fixes, using threat indicators, training, and quality assurance. GAO now lists all five as closed and implemented, the last of them in fiscal 2023.

People affected should check whether their coverage has ended. Notices began going out in late 2025, and the program was due to close on September 30, 2026. A credit freeze and regular checks of credit reports remain useful afterward, because Social Security numbers and fingerprints cannot be replaced like a password.

For organizations, the case supports requiring multi-factor authentication for every remote login including contractors, searching for other footholds before announcing that an intruder is gone, and treating the theft of system documentation as a sign of a later attack.

An earlier version said that the way in and the course of the intrusion were not publicly known. That was wrong and was corrected on 2026-12-24.

## Sources & References

- [U.S. Office of Personnel Management: Cybersecurity Resource Center](https://www.opm.gov/cybersecurity-resource-center) — U.S. Office of Personnel Management, 2026-12-24
- [U.S. House Committee on Oversight and Government Reform: The OPM Data Breach: How the Government Jeopardized Our National Security for More than a Generation](https://oversight.house.gov/report/opm-data-breach-government-jeopardized-national-security-generation/) — U.S. House Committee on Oversight and Government Reform, 2016-09-07
- [U.S. House Committee on Oversight and Government Reform: Timeline of Key Events](https://oversight.house.gov/wp-content/uploads/2016/09/Timeline-of-Key-Events-.pdf) — U.S. House Committee on Oversight and Government Reform, 2016-09-07
- [Krebs on Security: Congressional Report Slams OPM on Data Breach](https://krebsonsecurity.com/2016/09/congressional-report-slams-opm-on-data-breach/) — Krebs on Security, 2016-09-07
- [NBC News: China Is 'Leading Suspect' in OPM Hacks, Says Intelligence Chief James Clapper](https://www.nbcnews.com/tech/security/clapper-china-leading-suspect-opm-hack-n381881) — NBC News, 2015-06-25
- [The American Presidency Project: Press Briefing on the National Cyber Strategy](https://www.presidency.ucsb.edu/documents/press-briefing-the-national-cyber-strategy) — The American Presidency Project, 2018-09-20
- [U.S. Government Accountability Office: Information Security: OPM Has Improved Controls, but Further Efforts Are Needed](https://www.gao.gov/products/gao-17-614) — U.S. Government Accountability Office, 2017-08-03
- [Government Executive: A Judge Has Finalized the $63M OPM Hack Settlement. Feds Now Have Two Months to Sign Up for Damages.](https://www.govexec.com/pay-benefits/2022/10/judge-finalized-63m-opm-hack-settlement-feds-two-months-damages/378950/) — Government Executive, 2022-10-26
- [Government Executive: 10 years after OPM data breach, identity protection benefits for affected feds start to expire](https://www.govexec.com/management/2026/05/10-years-after-opm-breach-identity-protection-services-affected-feds-expire/413336/) — Government Executive, 2026-05-05
- [U.S. Department of Justice: Attorney General William P. Barr Announces Indictment of Four Members of China's Military for Hacking into Equifax](https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military) — U.S. Department of Justice, 2020-02-10
- [Government Executive: OPM breach victims could get identity protection for life](https://www.govexec.com/management/2026/08/opm-breach-victims-could-get-identity-protection-life/415167/) — Government Executive, 2026-08-03

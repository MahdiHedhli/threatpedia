---
eventId: TP-2015-0001
title: "Anthem Health Insurance Data Breach"
date: 2015-01-27
attackType: Data Breach
severity: critical
sector: Healthcare
geography: United States
threatActor: "Black Vine"
attributionConfidence: A3
reviewStatus: "under_review"
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves: []
relatedSlugs: []
tags:
  - data-breach
  - healthcare
  - china
  - espionage
  - pii
  - hipaa
  - insurance
sources:
  - url: https://www.justice.gov/opa/pr/member-sophisticated-china-based-hacking-group-indicted-series-computer-intrusions-including
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2019-05-09"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.commerce.alaska.gov/web/Portals/11/Pub/Companies/Exams/MCE16-09.pdf
    publisher: Alaska Division of Insurance
    publisherType: government
    reliability: R1
    publicationDate: "2016-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: https://portal.ct.gov/ag/press-releases/2020-press-releases/connecticut-leads-multistate-settlement-over-2014-anthem-data-breach
    publisher: Connecticut Attorney General
    publisherType: government
    reliability: R1
    publicationDate: "2020-09-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.hunton.com/privacy-and-cybersecurity-law-blog/ocr-enters-record-settlement-anthem
    publisher: Hunton
    publisherType: research
    reliability: R2
    publicationDate: "2018-10-22"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.security.com/threat-intelligence/black-vine-cyberespionage-aerospace-healthcare
    publisher: Symantec
    publisherType: vendor
    reliability: R2
    publicationDate: "2015-07-28"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.csoonline.com/article/2880352/anthem-confirms-data-breach-but-full-extent-remains-unknown.html
    publisher: CSO
    publisherType: media
    reliability: R2
    publicationDate: "2015-02-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://techcrunch.com/2015/02/04/health-insurance-provider-anthem-reports-massive-data-breach
    publisher: TechCrunch
    publisherType: media
    reliability: R2
    publicationDate: "2015-02-04"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2020-02-10"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.002
    techniqueName: Spearphishing Link
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: The Department of Justice described tailored spearphishing emails with embedded links. State insurance examiners traced the breach to a phishing email opened at an Anthem subsidiary on February 18, 2014.
  - techniqueId: T1078
    techniqueName: Valid Accounts
    tactic: Privilege Escalation
    attackVersion: v19.0
    confidence: confirmed
    evidence: The examiners counted at least 50 accounts used by the attacker, and an Anthem memo described a database query run with an administrator's logon information.
  - techniqueId: T1213.006
    techniqueName: Databases
    tactic: Collection
    attackVersion: v19.0
    confidence: confirmed
    evidence: The examiners said queries to Anthem's data warehouse led to the exfiltration of about 78.8 million unique user records.
  - techniqueId: T1560
    techniqueName: Archive Collected Data
    tactic: Collection
    attackVersion: v19.0
    confidence: confirmed
    evidence: The U.S. indictment, as summarized by the Department of Justice, says stolen data was placed in encrypted archive files.
  - techniqueId: T1070.004
    techniqueName: File Deletion
    tactic: Stealth
    attackVersion: v19.0
    confidence: confirmed
    evidence: The Department of Justice said the defendants deleted certain archive files containing personal data in late January 2015.
---

## Summary

Anthem, a large U.S. health insurer, disclosed in February 2015 that attackers had taken personal data from its systems. State insurance examiners later put the number of consumers at about 78.8 million and dated the first compromise to February 18, 2014, almost a year before the company noticed.

The stolen data included names, dates of birth, Social Security numbers, health care identification numbers, addresses, email addresses, and employment information. Anthem said at the time that it had no evidence that medical or credit card information was targeted or compromised.

In May 2019 the U.S. Department of Justice announced charges against Fujie Wang, a Chinese national, and a second person charged as John Doe. It described them as members of a hacking group operating in China. The charges are allegations.

## Technical Analysis

The most detailed public account of the intrusion is a multistate examination report by insurance regulators, dated December 1, 2016. It says a user at Amerigroup, an Anthem subsidiary, opened a phishing email, which allowed malicious files to be downloaded to that user's computer. The attacker went on to use at least 50 accounts and compromise at least 90 systems, and reached the company's data warehouse. Queries there produced the 78.8 million records that were taken.

The Justice Department's account agrees on the outline: tailored spearphishing emails with embedded links, a backdoor that gave remote access, reconnaissance of the enterprise data warehouse in October and November 2014, and stolen data moved to China in encrypted archive files in January 2015. It adds that the defendants deleted some of those archives in late January 2015.

Symantec linked the breach to a group it calls Black Vine. It listed three custom malware families used by the group, Hurix, Sakurel, and Mivast, but its summary did not say how Anthem itself was entered.

The examiners judged Anthem's security before the breach to be in line with or better than what is typical for an organization of its size and type, while finding that the attacker had exploited certain gaps.

## Attack Chain

### Stage 1: Phishing

A user at Amerigroup opened a phishing email on February 18, 2014, and malicious files were downloaded.

### Stage 2: Remote Access and Spread

A backdoor gave the intruders remote access. They used at least 50 accounts and compromised at least 90 systems.

### Stage 3: Data Warehouse Queries

The intruders studied the enterprise data warehouse and ran queries against it. An Anthem memo reported by CSO dated the earliest known abnormal queries to December 10, 2014.

### Stage 4: Theft and Cleanup

Encrypted archives of personal data were transferred to China, according to the Justice Department. Some of the archives were then deleted from the victims' networks.

## Impact Assessment

About 78.8 million people were affected. The examiners' settlement estimated that at least 12 million of them were minors.

According to the regulators' settlement agreement, Anthem's costs included $115 million for security improvements, $112 million for credit protection, $31 million for notification, and $2.5 million for consultants, about $260 million in total. It also committed to at least $30 million in further security work.

Three later settlements followed:

- **Class action:** a $115 million fund for credit monitoring, cash payments, and out-of-pocket losses.
- **Federal health privacy regulator:** $16 million to the HHS Office for Civil Rights in October 2018, over potential HIPAA violations.
- **States:** $39.5 million with a 43-state coalition and California, announced on September 30, 2020.

## Attribution

U.S. officials and Symantec point to China. The 2019 charges do not say that the Chinese government directed the operation, although the U.S. Attorney General later linked it to China in a speech.

- **Department of Justice (2019):** charged members of a group operating in China. Its announcement does not say that the Chinese government was behind the breach.
- **U.S. Attorney General (2020):** William Barr, announcing charges in the Equifax case on February 10, 2020, listed the Anthem intrusion among examples of China's appetite for Americans' personal data. He did not name a group or give evidence for it.
- **State insurance examiners (2016):** reported that CrowdStrike had identified the attacker with high confidence and had concluded with medium confidence that it was acting for a foreign government. The report did not name the country.
- **Symantec (2015):** attributed the breach to Black Vine, a cyberespionage group active since 2012 against aerospace, health care, energy, and other sectors.

The 2019 indictment also covers intrusions at three other U.S. businesses, which are not named.

## Timeline

### 2014-02-18 — First Compromise

A phishing email was opened at Amerigroup, according to the state examiners.

### 2014-12-10 — Earliest Known Abnormal Queries

An Anthem memo gave this date for the first unusual database activity.

### 2015-01-27 — Breach Discovered

A database administrator saw a query running under their own logon information, stopped it, and alerted the security team.

### 2015-01-29 — Attack Confirmed

Anthem concluded that it had been attacked, according to the memo reported by CSO. The memo dated the report to federal law enforcement to this day. The examiners said the FBI was told immediately after discovery.

### 2015-02-04 — Public Disclosure

Anthem announced the breach. Early press reports said that up to 80 million customers could be affected.

### 2015-07-28 — Symantec Names Black Vine

Symantec published its report on the group.

### 2016-12-01 — Regulators' Examination Report

State insurance regulators completed their multistate examination.

### 2018-10 — Federal Settlement

Anthem agreed to pay $16 million and carry out a corrective action plan.

### 2019-05-09 — Charges Announced

The Justice Department announced the indictment of Wang and John Doe.

### 2020-02-10 — Attorney General Cites Anthem

The U.S. Attorney General listed the breach among thefts of data by China.

### 2020-09-30 — Multistate Settlement

State attorneys general announced the $39.5 million settlement.

## Remediation & Mitigation

The examiners said Anthem removed the attacker's access within three days of finding the breach. The company introduced two-factor authentication on all remote access tools, a privileged account management system, more logging, and extra monitoring of critical databases. It also reset the passwords of all privileged users.

The federal regulator alleged failures in risk analysis, review of system activity, incident response, and access controls. The 2020 state settlement required a security program built on zero trust principles, with network segmentation, multi-factor authentication, encryption, and three years of outside assessments.

For other holders of large personal data sets, the case supports a few plain measures: require strong authentication for administrators and remote access, alert on unusual database queries, limit which accounts can read a whole data warehouse, and include subsidiaries in security monitoring.

An earlier version dated the data warehouse access to May 2014, described lookalike domains and HTTPS command traffic, and said the FBI had blamed the Chinese state in 2019. Those statements were removed on 2026-12-24 because no source that could be opened supports them.

## Sources & References

- [U.S. Department of Justice: Member of Sophisticated China-Based Hacking Group Indicted for Series of Computer Intrusions, Including 2015 Data Breach of Health Insurer Anthem Inc. Affecting Over 78 Million People](https://www.justice.gov/opa/pr/member-sophisticated-china-based-hacking-group-indicted-series-computer-intrusions-including) — U.S. Department of Justice, 2019-05-09
- [Alaska Division of Insurance: Report of the Multistate Targeted Market Conduct and Financial Examination of Anthem Insurance Companies, Inc. and its Affiliates](https://www.commerce.alaska.gov/web/Portals/11/Pub/Companies/Exams/MCE16-09.pdf) — Alaska Division of Insurance, 2016-12-01
- [Connecticut Attorney General: Connecticut Leads $39.5 Million Multistate Settlement Over 2014 Anthem Data Breach](https://portal.ct.gov/ag/press-releases/2020-press-releases/connecticut-leads-multistate-settlement-over-2014-anthem-data-breach) — Connecticut Attorney General, 2020-09-30
- [Hunton: OCR Enters into Record Settlement with Anthem](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ocr-enters-record-settlement-anthem) — Hunton, 2018-10-22
- [Symantec: Black Vine: Formidable cyberespionage group targeted aerospace, healthcare since 2012](https://www.security.com/threat-intelligence/black-vine-cyberespionage-aerospace-healthcare) — Symantec, 2015-07-28
- [CSO: Anthem confirms data breach, but full extent remains unknown](https://www.csoonline.com/article/2880352/anthem-confirms-data-breach-but-full-extent-remains-unknown.html) — CSO, 2015-02-05
- [TechCrunch: Health Insurance Provider Anthem Reports Massive Data Breach](https://techcrunch.com/2015/02/04/health-insurance-provider-anthem-reports-massive-data-breach) — TechCrunch, 2015-02-04
- [U.S. Department of Justice: Attorney General William P. Barr Announces Indictment of Four Members of China's Military for Hacking into Equifax](https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military) — U.S. Department of Justice, 2020-02-10

---
eventId: TP-2017-0003
title: Equifax Data Breach
date: 2017-05-13
attackType: Data Breach
severity: critical
sector: Financial Services
geography: United States
threatActor: PLA 54th Research Institute
attributionConfidence: A1
attributionRationale: "A U.S. indictment announced on February 10, 2020 charges four members of the Chinese military's 54th Research Institute. The charges are allegations that have not been tested at trial."
reviewStatus: under_review
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves:
  - CVE-2017-5638
relatedSlugs:
  - "apache-struts-rce-cve-2017-5638"
tags:
  - data-breach
  - equifax
  - apache-struts
  - pii
  - china
  - pla
  - ftc
  - cve-2017-5638
  - financial-services
sources:
  - url: "https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf"
    publisher: "U.S. House Committee on Oversight and Government Reform"
    publisherType: government
    reliability: R1
    publicationDate: "2018-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.gao.gov/products/gao-18-559"
    publisher: "U.S. Government Accountability Office"
    publisherType: government
    reliability: R1
    publicationDate: "2018-08-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/opa/pr/chinese-military-personnel-charged-computer-fraud-economic-espionage-and-wire-fraud-hacking"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-02-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/0000033185/000119312518154706/d583804dex991.htm"
    publisher: "Equifax"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-05-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/0000033185/000119312518065580/d530771dex991.htm"
    publisher: "Equifax"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-03-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ftc.gov/news-events/news/press-releases/2019/07/equifax-pay-575-million-part-settlement-ftc-cfpb-states-related-2017-data-breach"
    publisher: "Federal Trade Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2019-07-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ftc.gov/enforcement/cases-proceedings/refunds/equifax-data-breach-settlement"
    publisher: "Federal Trade Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.fca.org.uk/news/press-releases/equifax-ltd-fine-cyber-security-breach"
    publisher: "UK Financial Conduct Authority"
    publisherType: government
    reliability: R1
    publicationDate: "2023-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://uk.news.yahoo.com/uk-regulator-fines-equifax-ltd-500-000-pounds-000815078--sector.html"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2018-09-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2019/pipeda-2019-001"
    publisher: "Office of the Privacy Commissioner of Canada"
    publisherType: government
    reliability: R1
    publicationDate: "2019-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://struts.apache.org/announce-2017.html"
    publisher: "Apache Software Foundation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2017-5638"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The House committee and the Justice Department both say the attackers exploited an Apache Struts flaw in Equifax's online dispute portal."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The House committee report says about 30 unique web shells were used in the attack."
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The House committee report says the attackers found a file of unencrypted usernames and passwords and used them to reach 48 other databases."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The House committee report and the Justice Department both say the attackers ran about 9,000 database queries."
  - techniqueId: "T1560"
    techniqueName: "Archive Collected Data"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The Justice Department alleges that query results were stored in temporary files, compressed, and split before they were moved out."
---

## Summary

Between May and July 2017, attackers stole personal data on about 147 million people from Equifax, a U.S. credit reporting company. They got in through an online dispute portal that still had [CVE-2017-5638](/zero-days/apache-struts-rce-cve-2017-5638/), a flaw in the Apache Struts web framework. A fix had been available since March 7, 2017.

The attackers were inside for 76 days, according to a U.S. House committee report. Equifax found them on July 29, 2017, and announced the breach on September 7.

In February 2020, the U.S. Department of Justice announced charges against four members of the Chinese military. Equifax agreed in 2019 to pay at least $575 million to settle with U.S. federal and state authorities.

## Technical Analysis

CVE-2017-5638 is in the Struts Jakarta Multipart parser, which handles file uploads. A crafted HTTP header lets a remote attacker run commands without signing in. It affects Struts 2.3.x before 2.3.32 and 2.5.x before 2.5.10.1, and the National Vulnerability Database rates it 9.8 out of 10. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added it to the Known Exploited Vulnerabilities catalog on November 3, 2021.

The vulnerable portal ran on an Equifax system called ACIS. The investigations point to several failures:

- **Patching.** The U.S. Department of Homeland Security alerted Equifax the day after the fix came out. On March 9, an internal email told staff to patch within 48 hours. The Federal Trade Commission (FTC) says no one checked that it was done.
- **Traffic inspection.** The device that monitored ACIS traffic was not working because its security certificate had expired. The House committee says it had been inactive for 19 months. It notes that the U.S. Government Accountability Office (GAO) put the figure at ten.
- **Segmentation.** The portal needed only three databases, but nothing separated it from many unrelated ones.
- **Plain-text data.** Network credentials, Social Security numbers, and other sensitive data were stored unencrypted.

## Attack Chain

### Stage 1: Early Probing

The House committee report dates the first signs of the flaw being exploited on Equifax servers to March 10, 2017.

### Stage 2: Entry Through the Portal

The main attack began on May 13, 2017. The attackers used the Struts flaw to get into ACIS. About 30 web shells were used during the attack.

### Stage 3: Stolen Credentials

The attackers found a file of unencrypted usernames and passwords. They used it to reach 48 unrelated databases.

### Stage 4: Database Queries

They sent about 9,000 queries and found unencrypted personal data 265 times.

### Stage 5: Data Removal

The House committee says the attackers put compressed files of query results in a web-accessible directory and downloaded them from there. The Justice Department alleges that the files were also split, and that they went to computers outside the United States. It says they sent traffic through about 34 servers in nearly 20 countries, deleted the compressed files, and wiped log files daily.

## Impact Assessment

In May 2018, Equifax gave these approximate counts of affected U.S. consumers:

| Data | Consumers |
|---|---|
| Name | 146.6 million |
| Date of birth | 146.6 million |
| Social Security number | 145.5 million |
| Address | 99 million |
| Gender | 27.3 million |
| Phone number | 20.3 million |
| Driver's license number | 17.6 million |
| Email address | 1.8 million |
| Payment card number and expiration date | 209,000 |
| Taxpayer ID | 97,500 |

The attackers also reached images that about 182,000 consumers had uploaded to the portal. They included about 38,000 driver's licenses and 3,200 passports or passport cards.

People outside the United States were affected too. The UK Financial Conduct Authority (FCA) counts about 13.8 million UK consumers. The country's data protection regulator, the Information Commissioner's Office (ICO), had earlier said up to 15 million. Canada's privacy commissioner reports about 19,000 Canadians, almost all of whom had their social insurance numbers exposed.

The 2019 U.S. settlement was for at least $575 million and up to $700 million:

- $300 million for a consumer fund, with up to $125 million more if needed
- $175 million for 48 states, the District of Columbia, and Puerto Rico
- $100 million in penalties to the Consumer Financial Protection Bureau

In September 2018, the ICO fined Equifax's UK company £500,000. In October 2023, the FCA fined the same company £11,164,400 for failing to oversee the security of UK consumer data held by its U.S. parent. The regulator called the attack entirely preventable.

Equifax's chief information officer and chief security officer retired on September 15, 2017. Its chief executive left on September 26.

## Attribution

A federal grand jury in Atlanta indicted Wu Zhiyong, Wang Qian, Xu Ke, and Liu Lei. The Justice Department says they belonged to the 54th Research Institute, part of the People's Liberation Army. The nine counts cover computer fraud, economic espionage, and wire fraud. Prosecutors also allege the theft of trade secrets in the form of Equifax's data compilations and database designs.

These are allegations. The department's announcement says the defendants are presumed innocent unless proven guilty.

## Timeline

### 2017-03-07 — Struts Fix Released

Apache releases Struts 2.3.32 and 2.5.10.1.

### 2017-03-08 — Equifax Alerted

The Department of Homeland Security alerts Equifax to the flaw. An internal patch order follows on March 9.

### 2017-05-13 — Attack Begins

Attackers enter through the dispute portal.

### 2017-07-29 — Suspicious Traffic Found

Equifax replaces the expired certificate and sees suspicious web traffic at once.

### 2017-07-30 — Portal Shut Down

Equifax takes the ACIS portal offline, which ends the attack.

### 2017-08-02 — Outside Investigators Hired

Equifax engages Mandiant.

### 2017-09-07 — Breach Announced

Equifax says 143 million U.S. consumers are affected.

### 2018-03-01 — More People Identified

Equifax adds about 2.4 million U.S. consumers whose names and partial driver's license data were stolen.

### 2018-09-20 — First UK Fine

The ICO's £500,000 fine is announced.

### 2019-07-22 — U.S. Settlement

The FTC announces the settlement.

### 2020-02-10 — Charges Announced

The Justice Department announces the indictment.

### 2023-10-13 — Second UK Fine

The FCA announces its fine.

### 2024-01-22 — Claim Deadline

The deadline to file a claim under the U.S. settlement passes.

## Remediation & Mitigation

**For affected people.** The FTC says free identity restoration help under the settlement runs until January 2029, even for people who never filed a claim. It also says U.S. consumers can get seven free Equifax credit reports a year through 2026.

**For organizations that run Struts.** Any version in the affected ranges should already have been replaced. CISA's instruction is to apply the vendor's updates. A server that was exposed while unpatched should be checked for web shells and other signs of entry, because patching does not remove them.

General lessons from the investigations:

- Keep an inventory of internet-facing software, and confirm by scan that urgent patches were applied.
- Track certificate expiry on security monitoring devices, and alert when a device stops inspecting traffic.
- Limit which databases a public web server can reach.
- Keep credentials out of plain-text files, and encrypt stored identity data.
- Alert on unusual numbers of database queries.

## Sources & References

- [U.S. House Committee on Oversight and Government Reform: The Equifax Data Breach](https://oversight.house.gov/wp-content/uploads/2018/12/Equifax-Report.pdf) — U.S. House Committee on Oversight and Government Reform, 2018-12-10
- [U.S. Government Accountability Office: Data Protection: Actions Taken by Equifax and Federal Agencies in Response to the 2017 Breach](https://www.gao.gov/products/gao-18-559) — U.S. Government Accountability Office, 2018-08-30
- [U.S. Department of Justice: Chinese Military Personnel Charged with Computer Fraud, Economic Espionage and Wire Fraud for Hacking into Credit Reporting Agency Equifax](https://www.justice.gov/opa/pr/chinese-military-personnel-charged-computer-fraud-economic-espionage-and-wire-fraud-hacking) — U.S. Department of Justice, 2020-02-10
- [Equifax: Form 8-K, Exhibit 99.1 (statement to congressional committees on the 2017 incident)](https://www.sec.gov/Archives/edgar/data/0000033185/000119312518154706/d583804dex991.htm) — Equifax, 2018-05-07
- [Equifax: Equifax Releases Updated Information on 2017 Cybersecurity Incident](https://www.sec.gov/Archives/edgar/data/0000033185/000119312518065580/d530771dex991.htm) — Equifax, 2018-03-01
- [Federal Trade Commission: Equifax to Pay $575 Million as Part of Settlement with FTC, CFPB, and States Related to 2017 Data Breach](https://www.ftc.gov/news-events/news/press-releases/2019/07/equifax-pay-575-million-part-settlement-ftc-cfpb-states-related-2017-data-breach) — Federal Trade Commission, 2019-07-22
- [Federal Trade Commission: Equifax Data Breach Settlement](https://www.ftc.gov/enforcement/cases-proceedings/refunds/equifax-data-breach-settlement) — Federal Trade Commission, 2024-11-04
- [UK Financial Conduct Authority: Financial watchdog fines Equifax Ltd £11 million for role in one of the largest cyber security breaches in history](https://www.fca.org.uk/news/press-releases/equifax-ltd-fine-cyber-security-breach) — UK Financial Conduct Authority, 2023-10-13
- [Reuters: UK regulator fines Equifax Ltd 500,000 pounds for 2017 security breach](https://uk.news.yahoo.com/uk-regulator-fines-equifax-ltd-500-000-pounds-000815078--sector.html) — Reuters, 2018-09-20
- [Office of the Privacy Commissioner of Canada: Investigation into Equifax Inc. and Equifax Canada Co.'s compliance with PIPEDA in light of the 2017 breach of personal information](https://priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2019/pipeda-2019-001) — Office of the Privacy Commissioner of Canada, 2019-04-09
- [Apache Software Foundation: Announcements 2017](https://struts.apache.org/announce-2017.html) — Apache Software Foundation, 2017-03-07
- [National Vulnerability Database: CVE-2017-5638](https://nvd.nist.gov/vuln/detail/CVE-2017-5638) — National Vulnerability Database, 2026-06-17

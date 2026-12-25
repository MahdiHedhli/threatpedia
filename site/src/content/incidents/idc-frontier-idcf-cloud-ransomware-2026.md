---
eventId: TP-2026-0431
title: "IDC Frontier IDCF Cloud Ransomware Attack"
date: 2026-10-07
attackType: Ransomware
severity: high
sector: Technology / Cloud Services
geography: Japan
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "connectwise-cloud-backup-storm-0940-compromise-2026"
  - "kddi-isp-email-platform-breach-2026"
tags:
  - "ransomware"
  - "idc-frontier"
  - "idcf-cloud"
  - "softbank"
  - "japan"
  - "cloud"
  - "virtualization"
  - "service-provider"
  - "open-source-software"
  - "backup"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "IDC Frontier says a third party exploited a vulnerability in open-source software used by the authentication system of the IDCF Cloud Portal."
  - techniqueId: "T1098"
    techniqueName: "Account Manipulation"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: possible
    evidence: "IDC Frontier says the login passwords of up to four portal users were changed without authorization. It does not say why the attacker changed them."
  - techniqueId: "T1489"
    techniqueName: "Service Stop"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "IDC Frontier says the attacker shut down customers' virtual servers before encrypting them."
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "IDC Frontier describes a ransomware attack in which customers' virtual servers were encrypted."
sources:
  - url: "https://www.idcf.jp/pdf/topics/20261027/20261027_IDCF_UA_Update7_EN.pdf"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.idcf.jp/news/topics/20261027001"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.idcf.jp/news/topics/20261018001"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.idcf.jp/news/topics/20261014001"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.idcf.jp/news/topics/20261008001"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.idcf.jp/news/topics/20261007002"
    publisher: "IDC Frontier"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jreast.co.jp/press/2026/20261009_ho02.pdf"
    publisher: "JR East"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jrkyushu.co.jp/common/inc/news/newtopics/__icsFiles/afieldfile/2026/10/15/202691015_mail_address_access.pdf"
    publisher: "JR Kyushu"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nissui.co.jp/news/20261020.html"
    publisher: "Nissui"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sixapart.jp/movabletype/news/2026/10/28-1300.html"
    publisher: "Six Apart"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/ransomware-attack-disrupts-japans-idcf-cloud-used-by-govt-clients/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mynavi.jp/techplus/article/20261109-5288070/"
    publisher: "Mynavi News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.issoh.co.jp/tech/details/18199/"
    publisher: "Issoh"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-15"
    accessDate: "2026-12-25"
    archived: false
---

## Summary

On October 7, 2026, ransomware struck IDCF Cloud, a Japanese cloud platform run by the SoftBank subsidiary IDC Frontier. The attacker stopped and encrypted customers' virtual servers in four zones of the company's East Japan Region 1. IDC Frontier says 495 companies and local governments were affected.

The company's final investigation notice, dated October 27, says the attacker entered through a vulnerability in open-source software used by the login system of the customer portal, then gained administrator rights over the virtualization platform. IDC Frontier found no sign that data inside customers' virtual servers was taken. It says it did not negotiate with the attacker or pay a ransom.

Backups turned out better than first feared, but not for everyone. On October 8 the company expected that customer data in the four zones could not be recovered. It later confirmed that backups could be retrieved for 206 of the 495 customers. No group has been publicly identified, and the vulnerable software has not been named in the sources reviewed.

## Technical Analysis

**Entry point.** The IDCF Cloud Portal is the console customers use to start servers and check their bills. IDC Frontier traces the intrusion to its authentication system. At an earnings briefing on November 9, SoftBank chief executive Junichi Miyakawa said that applications developed in-house had been scanned and patched but that the open-source software exploited here had not been checked, Mynavi News reported.

**From portal to platform.** After entering the authentication system, the attacker used a management console to obtain administrator privileges for the virtualization infrastructure. That gave control over many customers' servers at once.

**Encryption.** The attacker shut down virtual servers and encrypted them in the zones named tesla, henry, pascal, and joule. The other two zones in the region, radian and newton, stayed in service. So did East Japan Regions 2 and 3 and West Japan Region 1. IDC Frontier later checked those areas and found no sign of data being taken. Its IDCF Cloud TypeS and Private Cloud services were outside the incident.

**Portal data.** The attacker also ran queries against customer registration records. The final count is up to 71 corporate customers. For up to 31 of them, the records may have included a person's name or an email address containing one. The October 14 notice listed the types of data queried: company name, login ID, hashed password, contact email addresses, and monthly fee. Up to four users' passwords were changed without authorization and have been reset.

**The attacker's own figures.** Images shared by customers showed a message in which the attacker claimed to have needed seven minutes, reached 239 hypervisors, encrypted 3.6 PB of data, and wiped 554,153 snapshots. BleepingComputer reported these claims without confirming them. The snapshot claim cannot be fully squared with IDC Frontier's finding that snapshot backups for 206 customers were retrievable.

## Attack Chain

### Stage 1: Portal login system exploited

A flaw in open-source software used for portal authentication gave the attacker entry. IDC Frontier has not published the product or a CVE.

### Stage 2: Administrator rights over the virtualization platform

The attacker used the management console to gain administrator privileges.

### Stage 3: Customer records queried

Registration data of up to 71 corporate customers was queried through the portal, and a few passwords were changed. The order of this step relative to the encryption is not stated.

### Stage 4: Servers stopped and encrypted

From about 3:40 a.m. Japan time on October 7, virtual servers in the four zones were down and customers could not restart them. The company identified ransomware as the cause at 11:42 a.m.

## Impact Assessment

**Customers.** The 495 affected customers include companies and local governments. IDC Frontier has not published a list. Several organizations disclosed their own disruption:

- **Nissui Logistics**, a seafood group's distribution arm, had problems at all 17 of its sites. Normal receiving and shipping resumed at every site on October 20.
- **Six Apart** had 31 Movable Type Cloud servers stopped. It moved them temporarily to another provider and reported no confirmed data leak.
- **JR East** first warned that data on about 1.67 million Ekinet members and 390,000 members of its Otona no Kyujitsu Club might have leaked from an outside email service. On October 15 it said the service provider had found no leak.
- **JR Kyushu** gave a similar warning for about 1.3 million email addresses, then reported on October 15 that IDC Frontier's investigation had found no evidence of a leak.

**Data theft.** IDC Frontier's conclusion that no server data left its systems rests on access, authentication, and operation logs, and on a review of the attacker's programs and commands. An outside security firm took part. The finding does not cover the registration records in the same way: those were queried, though the company saw no sign that they were taken out.

**Data loss.** IDC Frontier's notices do not say how many of the other 289 customers lost data. Whether they could restore depended on backups they held themselves.

**Service.** The self-service portal was suspended in every region. As of the October 27 notice, IDC Frontier staff were performing basic functions for customers, with no date for later phases. Issoh, a Japanese IT company that tracks the case, found no eighth notice, reopening date, or compensation announcement when it last checked on December 15, 2026.

## Attribution

No actor has been named by IDC Frontier, SoftBank, or the authorities in the sources reviewed. BleepingComputer's report on the attacker's message did not link it to a known group. IDC Frontier reported the case to regulators and the police.

Miyakawa spoke in general terms on November 9 about a rise in attacks that use AI. IDC Frontier's published findings do not say that AI was used in this intrusion.

## Timeline

### 2026-10-07 — Attack and shutdown

Servers in four zones fail at about 3:40 a.m. The company stops the region's portal at 6:48 a.m., disconnects storage at 7:00 a.m., and cuts all regional portals off from outside networks by 2:05 p.m. Its second notice of the day attributes the outage to ransomware and gives the figure of 495 customers.

### 2026-10-08 — Recovery judged unlikely

IDC Frontier says customers in the four zones can probably restore only from backups they hold, and advises them to rebuild elsewhere.

### 2026-10-14 — Backups found for some customers

Snapshot backups for 194 customers are confirmed as safe and retrievable. The company reports no leak of server data in the four zones and discloses queries of 48 companies' registration records.

### 2026-10-18 — Backup service resumes

The separate IDCF Cloud Backup service returns. The snapshot function stays suspended.

### 2026-10-20 — Count rises to 206

Retrievable backups are confirmed for 206 customers.

### 2026-10-27 — Investigation complete

The seventh notice gives the entry point, raises the number of queried registration records to 71 companies, and sets out a three-phase plan for reopening.

### 2026-11-09 — SoftBank apologizes

Miyakawa says emergency checks across the group now include open-source software.

## Remediation & Mitigation

IDC Frontier says it is rebuilding the portal in a new environment, replacing the authentication system with an external identity provider, limiting access by customer IP address, and requiring multi-factor authentication. It has created an independent security organization. It also plans regular testing of open-source components and a company-wide software inventory matched against vulnerability data.

For customers of any hosted platform:

- Keep at least one backup outside the provider's control plane, under separate credentials. A provider's snapshots can become unavailable together with the servers they protect.
- Test a rebuild at a second provider, including DNS, network addresses, and licenses.
- After a provider's portal is breached, change portal passwords, API keys, and any reused credentials.
- Ask email, web, and logistics suppliers which cloud they depend on. Several organizations here were affected only through a supplier.

For providers:

- Include open-source components in vulnerability scanning, starting with internet-facing login systems.
- Separate the customer portal from hypervisor administration, so that a breach of one does not give control of the other.
- Store backup copies where virtualization administrators cannot delete them.

## Sources & References

- [IDC Frontier: IDC Frontier Reports Investigation Findings and Next Steps Regarding Unauthorized Access](https://www.idcf.jp/pdf/topics/20261027/20261027_IDCF_UA_Update7_EN.pdf) — IDC Frontier, 2026-10-27
- [IDC Frontier: 【第7報】不正アクセスに関する調査結果および今後の対応について](https://www.idcf.jp/news/topics/20261027001) — IDC Frontier, 2026-10-27
- [IDC Frontier: 【第6報】バックアップサービスの提供再開について](https://www.idcf.jp/news/topics/20261018001) — IDC Frontier, 2026-10-18
- [IDC Frontier: Fifth report on the investigation into the outage caused by unauthorized access (Japanese)](https://www.idcf.jp/news/topics/20261014001) — IDC Frontier, 2026-10-14
- [IDC Frontier: Third report on the failure due to unauthorized access (Japanese)](https://www.idcf.jp/news/topics/20261008001) — IDC Frontier, 2026-10-08
- [IDC Frontier: 【第2報】当社サービスの一部システムに対する不正アクセスについて](https://www.idcf.jp/news/topics/20261007002) — IDC Frontier, 2026-10-07
- [JR East: Possible leak of email addresses and other information from an external email delivery service (Japanese)](https://www.jreast.co.jp/press/2026/20261009_ho02.pdf) — JR East, 2026-10-15
- [JR Kyushu: Follow-up on the possible email address leak linked to unauthorized access at IDC Frontier (Japanese)](https://www.jrkyushu.co.jp/common/inc/news/newtopics/__icsFiles/afieldfile/2026/10/15/202691015_mail_address_access.pdf) — JR Kyushu, 2026-10-15
- [Nissui: Regarding the system failure at Nissui Logistics, fourth report (Japanese)](https://www.nissui.co.jp/news/20261020.html) — Nissui, 2026-10-20
- [Six Apart: Fifth report on the impact of the IDCF Cloud failure on Movable Type Cloud (Japanese)](https://www.sixapart.jp/movabletype/news/2026/10/28-1300.html) — Six Apart, 2026-10-28
- [BleepingComputer: Ransomware attack disrupts Japan's IDCF Cloud used by govt clients](https://www.bleepingcomputer.com/news/security/ransomware-attack-disrupts-japans-idcf-cloud-used-by-govt-clients/) — BleepingComputer, 2026-10-08
- [Mynavi News: SoftBank first-half results and apology for subsidiary's unauthorized access (Japanese)](https://news.mynavi.jp/techplus/article/20261109-5288070/) — Mynavi News, 2026-11-09
- [Issoh: Status page on the IDCF Cloud ransomware damage (Japanese)](https://www.issoh.co.jp/tech/details/18199/) — Issoh, 2026-12-15

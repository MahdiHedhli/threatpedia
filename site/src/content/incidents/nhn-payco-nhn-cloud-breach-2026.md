---
eventId: TP-2026-0495
title: "NHN Cloud Intrusion and NHN Payco Data Breach Affecting 6.06 Million Members"
date: 2026-11-29
attackType: Data Breach
severity: high
sector: Cloud Services / Digital Payments
geography: South Korea
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "kepco-data-breach-2026"
tags:
  - "nhn-cloud"
  - "nhn-payco"
  - "kia-shop"
  - "data-breach"
  - "cloud-security"
  - "hypervisor"
  - "digital-wallet"
  - "third-party-risk"
  - "south-korea"
sources:
  - url: "https://fsc.go.kr/no010101/88342?curPage=&srchBeginDt=&srchCtgry=&srchEndDt=&srchKey=&srchText="
    publisher: "Financial Services Commission of Korea"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dailysecu.com/news/articleView.html?idxno=210377"
    publisher: "DailySecu"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wikitree.co.kr/articles/1181385"
    publisher: "WikiTree"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.businesskorea.co.kr/news/articleView.html?idxno=283263"
    publisher: "BusinessKorea"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mtn.co.kr/article/2026121120274242004"
    publisher: "MTN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://zdnet.co.kr/view?no=20261210094116"
    publisher: "ZDNet Korea"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mtn.co.kr/article/2026121114114336571"
    publisher: "MTN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mtn.co.kr/article/2026121110154998898"
    publisher: "MTN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.mtn.co.kr/article/2026121617434592680"
    publisher: "MTN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nhn-techorus.com/support/detail/2026_1218_1"
    publisher: "NHN Techorus"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ebn.co.kr/news/articleView.html?idxno=1734823"
    publisher: "EBN"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: probable
    evidence: "NHN Payco's notice, as reported by WikiTree, says the attacker exploited a software vulnerability to take administrator rights."
  - techniqueId: "T1059"
    techniqueName: "Command and Scripting Interpreter"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "DailySecu reports that NHN Cloud's revised notice of December 19 says malicious scripts were uploaded to and run on some systems."
---

## Summary

NHN Cloud, a South Korean cloud provider, disclosed on December 6, 2026 that an outsider had gained access to one of its services and installed malware. The first recorded intrusion attempt was on November 29. The attackers went on to reach data held by the provider's customers.

The largest confirmed loss is at NHN Payco, a sister company that runs the Payco digital wallet. It said on December 8 that data on about 5.7 million individual members and about 360,000 merchant members had been taken, roughly 6.06 million in all. Kia's official online store and SK Telecom's T deal shopping service have also reported leaks.

The cause is unsettled. NHN Cloud first pointed to flaws in NVIDIA graphics drivers, then removed that explanation from its notice on December 19. As of that revision it had not published a full account of the entry route or a total for the customers and people affected. No attacker has been named.

## Technical Analysis

NHN Cloud's December 6 notice described a compromise of containers in its Gwangju region through a vulnerability in some NVIDIA GPU drivers, DailySecu reported. The notice also said that some customer instances on a compromised hypervisor had communicated with outside systems. A hypervisor is the software layer that runs many customers' virtual servers on one machine. BleepingComputer reported at the time that the specific flaws were not known.

The company edited the notice on December 19. According to DailySecu, the new version:

- drops the explanation about GPU drivers and Gwangju containers
- says that unauthorized access attempts exposed some credentials
- says that malicious scripts were uploaded to some systems and run
- confirms that personal data handled by some customers was leaked, where the first version had reported no confirmed leak

NHN Cloud did not say whether the driver theory had been ruled out. Earlier accounts that present an NVIDIA flaw as the established cause should be read with that in mind.

NHN Payco gave its own description. The attacker used a software vulnerability to take administrator rights and installed malware in the environment used to manage servers, it said. BusinessKorea reported that the intrusion moved from Gwangju to NHN Cloud's Pangyo region, where Payco's database ran, over a network path linking the two.

NHN Cloud asked customers to check their logs for traffic to two addresses: 84.32.70[.]155 and 66.165.226[.]43.

## Attack Chain

All times are Korea Standard Time.

### Stage 1: Initial access

The first intrusion attempt was recorded on November 29 at about 5:25 a.m. The entry route is not settled.

### Stage 2: Control of management systems

The attacker obtained credentials and administrator rights, and ran malicious code in the provider's management environment.

### Stage 3: Movement to customer systems

The intrusion reached virtual servers belonging to customers. How it spread has not been fully explained.

### Stage 4: Data theft

NHN Commerce, which runs the Kia Shop platform, says data was extracted from that store's database on the evening of December 4 and sent out overnight. NHN Payco says its data left on December 5 between about 2 p.m. and 6 p.m.

## Impact Assessment

### Reported leaks

| Organization | People or records | Main data | Status |
|---|---|---|---|
| NHN Payco | About 5.7 million individuals and 360,000 merchants | Contact, account, and identity data | Confirmed by the company, December 8 |
| Kia Shop | About 900,000 customers | Names, member IDs, vehicle and plate numbers | Reported December 11 from a notice by NHN Commerce |
| T deal (run by Incross for SK Telecom) | About 120,000 people, according to EBN | Internal customer identifiers and point history | Leak confirmed by Incross, reported December 10 |
| Soongsil University | 31,718 current and former students and staff | Personal information | Confirmed, but the university did not name its cloud provider |

Soongsil's notice did not identify NHN Cloud. EBN reported on December 20 that the university's data-handling contract is with that company and that the leak is connected to the intrusion.

### NHN Payco data

- **Stored without encryption:** date of birth, gender, nationality, and "connecting information," a code used in South Korea to match one person across online services
- **Stored encrypted:** name, address, mobile number, and account number
- **For some members, encrypted:** resident registration number and an image of an identity card
- **For some members, not encrypted:** workplace details, source of funds, and purpose of transactions

The company says that login IDs, passwords, payment PINs, card data, and the keys needed to decrypt the protected fields were not taken. BusinessKorea noted that the total is about 2.7 times the wallet's monthly active users, so many of those affected may not use the service regularly.

### Financial sector

The Financial Supervisory Service obtained a list of NHN Cloud's financial customers and began checking each one. A senior official said on December 11 that no further breach had been found at financial firms. The Financial Services Commission, the policy regulator, cited NHN Cloud and Korea Electric Power Corporation on December 10 as examples of breaches at non-financial companies that expose financial data.

The Personal Information Protection Commission had not opened a formal investigation of the NHN Cloud leaks as of December 20, EBN reported.

### Separate breach in Japan

NHN Techorus, a Japanese hosting company in the same group, is handling its own intrusion. Its December 18 report, updated December 21, lists 12 managed-hosting customers and 34 customers of its mail delivery service. It describes a different route, starting with login details for the mail service's customer console that were stolen from a customer's system. The report does not mention NHN Cloud, and no source reviewed establishes that the two intrusions are connected.

## Attribution

Unknown. NHN Cloud refers only to an outside party. The cyber investigation unit of the Seoul Metropolitan Police Agency opened a case, BusinessKorea reported on December 9. No group's claim of responsibility appeared in the sources reviewed as of December 25, 2026.

## Timeline

### 2026-11-29 — First intrusion attempt

NHN Cloud and NHN Payco both place it at about 5:25 a.m.

### 2026-12-04 — Kia Shop data extracted

NHN Commerce's notice puts the extraction at about 7:16 p.m., with transfers continuing into December 5.

### 2026-12-05 — NHN Payco data taken

### 2026-12-06 — Discovery and disclosure

NHN Payco learns of its breach at about 4 p.m. NHN Cloud publishes its first notice the same day.

### 2026-12-08 — NHN Payco notifies members

The Financial Supervisory Service begins an on-site inspection, planned to run through December 14.

### 2026-12-10 — Regulator cites the breach

The Financial Services Commission announces tighter security rules for smaller financial companies and guidance on third-party technology risk. T deal's leak is reported the same day.

### 2026-12-11 — Kia Shop leak reported

### 2026-12-19 — NHN Cloud revises its notice

The company removes the GPU driver explanation and confirms leaks of personal data at some customers.

## Remediation & Mitigation

NHN Cloud says it blocked the attackers' addresses, disabled the interface of the compromised management tool, isolated affected systems, removed the scripts, and replaced credentials. NHN Payco says it isolated equipment, removed malware, patched the exploited flaw, and changed administrator accounts.

For NHN Cloud customers:

- Search network logs from November 29 onward for the two addresses above.
- Replace keys, tokens, and passwords stored on virtual servers or used with the provider's management interface.
- Review access logs on any system that holds personal data, even without a notice from the provider.

For Payco members:

- Use the lookup menu on the company's notice page to see which data was involved.
- NHN Payco says it never asks for passwords or authentication codes by phone or text, and that its breach messages contain no web links.
- Watch for calls or messages that quote correct personal details, and report payments or transfers that you do not recognize.

For organizations that rent cloud capacity, as general guidance: encrypt sensitive fields with keys held outside the provider's environment, limit what provider management tools can reach, and agree in advance how quickly the provider must report an intrusion.

## Sources & References

- [Financial Services Commission of Korea: 전금업·온투업 등 중소 금융사가 최근 심화되는 침해위협에 효과적으로 대응토록 보안규율과 지원제도를 획기적으로 개선하겠습니다.](https://fsc.go.kr/no010101/88342?curPage=&srchBeginDt=&srchCtgry=&srchEndDt=&srchKey=&srchText=) — Financial Services Commission of Korea, 2026-12-10
- [DailySecu: NHN클라우드, 해킹 사고 공지 정정…GPU 취약점 내용 삭제·고객사 개인정보 유출 확인](https://www.dailysecu.com/news/articleView.html?idxno=210377) — DailySecu, 2026-12-20
- [WikiTree: NHN페이코, 개인회원 570만·가맹점회원 36만 개인정보 유출 확인](https://www.wikitree.co.kr/articles/1181385) — WikiTree, 2026-12-08
- [BusinessKorea: NHN Cloud Breach Exposes Data of 6.06 Million PAYCO Members](https://www.businesskorea.co.kr/news/articleView.html?idxno=283263) — BusinessKorea, 2026-12-09
- [BleepingComputer: Hackers exploit NVIDIA driver flaws in NHN Cloud hypervisor breach](https://bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach) — BleepingComputer, 2026-12-07
- [MTN: NHN 클라우드 해킹 여파 확산…이번엔 기아샵 90만명 개인정보 털렸다](https://news.mtn.co.kr/article/2026121120274242004) — MTN, 2026-12-11
- [ZDNet Korea: 인크로스, 개인정보 일부 유출...NHN클라우드 사고 뒤 자체점검](https://zdnet.co.kr/view?no=20261210094116) — ZDNet Korea, 2026-12-10
- [MTN: 숭실대 해킹으로 3만여명 개인정보 유출…NHN 클라우드 연쇄 파장 의혹](https://news.mtn.co.kr/article/2026121114114336571) — MTN, 2026-12-11
- [MTN: 금감원, NHN클라우드 금융 고객사 점검…금융권 피해 확산 차단](https://news.mtn.co.kr/article/2026121110154998898) — MTN, 2026-12-11
- [MTN: NHN 일본 클라우드 법인도 해킹…고객사 34곳 데이터 유출](https://news.mtn.co.kr/article/2026121617434592680) — MTN, 2026-12-16
- [NHN Techorus: 【第4報（一部追記あり）】弊社データセンター内の管理サーバーへの不正アクセスに関するお知らせ](https://nhn-techorus.com/support/detail/2026_1218_1) — NHN Techorus, 2026-12-18
- [EBN: NHN클라우드發 연쇄 해킹…개인정보보호법 위반 소지 '수두룩'](https://www.ebn.co.kr/news/articleView.html?idxno=1734823) — EBN, 2026-12-20

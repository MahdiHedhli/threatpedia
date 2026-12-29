---
eventId: "TP-2026-0537"
title: "Keio Corporation Ransomware Attack and Data Leak (Japan)"
date: 2026-09-26
attackType: "Ransomware"
severity: high
sector: "Transportation"
geography: "Japan"
threatActor: "Qilin (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "qilin"
  - "idc-frontier-idcf-cloud-ransomware-2026"
  - "atf-qilin-major-incident-2026"
  - "die-linke-qilin-ransomware-2026"
tags:
  - "ransomware"
  - "japan"
  - "rail"
  - "hospitality"
  - "passport-data"
  - "data-breach"
  - "qilin"
sources:
  - url: "https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261124_newsrelease.pdf"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.keio.co.jp/pdf/nr20261124_newsrelease-en.pdf"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.keio.co.jp/news/update/announce/nr260926v13404/"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261016_newsrelease.pdf"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261021_newsrelease.pdf"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.keio.co.jp/pdf/contact_center.pdf"
    publisher: "Keio Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://piyolog.hatenadiary.jp/entry/2026/09/30/021814"
    publisher: "piyolog"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.kanaloco.jp/news/economy/article-1326196.html"
    publisher: "Kanaloco"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.web.nhk/newsweb/na/nd-20261204de86551"
    publisher: "NHK"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/japans-keio-confirms-ransomware-attack-disrupted-business-systems/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-28"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Keio describes the September 26 event as a ransomware attack that disrupted business systems at group companies. It has not described the encryption itself."
---

## Summary

Keio Corporation, a private railway operator in the Tokyo area, found a ransomware attack on its group network in the early hours of September 26, 2026. It disconnected the network. Trains kept running, but hotel reservations, store payments, loyalty points, and online applications at group companies were disrupted.

On November 24, Keio said its investigation had confirmed a leak of data on about 12,000 current and former employees and their dependents, about 160 job applicants, and about 150 people linked to rental properties. It also said data on about 10.63 million customers, business partners, and related people may have leaked. That second figure is a possible exposure, not a confirmed one.

The possibly exposed data includes about 1.6 million passport copies, nearly all from overseas hotel guests. Media reports connect the attack to the Qilin ransomware group. The notices from Keio reviewed here do not name a group or explain how the attacker got in.

## Technical Analysis

Keio has released few technical details. Its first notice said the attack was found before dawn on September 26 and that sales systems at some group companies were affected. The November 24 report sets out the data but not the entry route, the malware, or how long the attacker had access.

**Confirmed leaks (Keio, November 24)**

| Group | People (approx.) | Data |
|---|---|---|
| Employees, retirees, and dependents | 12,000 | Names, personnel information |
| Job applicants | 160 | Names, addresses, phone numbers, application documents |
| Rental contract holders and related people | 150 | Names, addresses |

**Possible leaks (Keio, November 24)**

| Group | People (approx.) | Data |
|---|---|---|
| Customers, business partners, and related people | 10.63 million | Contact data and, for some, My Number, passport, card, or identity documents |
| Job applicants | 360,000 | Contact data, application documents |
| Employees, retirees, and dependents | 77,000 | Contact data, My Number, personnel information |

Keio warns against adding the rows, because one person can appear in more than one. Press reports of "about 11 million" are such a sum.

**Sensitive items within the possible leaks**

- **Passports:** about 1.6 million copies from overseas guests of four hotel businesses and 65 from domestic travel agency customers. A further 942 records hold only the passport number.
- **Payment cards:** about 20,000 card numbers tied to a Keio department store card, plus 382 from a hotel membership program and 109 from a storage service.
- **Identity documents:** about 46,000 collected for real estate contracts.
- **My Number (Japan's national ID number):** 8 card copies and 116 residence certificates that show the number.

## Attack Chain

Keio has not published the attack path. Only the following stages are supported.

### Stage 1: Unauthorized Access (method undisclosed)

The attacker reached servers on the Keio Group network. The date of first access is not public.

### Stage 2: Data Theft

Personal data was taken. Keio has confirmed this for three groups of people and considers it possible for many more.

### Stage 3: Ransomware

The attack was found on September 26, and Keio cut network connections to contain it.

### Stage 4: Publication

On October 16, Keio said that an organization claiming the attack also claimed to have published some of the group's data. On October 21, it said outside experts had reported that such data was public.

## Impact Assessment

**Companies.** Keio's report covers 47 companies, including Keio itself: 8 in transport, 4 in real estate, 6 in hotels, 5 in construction and equipment, and 24 in consumer services.

**Services.** Piyolog, a Japanese incident-tracking blog, collected the group's notices. They describe problems with commuter pass reservations, group ticket requests, card payments, point awards, and hotel systems. Keio Presso Inn stopped taking new reservations and resumed on December 1. Three of its hotels still had limits on some payment methods in late October. Railway and bus operations were not affected.

**Finances.** On October 30, Keio postponed its half-year results. It published them on December 4 and cut its operating profit forecast for the year to March 2027 by 2 billion yen, to 49 billion yen. NHK reported that the company cited the attack's effects, including the halt in hotel bookings. The reports reviewed do not give a separate cost for the attack.

**People.** As of December 17, Keio said it had found no financial loss or other misuse caused by the incident. Kanaloco carried a report that the company would consider compensation if misuse were confirmed.

Passport copies carry a long-lasting risk because they combine a photo, full name, date of birth, and document number. They can support identity fraud and convincing phishing messages that refer to a real hotel stay.

## Attribution

Keio refers only to an organization that claims to have carried out the attack. Piyolog, citing Nippon TV, says the company received a report from an outside expert that the attack was believed to be the work of [Qilin](/threat-actors/qilin/), a ransomware operation that steals data before it extorts victims. The attribution appears only in media accounts of what Keio said, not in the notices reviewed here.

BleepingComputer found no group claiming the attack when it reported on September 28. According to Piyolog, Keio said on December 4 that it had not received a ransom demand. Tokyo police accepted a damage report from Keio on October 27, and their investigation is open.

## Timeline

### 2026-09-26 — Attack Found

Keio confirms ransomware on the group network, disconnects it, and issues its first notice. Train service continues.

### 2026-10-16 — Second Notice

Keio says an organization claims to have attacked the group and to have published some of its data.

### 2026-10-21 — Third Notice

Outside experts report that data said to be stolen from Keio is public. Keio says it has reported a possible leak to the Personal Information Protection Commission.

### 2026-10-27 — Police Accept Report

The Metropolitan Police Department accepts Keio's damage report, according to Piyolog.

### 2026-11-24 — Findings Published

Keio submits its follow-up report to the commission and publishes the confirmed and possible leak figures.

### 2026-12-01 — Hotel Bookings Resume

Keio Presso Inn takes new reservations again.

### 2026-12-04 — Forecast Cut

Keio publishes its delayed results and lowers its profit forecast.

### 2026-12-17 — Contact Center Notice

Keio announces an inquiry desk and says it has found no secondary damage so far.

## Remediation & Mitigation

**Keio's measures.** The group set up a response headquarters, brought in outside experts, and is working with police. It says it will review weaknesses in its IT governance and strengthen security. It plans to contact affected people individually once the facts are confirmed.

**People who may be affected.** Keio advises the following:

- check card statements and contact the card issuer about unknown charges;
- be wary of emails, text messages, and calls that claim to come from Keio or its partners;
- do not open links or attachments in suspicious messages.

Former guests of the affected hotels can ask Keio's inquiry desk whether their passport copy was held. The issuing country's passport authority can say whether a replacement is advisable.

**Organizations.** As general practice, companies that collect identity documents should delete copies once the legal or business need ends, store them apart from general file servers, and restrict access. Group companies that share a network need internal boundaries so that one intrusion does not reach every business. Offline backups and tested manual procedures for bookings and payments shorten outages. These points are general and are not findings from Keio's investigation.

## Sources & References

- [Keio Corporation: ランサムウェア攻撃による個人情報漏洩に関するお知らせとお詫び](https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261124_newsrelease.pdf) — Keio Corporation, 2026-11-24
- [Keio Corporation: Notice and Apology Regarding Personal Information Leakage Caused by Ransomware Attack](https://www.keio.co.jp/pdf/nr20261124_newsrelease-en.pdf) — Keio Corporation, 2026-11-24
- [Keio Corporation: ランサムウェア攻撃によるシステム障害に関するお知らせとお詫び](https://www.keio.co.jp/news/update/announce/nr260926v13404/) — Keio Corporation, 2026-09-26
- [Keio Corporation: ランサムウェア攻撃によるシステム障害に関するお知らせ 第２報](https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261016_newsrelease.pdf) — Keio Corporation, 2026-10-16
- [Keio Corporation: ランサムウェア攻撃によるシステム障害に関するお知らせ 第３報](https://www.keio.co.jp/news/update/news_release/news_release2026/pdf/nr20261021_newsrelease.pdf) — Keio Corporation, 2026-10-21
- [Keio Corporation: 個人情報漏洩に関するお問い合わせ窓口について](https://www.keio.co.jp/pdf/contact_center.pdf) — Keio Corporation, 2026-12-17
- [piyolog: ランサムウェア攻撃による京王電鉄グループの個人情報漏えいについてまとめてみた](https://piyolog.hatenadiary.jp/entry/2026/09/30/021814) — piyolog, 2026-09-30
- [Kanaloco: 京王電鉄、情報漏えいの補償検討](https://www.kanaloco.jp/news/economy/article-1326196.html) — Kanaloco, 2026-12-04
- [NHK: 京王電鉄 サイバー攻撃で営業利益見通しを20億円下方修正](https://news.web.nhk/newsweb/na/nd-20261204de86551) — NHK, 2026-12-04
- [BleepingComputer: Japan's Keio confirms ransomware attack disrupted business systems](https://www.bleepingcomputer.com/news/security/japans-keio-confirms-ransomware-attack-disrupted-business-systems/) — BleepingComputer, 2026-09-28

---
eventId: "TP-2026-0402"
title: "PLAID KARTE Customer Platform Breach, November 2026"
date: 2026-11-13
attackType: "Data Breach"
severity: high
sector: "Technology"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "plaid"
  - "karte"
  - "japan"
  - "data-breach"
  - "saas"
  - "third-party-risk"
  - "credential-theft"
  - "marketing-technology"
  - "retail"
  - "banking"
sources:
  - url: "https://plaid.co.jp/news/20261113/"
    publisher: "PLAID"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://plaid.co.jp/news/20261116/"
    publisher: "PLAID"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://plaid.co.jp/news/20261120/"
    publisher: "PLAID"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pdf.irpocket.com/C4165/xoA3/Laiu/rVla/otGG.pdf"
    publisher: "PLAID"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pdf.irpocket.com/C4165/xoA3/Laiu/rVla/UGuz.pdf"
    publisher: "PLAID"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dhc-corporate.co.jp/cms_dH8vjpRq/wp-content/uploads/2026/11/2d7a589cb5008fbc262624582782444f.pdf"
    publisher: "DHC"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bk.mufg.jp/news/news2026/pdf/news1118.pdf"
    publisher: "MUFG Bank"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.smbc.co.jp/news/pdf/j20261120_01.pdf"
    publisher: "Sumitomo Mitsui Banking Corporation"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://corp.zozo.com/information/20261209-08200122/"
    publisher: "ZOZO"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/new-balance-japan-suffers-breach-exposing-37-million-customer-records/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://aevus.jp/blog/karte-plaid-unauthorized-access-affected-companies-2026.html"
    publisher: "Aevus"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://piyolog.hatenadiary.jp/entry/2026/11/18/010752"
    publisher: "piyolog"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "PLAID says a third party exploited a vulnerability in some of the internal processing behind a public data-retrieval path."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "PLAID says the intruder used stolen credentials to take over a company account and enter the KARTE admin console."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "PLAID says the intruder stole credentials for connecting to its systems and databases and read data out to an external location."
---

## Summary

An intruder broke into KARTE, a customer-experience platform run by the Japanese software company PLAID, in the early hours of November 13, 2026. KARTE tracks and personalizes visits to websites and apps, and its corporate customers load their own customer data into it. PLAID took the whole service offline that afternoon.

PLAID's investigation, completed on November 19, found four kinds of client data that had leaked or may have leaked. Imported data from 570 companies was among them, as were keys and tokens for connecting to outside services, belonging to 754 companies. The groups overlap, so they cannot be added together. Some of the companies were no longer customers.

Two running lists count more than 200 companies and organizations with public notices, including banks, retailers, and an airline: Aevus had 212 as of December 11, and the blog piyolog had 226 in its latest version, four of which reported only a service outage. The largest notices cover more than 10 million records each. What leaked varies widely: some lost only internal IDs, age ranges, and gender, while others lost names and email addresses. PLAID aims to bring KARTE back in stages from mid-January 2027. No attacker has been named.

## Technical Analysis

**Entry point.** PLAID says the attacker made intermittent attempts against several routes, then exploited a vulnerability in some of the internal processing behind a public data-retrieval path. It has not described the type of flaw, and no CVE has been linked to it in the sources reviewed.

**Credential theft.** The intruder used that flaw to steal credentials for connecting to PLAID's systems and databases, and read data out to an external location. Stolen credentials were then used to take over a PLAID account and enter the KARTE admin console. PLAID's notices do not say what was done there.

**What was taken.** The November 20 results sort client data as follows:

| Category | Companies |
|---|---|
| Data that clients had linked into KARTE, which can include personal information | 570 |
| End-user analytics data, such as behavior records and membership rank | 487 |
| Cached end-user data | Up to 409 |
| Credentials for connecting to outside services, such as secret keys and access tokens | 754 |

The cache figure is an upper estimate. PLAID could not tell which cached entries had been taken, so it treats everything that may have been in the cache at the time as possibly leaked.

PLAID also lost data of its own: 79,249 email addresses used for KARTE accounts, and contact details for 45,816 people held for sales and support.

**Data that should have been deleted.** PLAID corrected its November 16 notice, which had described the victims as companies using KARTE. Some had ended all or part of their contracts. Their data should have been erased under PLAID's terms but remained because of failures in manual work and oversight. PLAID says it is keeping that data for now, as evidence for the review that precedes a restart, and will delete it afterward.

## Attack Chain

### Stage 1: Probing and exploitation

After trying several routes, the attacker exploited a server vulnerability reachable through a public path.

### Stage 2: Theft of connection credentials

The attacker obtained credentials for PLAID's systems and databases.

### Stage 3: Data theft

Client data and stored integration credentials were read out of the databases and other stores.

### Stage 4: Takeover of an internal account

Stolen credentials gave the attacker access to the KARTE admin console through a PLAID account.

### Stage 5: Possible onward access

PLAID told clients to revoke the keys and tokens they had stored in KARTE, since a valid key could let someone read from or write to the connected service. This stage is a risk that PLAID described. The sources reviewed report no confirmed case.

## Impact Assessment

**Clients and their customers.** Company notices use different units, and several give maximums, so totals cannot be compared or summed into a number of people. Examples:

| Company | Reported scale | Main data types |
|---|---|---|
| DHC | About 19.11 million records | Names, email addresses, dates of birth, age, gender, member IDs |
| ZOZO | About 15.24 million ZOZOTOWN customers and 13.93 million WEAR customers | IDs, age, and gender; for ZOZOTOWN also postal code |
| Sumitomo Mitsui Banking Corporation | Up to about 14 million records | Dates of birth, category values, notice flags |
| MUFG Bank | About 6.5 million records | Gender, age, region |
| New Balance Japan | 3.74 million records | Customer numbers, dates of birth, gender, purchases; about 120,000 hashed email addresses |

ZOZO's figure rose by about 63,000 in its second notice on December 9, after further investigation. About 47,000 of its customers also had a login name, email address, and phone number exposed. Piyolog, which compiles incident disclosures, also lists the eyewear chain JINS with up to about 18.29 million member accounts.

Both banks said that names, addresses, phone numbers, and email addresses were not in the leaked data. DHC and ZOZO said passwords were not included, and DHC said the same of payment card details. DHC, ZOZO, and MUFG Bank said they had seen no resulting misuse at the time of their notices.

**Loss of service.** Sites and apps that relied on KARTE lost its measurement, messaging, and content features at once, and work in progress such as email deliveries could stop partway. PLAID will not bill for November or for the rest of the outage.

**PLAID's finances.** On November 20 the company cut its forecast for the 15-month period ending December 2026. It now expects sales of 18.5 billion yen instead of 20.8 billion, and a net loss of 2 billion yen instead of a 600 million yen profit.

## Attribution

PLAID refers only to a third party. No claim of responsibility, ransom demand, or offer of the data for sale was found in the sources reviewed as of December 24, 2026. PLAID said on November 16 that it was reporting to the Personal Information Protection Commission and consulting the police. It has published nothing about who was responsible.

## Timeline

### 2026-11-13 — Intrusion, detection, and shutdown

The intrusion takes place before dawn. PLAID detects it at 8:59 a.m., starts taking servers down at about 2:27 p.m., and reports containment at about 3:23 p.m. It announces the shutdown the same day.

### 2026-11-16 — Leak confirmed

PLAID confirms that account email addresses, integration credentials, and client data leaked, and asks clients to revoke stored credentials. Client companies begin publishing their own notices around this time.

### 2026-11-19 — Investigation completed

PLAID says it has established the scope and the number of companies affected.

### 2026-11-20 — Results and forecast cut

PLAID publishes the four categories, admits that data from ended contracts was involved, sets a restart target, and lowers its earnings forecast.

### 2026-11-24 — Detailed data goes to clients

The date from which PLAID planned to give affected companies details of their leaked records.

### 2026-12-09 — ZOZO raises its count

ZOZO adds about 63,000 customers. Its notice also lists 673 employees whose names, email addresses, phone numbers, and two-step verification data were affected.

### 2026-12-17 — Further business effects

PLAID drops a planned merger with a subsidiary and gives up a second office at a cost of 182 million yen, according to piyolog's record of its announcements.

## Remediation & Mitigation

PLAID says it invalidated the stolen credentials, blocked traffic from the attacker's source, and has seen no new unauthorized access since. It decided that KARTE needs a fundamental rebuild, including its system architecture, and plans outside forensic and security reviews. The mid-January 2027 target may change.

For companies that used KARTE, including former customers:

- Revoke every key, token, or password that was stored in KARTE, and create new ones only when needed. Disconnecting the integration does not cancel a key that the other service still accepts.
- Review logs at the connected services from November 13 until the time each credential was revoked, looking for unfamiliar sources, exports, or messages.
- If a contract has ended, ask PLAID what data it still holds and when that data will be erased.
- Check whether the data involved triggers duties to notify regulators or customers.

For people whose data was held by an affected company, the main risk is fraud that uses true details. PLAID and several clients warned of messages impersonating them. Open the company's site or app directly instead of following a link.

More broadly, companies that send customer data to an outside platform can limit the damage by sharing only the fields that a feature needs, issuing separate low-privilege keys for each integration, and requiring proof of deletion when a contract ends.

## Sources & References

- [PLAID: 当社サービスへの不正アクセスに関するご報告](https://plaid.co.jp/news/20261113/) — PLAID, 2026-11-13
- [PLAID: 不正アクセスによる個人情報を含む可能性のある情報等の漏えいに関するお詫びとお知らせ](https://plaid.co.jp/news/20261116/) — PLAID, 2026-11-16
- [PLAID: 「KARTE」への不正アクセスに関する当社調査結果と、サービス再開の見通し等のお知らせ](https://plaid.co.jp/news/20261120/) — PLAID, 2026-11-20
- [PLAID: 「KARTE」への不正アクセスに関する調査結果およびサービス再開の見通しのお知らせ](https://pdf.irpocket.com/C4165/xoA3/Laiu/rVla/otGG.pdf) — PLAID, 2026-11-20
- [PLAID: 業績予想の修正に関するお知らせ](https://pdf.irpocket.com/C4165/xoA3/Laiu/rVla/UGuz.pdf) — PLAID, 2026-11-20
- [DHC: 外部サービス「KARTE」への不正アクセスに伴うお客様情報漏えいに関するお詫びとお知らせ](https://dhc-corporate.co.jp/cms_dH8vjpRq/wp-content/uploads/2026/11/2d7a589cb5008fbc262624582782444f.pdf) — DHC, 2026-11-18
- [MUFG Bank: 当行委託先が提供するサービスへの不正アクセスについて](https://www.bk.mufg.jp/news/news2026/pdf/news1118.pdf) — MUFG Bank, 2026-11-18
- [Sumitomo Mitsui Banking Corporation: 業務委託先への不正アクセスによる情報漏えいについて](https://www.smbc.co.jp/news/pdf/j20261120_01.pdf) — Sumitomo Mitsui Banking Corporation, 2026-11-20
- [ZOZO: 当社利用の外部サービス「KARTE」への不正アクセスについて（第二報）](https://corp.zozo.com/information/20261209-08200122/) — ZOZO, 2026-12-09
- [BleepingComputer: New Balance Japan suffers breach exposing 3.7 million customer records](https://www.bleepingcomputer.com/news/security/new-balance-japan-suffers-breach-exposing-37-million-customer-records/) — BleepingComputer, 2026-11-29
- [Aevus: KARTE不正アクセス 影響企業一覧](https://aevus.jp/blog/karte-plaid-unauthorized-access-affected-companies-2026.html) — Aevus, 2026-12-17
- [piyolog: プレイドのCXプラットフォーム「KARTE」への不正アクセスについてまとめてみた](https://piyolog.hatenadiary.jp/entry/2026/11/18/010752) — piyolog, 2026-12-17

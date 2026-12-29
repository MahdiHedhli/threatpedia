---
eventId: TP-2026-0488
title: "Rakuten Securities Breach Through a Staging System Holding Live Customer Data"
date: 2026-10-27
attackType: "Data Breach"
severity: critical
sector: "Financial Services"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "plaid-karte-platform-breach-2026"
  - "gyazo-data-breach-2026"
tags:
  - "rakuten-securities"
  - "japan"
  - "brokerage"
  - "data-breach"
  - "sql-injection"
  - "staging-environment"
  - "waf-bypass"
  - "fsa"
sources:
  - url: "https://www.rakuten-sec.co.jp/web/info/info20261117-02.html"
    publisher: "Rakuten Securities"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.rakuten-sec.co.jp/web/company/newsrelease/pdf/press2026111901.pdf"
    publisher: "Rakuten Securities"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.rakuten-sec.co.jp/web/info/info20261124-04.html"
    publisher: "Rakuten Securities"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.rakuten-sec.co.jp/web/info/info20261204-02.html"
    publisher: "Rakuten Securities"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.rakuten-sec.co.jp/web/info/info20261211-05.html"
    publisher: "Rakuten Securities"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://piyolog.hatenadiary.jp/entry/2026/11/18/100525"
    publisher: "piyolog"
    publisherType: community
    reliability: R2
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.techno-edge.net/article/2026/12/11/5972.html"
    publisher: "TechnoEdge"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenextweb.com/news/rakuten-securities-data-breach-2000-yen-payment"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.web.nhk/newsweb/na/nd-20261223de96295"
    publisher: "NHK"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.j-cast.com/2026/12/24520070.html?p=all"
    publisher: "J-CAST News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Rakuten Securities says the attacker used SQL injection against an API in its staging environment, reaching it without passing through the web application firewall."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: probable
    evidence: "The company's third report says a malicious program was embedded through the API; piyolog's summary of the disclosures describes it as a web shell on the API server."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The company says customer information was taken from a verification database in the staging environment on November 11 and November 15 to 16."
---

## Summary

Rakuten Securities, one of Japan's large online brokers, says an attacker entered one of its test environments in October 2026 and copied customer data in November. The company had placed real, unmasked customer records in a test database, against its own rules.

By the company's count of November 24, about 4.41 million personal information records leaked. About 3.22 million concern account holders and 1.19 million concern people who had not opened an account. A separate count covers about 11.98 million accounts for which only a customer code and login ID leaked. The two figures should not be added together.

The company says login passwords and trading PINs did not leak. It has confirmed no unauthorized access to customer accounts and no unauthorized trades linked to the breach. It will pay ¥2,000 per person where financial details leaked along with personal information, a group it puts at about 2.71 million records. Five customers sued in Tokyo on December 23.

## Technical Analysis

**Entry.** The attack began on October 27 against an application programming interface (API) in the staging environment, a non-production copy used for testing. The interface came from an outside vendor. The attacker used SQL injection, which abuses unsafe handling of input to a database, and planted a malicious program. A summary by the Japanese security blog piyolog describes that program as a web shell.

**Firewall gap.** Staging had a web application firewall. In part of the environment, however, nothing blocked traffic that went around it. According to piyolog, the setting was missed when requirements were drawn up in 2023, and the interface had not had in-depth vulnerability testing.

**Live data in a test system.** The stolen records sat in a verification database. They had been copied there to check that a core database update gave the same results and performance, as part of disaster recovery work. Internal rules require an exception request and extra safeguards before unmasked production data is used in a test. Only an ordinary request was filed.

**Weaker controls.** Rakuten Securities says monitoring was less frequent and firewall rules less strict in staging than in production. It has confirmed no intrusion into the production core database.

No CVE identifier appears in the sources reviewed.

## Attack Chain

### Stage 1: Access to the staging interface

From October 27, the attacker targeted the vendor's API by a route the web application firewall did not cover.

### Stage 2: Malicious program

SQL injection was used to plant a program on the system.

### Stage 3: Movement to the internal network

On November 8, the attacker moved from the interface into the internal part of the environment.

### Stage 4: Data theft

Customer data was taken from the verification database on November 11 and again on November 15 and 16.

## Impact Assessment

### Counts

| Data | First notice, November 17 | Second report, November 24 |
|---|---|---|
| Personal information | Up to about 4.47 million accounts | About 4.41 million records |
| Balances by product and cash on deposit | Included above | About 1.68 million |
| Declared range of financial assets | Included above | About 2.71 million |
| Declared range of annual income | Included above | About 14,000 |
| Customer code and login ID only | Up to about 11.25 million accounts | About 11.98 million accounts |

The company says the 4.41 million figure may include duplicates, for example when someone abandoned an application and applied again. Some press reports present it as a number of people.

### Data exposed

The records can include name, date of birth, address, phone number, email address, employer, login ID, the bank account used for withdrawals and the last login date. The second report added seven items, among them gender, nationality, fax number and answers to registration surveys. Former customers are affected too.

The balances exclude individual holdings and trading history. Declared income and assets are bracket numbers, not amounts. The login ID is different from a Rakuten ID.

### Risk to customers

The combination of contact details, bank account and approximate wealth could make fraudulent messages more convincing. As of December 11, the company had found none of the data on the dark web.

### Separate KARTE incident

On December 10, Rakuten Securities reported another leak, caused by an intrusion at Plaid, whose KARTE service it uses on its website. That incident involves up to about 1.568 million records about account holders, such as age, gender, and year and month of birth. Addresses, email addresses and phone numbers themselves were not included, TechnoEdge reports. It has a different cause and should not be added to the figures above. It is covered under [Plaid KARTE platform breach](/incidents/plaid-karte-platform-breach-2026/).

## Attribution

Rakuten Securities refers only to a third party. The sources reviewed name no group or person, and none reports a ransom demand or a claim of responsibility.

## Timeline

### 2026-10-27 — Unauthorized access begins

The attacker starts targeting an API in the staging environment.

### 2026-11-08 — Move into the internal network

The attacker goes beyond the interface that was first compromised.

### 2026-11-11 — First data theft

More data is taken on November 15 and 16.

### 2026-11-16 — Detection

Staff notice the intrusion, stop all staging servers and block the attacker's addresses.

### 2026-11-17 — Public notice

Rakuten Securities discloses a possible leak and informs the Financial Services Agency and the Personal Information Protection Commission.

### 2026-11-19 — Regulator's order

The Financial Services Agency orders the company to submit a report, under Japan's securities and personal information laws.

### 2026-11-20 — Investigation team

The team includes Rakuten Group, Rakuten Bank, Mizuho Financial Group and outside experts.

### 2026-11-24 — Second report

The company revises the counts and adds seven data items.

### 2026-12-04 — Third report

The cause and the breach of internal rules on test data are disclosed.

### 2026-12-11 — Fourth report

The company announces the ¥2,000 payment and a ban on unmasked production data in staging.

### 2026-12-23 — Lawsuit

Five customers sue at the Tokyo District Court, seeking ¥55,000 each. Their lawyers plan further suits in 2027.

## Remediation & Mitigation

**Company response.** Rakuten Securities has suspended the staging environment and will allow only dummy or masked data there. It says it re-inspected all systems, is introducing real-time monitoring in every environment, and is making passkey login mandatory. It is also reviewing how long it keeps data on former customers and people who never opened an account. The root-cause analysis continued as of December 11, with decisions on discipline to follow.

**For customers:**

- Set up passkey login.
- Treat messages and calls that mention the breach or the payment with suspicion. The company says its emails contain no links and that it does not ask for personal or login details by phone.
- Check account activity. Trading and withdrawals can be suspended temporarily from the security settings page.
- Watch the bank account registered for withdrawals, as a general precaution.

**For organizations, as general guidance drawn from this case:**

- Keep production data out of test systems, or mask it first. Make the exception process a technical gate, not only a form.
- Restrict staging systems to known networks, and make sure servers behind a web application firewall refuse direct connections.
- Test vendor-supplied interfaces for injection flaws, in staging as well as production.
- Apply the same monitoring to any system that holds customer data.
- Delete records of former customers and abandoned applications when they are no longer needed.

## Sources & References

- [Rakuten Securities: 当社お客様の情報漏えいの可能性に関するお詫びとお知らせ](https://www.rakuten-sec.co.jp/web/info/info20261117-02.html) — Rakuten Securities, 2026-11-17
- [Rakuten Securities: 金融庁による報告徴求命令の受領について](https://www.rakuten-sec.co.jp/web/company/newsrelease/pdf/press2026111901.pdf) — Rakuten Securities, 2026-11-19
- [Rakuten Securities: 当社お客様の情報漏えいに関するお詫びとお知らせ（第2報）](https://www.rakuten-sec.co.jp/web/info/info20261124-04.html) — Rakuten Securities, 2026-11-24
- [Rakuten Securities: お客様情報漏えいに関する経緯と今後の対応について（第3報）](https://www.rakuten-sec.co.jp/web/info/info20261204-02.html) — Rakuten Securities, 2026-12-04
- [Rakuten Securities: お客様情報漏えいに関する取り組み進捗およびお客様への対応について（第4報）](https://www.rakuten-sec.co.jp/web/info/info20261211-05.html) — Rakuten Securities, 2026-12-11
- [piyolog: 楽天証券への不正アクセスについてまとめてみた](https://piyolog.hatenadiary.jp/entry/2026/11/18/100525) — piyolog, 2026-12-12
- [TechnoEdge: 楽天証券、KARTEへの不正アクセスで顧客の年代や性別など最大約156.8万件が漏えい](https://www.techno-edge.net/article/2026/12/11/5972.html) — TechnoEdge, 2026-12-11
- [The Next Web: Rakuten Securities to pay ¥2,000 each to 2.7 million customers after breach](https://thenextweb.com/news/rakuten-securities-data-breach-2000-yen-payment) — The Next Web, 2026-12-11
- [NHK: 楽天証券情報漏えい問題 顧客5人が賠償求め東京地裁に集団提訴](https://news.web.nhk/newsweb/na/nd-20261223de96295) — NHK, 2026-12-23
- [J-CAST News: 楽天証券に弁護団が集団訴訟提起　お詫び金2000円は「あまりにも低廉」、「これで問題を終わらせてはいけない」](https://www.j-cast.com/2026/12/24520070.html?p=all) — J-CAST News, 2026-12-24

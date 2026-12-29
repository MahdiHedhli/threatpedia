---
eventId: "TP-2026-0476"
title: "GMO Onamae.com Desktop Cloud Compromise and Fraudulent Trading"
date: 2026-08-05
attackType: "Data Theft and Extortion"
severity: high
sector: "Technology"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "kddi-isp-email-platform-breach-2026"
  - "idc-frontier-idcf-cloud-ransomware-2026"
tags:
  - "gmo-internet"
  - "onamae"
  - "japan"
  - "hosting"
  - "virtual-desktop"
  - "forex-trading"
  - "account-takeover"
  - "extortion"
  - "data-breach"
sources:
  - url: "https://group.gmo/info/alert/20261022/"
    publisher: "GMO Internet Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/news/article/248"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/news/article/249/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/news/article/256/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/news/article/258/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/news/article/260/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ir.group.gmo/en/pdf/irlibrary/gmo_disclose_info20261028_e.pdf"
    publisher: "GMO Internet Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://atmarkit.itmedia.co.jp/ait/articles/2611/03/news014.html"
    publisher: "@IT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.arabnews.jp/en/business/japanese-online-service-company-gmo-apologizes-for-security-breaches-and-promises-compensation-3001227"
    publisher: "Arab News Japan"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/en/pdf/presen/gmointernet_fy2026q3_e_financial_report.pdf"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/info/news/3/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/ir/pdf/irlibrary/gmointernet_j_disclose_20261221_02.pdf"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/info/news/9/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://internet.gmo/info/news/8/"
    publisher: "GMO Internet"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/10/27/japan-internet-giant-gmo-says-hackers-posted-stolen-customer-data/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-27"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: probable
    evidence: "According to @IT's account of the November 2 press conference, the attackers took an administrator account from a customer environment and used it to reach GMO's management server."
  - techniqueId: "T1072"
    techniqueName: "Software Deployment Tools"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: possible
    evidence: "@IT reports that malware was distributed to customer virtual machines through the management server. The mechanism has not been described."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "GMO reports a demand for about 8 billion yen and compensation claims for unauthorized foreign exchange trades in customers' accounts."
---

## Summary

Attackers broke into Onamae.com Desktop Cloud, a Japanese remote desktop hosting service popular with people who run automated foreign exchange (FX) trading. They placed a malicious program on customers' servers. Customers then reported trades they had not made. The operator, GMO Internet, said that up to 26,739 servers may have been affected.

GMO shut down every server on October 21, 2026, and received a demand for about 8 billion yen on the same day. It refused to pay. On October 27, people believed to be the attackers published information that appeared to relate to GMO and its customers. By November 12, customers had applied for compensation of about 3 billion yen for unauthorized trades.

The service never reopened. GMO ended it on December 24, 2026, and said that customers' stored data generally cannot be returned. The attackers have not been publicly identified, and the company has not disclosed how they first got in.

## Technical Analysis

**The service.** Desktop Cloud gave each customer a Windows server that could be reached remotely. Many used it to keep trading tools such as MetaTrader 4 running around the clock. Login details for trading accounts were often saved on the server.

**The intrusion.** The most detailed public sequence comes from a company press conference on November 2, as reported by the Japanese technology site @IT:

- On August 5, the attackers entered one customer's virtual server.
- On August 17, they took over an administrator account from there and reached GMO's management server.
- Between September 20 and October 14, malware was distributed through the management server to as many as 26,739 customer machines.

GMO found the malware only on October 20, after a customer inquiry led it to investigate.

**Entry method.** GMO confirmed on October 24 that the service had security vulnerabilities, but it has not described them. At the press conference it declined to explain the first intrusion. It cited the risk of imitation and the ongoing investigation.

**Risk to customers' own computers.** @IT reported that the remote desktop drive sharing feature was turned on by default, which allowed files on a customer's own computer to be reached from the server. GMO collected devices from customers to check for infection.

**Ransomware.** Accounts differ. GMO listed ransomware among the attackers' threats. It said on October 28 that its analysis of the collected devices had found no trace of malware infection or ransomware so far. An Arab News Japan report of November 2 says that the attackers used ransomware. The GMO notices reviewed do not confirm that.

**Earlier warning.** Security specialists from a GMO group company had pointed out weaknesses in the service in April 2024, @IT reported. GMO acknowledged that its later maintenance was insufficient and that the warning had not reached the group's chief executive. The report does not say whether the attackers used the weaknesses identified in 2024.

## Attack Chain

### Stage 1: Entry through a customer server

The attackers entered one customer's virtual server on August 5. The method has not been disclosed.

### Stage 2: Control of the management server

They obtained an administrator account and used it to reach the server from which GMO managed the service.

### Stage 3: Malware distribution

A malicious program was sent from the management server to customers' machines over several weeks.

### Stage 4: Account misuse and data theft

GMO says trading account logins and other data stored on the servers may have been obtained. It confirmed on October 24 that customer information had been taken outside the company. Customers reported unauthorized FX trades. According to @IT, the trades were designed to lose money.

### Stage 5: Extortion and publication

The attackers demanded payment on October 21. They threatened further trades through accounts at more than 70 brokers, along with the release of data. They published material on October 27.

## Impact Assessment

| Measure | Figure | Basis |
| --- | --- | --- |
| Servers possibly affected | Up to 26,739 | GMO; not a count of confirmed infections |
| Ransom demand | About 8 billion yen (about $50 million) | GMO; dollar figure from TechCrunch |
| Claims for unauthorized trades | 2,998 million yen | Applications as of November 12, not approved payments |
| Claims for goodwill payments | 54 million yen | Applications as of November 12 |
| Cut in GMO Internet's annual profit forecast | From 5,900 million to 3,500 million yen | Company notice of December 21 |

**Customer data.** GMO said that some of the published information appeared to relate to customers, and that unverified parts might be wrong. It did not say what the material contained. Payment card data was not stored on the servers.

**Loss of the service.** Because malicious programs were found in customers' storage areas, GMO decided not to return, copy, or offer downloads of the data. Customers without their own backups have in general lost access to those files.

**Finances.** The amount of the resulting extraordinary loss was still being calculated on December 21. GMO Internet also withdrew its year-end dividend.

**Later intrusions at GMO Internet.** The company disclosed two more cases of unauthorized access in December. One affected Onamae.com Rental Server and ConoHa WING and was detected on December 12. The other affected a shared hosting plan and Onamae Mail and was detected on December 21. GMO's notices on those cases do not mention Desktop Cloud, and no link had been stated as of December 24.

## Attribution

GMO has not named the attackers, and no arrests were found in the sources reviewed as of December 25, 2026. The company contacted the police on October 22. On October 28, the group opened a site offering rewards of up to $1 million in total for information leading to the identification and arrest of those responsible.

GMO's chief executive said there was no evidence that artificial intelligence was used in the attack, according to @IT. TechCrunch noted that GMO's security unit had separately reported attacks in Japan involving the [ARTEX framework](/campaigns/artex-agentic-framework-intrusion-wave-2026/) but that the company had not connected it to this breach.

## Timeline

### 2024-04-24 — Weaknesses reported internally

Specialists at a GMO security subsidiary identify problems in the service, according to @IT.

### 2026-08-05 — First intrusion

Attackers enter a customer's server.

### 2026-08-17 — Management server reached

An administrator account is taken over.

### 2026-09-20 — Malware distribution begins

The malware is sent to customers' servers until October 14.

### 2026-10-20 — Malware confirmed

After a customer inquiry the day before, GMO finds malicious programs and suspends new sign-ups and the control panel.

### 2026-10-21 — Shutdown and ransom demand

GMO starts stopping all servers at 4:00 a.m. Japan time and receives the demand.

### 2026-10-22 — Police contacted

GMO also warns that stored trading account logins may have been misused.

### 2026-10-24 — Refusal and compensation

GMO says it will not pay and promises compensation for confirmed unauthorized trades.

### 2026-10-27 — Data published

People believed to be the attackers release information about GMO and its customers. GMO announces extra payments for customers whose data is confirmed as published: 10,000 to 25,000 yen for each category of information, capped at 3 million yen per disclosure.

### 2026-10-28 — Reward offered

The reward site opens. GMO has also announced the takedown of the attackers' site.

### 2026-11-02 — Press conference

Executives apologize, describe the sequence of events, and accept pay cuts.

### 2026-12-21 — Profit forecast cut

GMO Internet lowers its forecast and cancels the year-end dividend.

### 2026-12-24 — Service ended

Desktop Cloud is permanently closed.

## Remediation & Mitigation

**GMO's response.** The company cut the service's network connections and asked brokers to block access that came through it. It offers a payment of 5,000 yen to every customer and compensation for realized losses from trades confirmed as unauthorized. Market losses and lost profits are excluded. A replacement Windows service is free for six months, but data cannot be moved to it. GMO Internet and its parent have set up a task force to review governance.

**For former customers.** GMO's advice includes these steps:

- Use a device that was never connected to the service to change trading account passwords, along with any other login stored on the server.
- End every active session with the broker. A session can stay open after a password change, so changing the password alone is not enough.
- Turn on two-factor authentication, and report unfamiliar trades to the broker.
- Scan any data already copied from the service before opening it.
- Ignore messages that claim to come from the attackers. GMO says it never asks for passwords or card details by email or phone. The one exception GMO names is a view-only trading password, which its compensation process for trades can require.

**For hosting and remote desktop providers.** The following are general lessons, not GMO's own recommendations:

- Separate customer machines from management servers, and do not leave administrator credentials where a customer environment can reach them.
- Alert on software being pushed to many customer machines outside planned changes.
- Turn off drive and clipboard sharing by default.
- Set a deadline and an escalation path for serious findings from security assessments, and test again after the fix.

**For traders.** Avoid saving broker passwords on a rented server, use a broker that supports two-factor authentication, and keep a separate copy of trading programs and settings.

## Sources & References

- [GMO Internet Group: 「お名前.com デスクトップクラウド」への不正アクセスに関するお詫びとお知らせ（第2報） (in Japanese)](https://group.gmo/info/alert/20261022/) — GMO Internet Group, 2026-10-22
- [GMO Internet: Notice and Apology Regarding Unauthorized Access to “Onamae.com Desktop Cloud” (Third Report)](https://internet.gmo/en/news/article/248) — GMO Internet, 2026-10-23
- [GMO Internet: Notice and Apology Regarding Unauthorized Access to “Onamae.com Desktop Cloud” (Four Report)](https://internet.gmo/en/news/article/249/) — GMO Internet, 2026-10-24
- [GMO Internet: Current Response to Unauthorized Access to “Onamae.com Desktop Cloud” (Tenth Report)](https://internet.gmo/en/news/article/256/) — GMO Internet, 2026-10-27
- [GMO Internet: Current Response to Unauthorized Access to “Onamae.com Desktop Cloud” (Twelfth Report)](https://internet.gmo/en/news/article/258/) — GMO Internet, 2026-10-27
- [GMO Internet: Current Response to Unauthorized Access to “Onamae.com Desktop Cloud” (Fourteenth Report)](https://internet.gmo/en/news/article/260/) — GMO Internet, 2026-10-28
- [GMO Internet Group: Notice Regarding Response Policy for Unauthorized Access at GMO Internet, Inc., a Consolidated Subsidiary](https://ir.group.gmo/en/pdf/irlibrary/gmo_disclose_info20261028_e.pdf) — GMO Internet Group, 2026-10-28
- [@IT: 「ネットのセキュリティもGMO」の実態　イエラエの事前指摘はなぜ放置されたか (in Japanese)](https://atmarkit.itmedia.co.jp/ait/articles/2611/03/news014.html) — @IT, 2026-11-03
- [Arab News Japan: Japanese online service company GMO apologizes for security breaches and promises compensation](https://www.arabnews.jp/en/business/japanese-online-service-company-gmo-apologizes-for-security-breaches-and-promises-compensation-3001227) — Arab News Japan, 2026-11-02
- [GMO Internet: Consolidated Financial Results for the Third Quarter of Fiscal Year 2026](https://internet.gmo/en/pdf/presen/gmointernet_fy2026q3_e_financial_report.pdf) — GMO Internet, 2026-11-13
- [GMO Internet: 「お名前.com レンタルサーバー」「ConoHa WING」への第三者による不正アクセスとサービスの停止に関するお知らせとお詫び (in Japanese)](https://internet.gmo/info/news/3/) — GMO Internet, 2026-12-14
- [GMO Internet: 特別損失の計上並びに通期連結業績予想及び期末配当予想の修正に関するお知らせ (in Japanese)](https://internet.gmo/ir/pdf/irlibrary/gmointernet_j_disclose_20261221_02.pdf) — GMO Internet, 2026-12-21
- [GMO Internet: お名前.com レンタルサーバー「共用サーバーSDプラン」および「お名前メール」における第三者による不正アクセスに関するお詫びとお知らせ (in Japanese)](https://internet.gmo/info/news/9/) — GMO Internet, 2026-12-23
- [GMO Internet: 「お名前.com デスクトップクラウド」サービス終了について (in Japanese)](https://internet.gmo/info/news/8/) — GMO Internet, 2026-12-24
- [TechCrunch: Japan internet giant GMO says hackers posted stolen customer data](https://techcrunch.com/2026/10/27/japan-internet-giant-gmo-says-hackers-posted-stolen-customer-data/) — TechCrunch, 2026-10-27

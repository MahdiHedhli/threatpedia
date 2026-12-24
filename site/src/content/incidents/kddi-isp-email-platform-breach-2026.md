---
eventId: "TP-2026-0401"
title: "KDDI ISP Email Platform Breach, May–June 2026"
date: 2026-05-16
attackType: "Data Breach"
severity: high
sector: "Telecommunications"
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
  - "kddi"
  - "japan"
  - "isp"
  - "email"
  - "data-breach"
  - "credential-theft"
  - "plaintext-passwords"
  - "zero-day"
  - "telecommunications"
sources:
  - url: "https://newsroom.kddi.com/english/news/assets/2026/kddi_nr-1114_4644/kddi_nr-1114_4644_pdf_01.pdf"
    publisher: "KDDI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://newsroom.kddi.com/english/news/assets/2026/kddi_nr-1115_4645/kddi_nr-1115_4645_pdf_01.pdf"
    publisher: "KDDI"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000281.html"
    publisher: "Ministry of Internal Affairs and Communications (Japan)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.soumu.go.jp/main_content/001083931.pdf"
    publisher: "Ministry of Internal Affairs and Communications (Japan)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ppc.go.jp/files/pdf/260819_shiryou-1.pdf"
    publisher: "Personal Information Protection Commission (Japan)"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.biglobe.co.jp/pressroom/release/2026/07/260706-a"
    publisher: "BIGLOBE"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nifty.co.jp/newsrelease/nifty202607065260.htm"
    publisher: "NIFTY"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ctc.co.jp/news/2026/20260706/"
    publisher: "Chubu Telecommunications"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://newsreleases.jcom.co.jp/news/20260706_21698.html"
    publisher: "JCOM"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cpi.ad.jp/news/support-info/260824/"
    publisher: "KDDI Web Communications"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.antiphishing.jp/news/alert/isp_20260626.html"
    publisher: "Council of Anti-Phishing Japan"
    publisherType: community
    reliability: R2
    publicationDate: "2026-06-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://piyolog.hatenadiary.jp/entry/2026/07/07/182112"
    publisher: "piyolog"
    publisherType: community
    reliability: R2
    publicationDate: "2026-08-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/major-japanese-telco-cyberattack-12-million-emails"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-07"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "KDDI says the intruders exploited a vulnerability in third-party software built into the mail system. KDDI Web Communications says the flaw was in one KDDI server, which was used to obtain account data held on another. No source says outright that the first server faced the internet."
  - techniqueId: "T1552"
    techniqueName: "Unsecured Credentials"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The Personal Information Protection Commission says the passwords of 7,616,173 people were stored in plaintext in the system and were among the leaked data."
---

## Summary

KDDI, one of Japan's largest telecommunications companies, disclosed on June 23, 2026 that intruders had broken into an email system it runs for other internet service providers (ISPs). Its July 6 report, as corrected on July 21, puts the confirmed leak at 12,231,954 people's email addresses. For 7,616,173 of them, the mailbox password was taken as well.

The attackers used a flaw in third-party software built into the system. KDDI says the software's vendor did not know about the flaw as of June 17, the day KDDI confirmed the intrusion and changed the system. Access had begun on May 16 for some of the ISPs. KDDI has not named the software or the vendor.

Two regulators later faulted KDDI's protection of the data. The Personal Information Protection Commission found that the 7.6 million passwords had been kept in plaintext. The Ministry of Internal Affairs and Communications said that the stolen passwords had left the mailboxes of about 7.62 million users open to viewing by a third party, and treated this as a leak of the secrecy of communications. No source reviewed names an attacker.

## Technical Analysis

**The platform.** KDDI operates the mail system on behalf of several providers, whose customers know the service under the provider's own brand. The affected services included J:COM NET, @nifty Mail, BIGLOBE Mail, Commufa Hikari, Pikara, and mail for the CPI rental-server business. KDDI says its own consumer services, au mail, UQ mobile mail, and au one net mail, run on separate infrastructure and were not affected.

**The flaw.** KDDI described the weakness as unknown to the vendor at the time, which fits the usual meaning of a zero-day, although its English notice does not use that term. The company said the vendor had reported the flaw to public bodies and was working toward disclosure. No CVE identifier or product name was found in the sources reviewed.

**Path to the data.** KDDI Web Communications, a KDDI group company that runs CPI, gave the most specific public account. It said the intruder reached a server operated by KDDI, exploited the vulnerability there, and used it to obtain mail account information stored on a second server.

**Password storage.** KDDI's first notice said some of the passwords were hashed or encrypted. The commission's August finding was that the passwords confirmed as leaked for 7,616,173 people had been stored in plaintext. It attributed this partly to circumstances at some of the providers. Practice varied by service: KDDI Web Communications said the passwords for two of its mail plans were hashed and that other plans kept them in a separate system.

**Other weaknesses.** The ministry said that several security shortcomings combined with the software flaw, and that the layers of defense that should have contained the intrusion did not work.

## Attack Chain

### Stage 1: Exploitation of the mail system

Unauthorized access began on May 16, 2026 for some providers. JCOM gives the same date for its service, NIFTY gives May 24, and KDDI Web Communications says its service was affected from June 8.

### Stage 2: Access to stored account data

According to KDDI Web Communications, the attacker went from the exploited server to account information held on another server. The method used for that step has not been published.

### Stage 3: Theft of addresses and passwords

KDDI confirmed that addresses for 12.2 million people and passwords for 7.6 million of them had leaked. The method and destination of the transfer have not been described.

### Stage 4: Exposure of mailbox contents

The ministry concluded that anyone holding the stolen passwords could have viewed the mailboxes concerned. This is a finding about exposure. The sources reviewed do not say how many mailboxes, if any, were opened.

## Impact Assessment

KDDI's first notice gave an upper limit of 14.22 million addresses and passwords, including those of former and inactive customers. The confirmed totals came on July 6. The providers' own notices break them down as follows:

| Provider | Email addresses | Passwords |
|---|---|---|
| BIGLOBE | 5,016,432 | 4,631,775 |
| JCOM (J:COM NET) | 2,473,191 | None reported |
| JCOM (service for cable operators) | 118,752 | 1,257 |
| NIFTY | 2,248,708 | 1,862,462 |
| KDDI Web Communications (CPI) | 1,250,543 | Hashed only, on two plans |
| Chubu Telecommunications | 727,176 | 724,344 |
| STNet (Pikara) | 397,152 customers | Included; see note |

The STNet figure comes from the compilation by the Japanese security blog piyolog, which also records 456,159 address-and-password records for that provider. JCOM lowered its cable-operator figure on July 21, and KDDI's total was corrected with it. The address counts in the table add up to that corrected total.

**Customers.** Millions of people had to change a mail password, by request or by forced reset. Many accounts were dormant: BIGLOBE said that about 18 percent of its total had used the mail service in the previous two months. Anyone who reused the password elsewhere faces a wider risk, and the commission issued a separate warning on that point.

**Misuse.** On June 26, the Council of Anti-Phishing Japan warned of phishing messages that appeared to have been sent through hijacked accounts at Japanese ISPs. In a note added on June 29, it listed notices from KDDI and the six providers for reference and said no direct link had been confirmed. Piyolog, last updated on August 25, recorded no officially confirmed secondary harm.

## Attribution

No group has been publicly blamed for the intrusion in the sources reviewed, and none was found claiming it. KDDI, the providers, and the two regulators refer only to an unauthorized third party. The Record reported no attribution either.

## Timeline

### 2026-05-16 — Unauthorized access begins

The earliest date KDDI gives, for some of the providers.

### 2026-06-01 — NIFTY raises the alarm

NIFTY suspects unauthorized access to its mail service and contacts KDDI. A joint investigation starts.

### 2026-06-17 — KDDI confirms the intrusion

KDDI changes the system the same day to stop further access and begins contacting providers.

### 2026-06-21 — Monitoring extended

KDDI finishes installing endpoint detection and response tools on all servers that control external communications.

### 2026-06-23 — Public disclosure

KDDI and the affected providers announce the incident, with a maximum of 14.22 million accounts. KDDI later says outside forensic work completed the same day found no suspicious traces beyond the vulnerability.

### 2026-06-24 — Ministry orders a report

The order cites Article 166 of the Telecommunications Business Act and sets a July 6 deadline.

### 2026-07-06 — Confirmed totals published

KDDI files its report and publishes confirmed figures: about 12.23 million addresses and 7,616,173 passwords. The address total becomes 12,231,954 after a correction on July 21.

### 2026-07-29 — Ministry issues guidance

The ministry finds a leak of the secrecy of communications and says that disclosure, 22 days after a provider first reported the problem, was not prompt.

### 2026-08-19 — Privacy regulator acts

The commission issues guidance to KDDI and to one provider it does not name, and asks for a report by October 19.

### 2026-08-24 — CPI closes its response

KDDI Web Communications publishes its findings and says its response is complete.

## Remediation & Mitigation

KDDI says it changed the system on June 17 and later added endpoint monitoring. It plans to examine the software's design and code for further defects, with the help of AI tools, and to move with the providers to more secure mail communication standards. The providers asked customers to change passwords and then reset or disabled those that had not been changed.

The ministry told KDDI to review its layered defenses, check whether its first response was fast and adequate, and strengthen incident handling across the company. KDDI had to report by August 31, 2026 and then every quarter for at least a year from July 29. No published version of those later reports, or of the October filing to the commission, was found as of December 24, 2026.

For customers of the affected services:

- Change the mail password if the provider has not already forced a reset.
- Change the password on any other service where the same or a similar one was used. This is also the commission's advice.
- Treat messages about card restrictions, parcel problems, or account locks with suspicion, even when they come from a familiar ISP address.

For organizations that run shared mail or identity platforms, general lessons apply:

- Store passwords only as salted hashes made with a slow algorithm. Where an old login method needs a recoverable password, plan to retire that method.
- Keep credential stores isolated from servers that accept outside connections, and alert on bulk reads.
- Agree in advance how a customer's suspicion is escalated and when the public is told.

## Sources & References

- [KDDI: Unauthorized Access to Email System for ISP Providers](https://newsroom.kddi.com/english/news/assets/2026/kddi_nr-1114_4644/kddi_nr-1114_4644_pdf_01.pdf) — KDDI, 2026-06-23
- [KDDI: Notice Regarding Unauthorized Access to Email System for ISP Providers](https://newsroom.kddi.com/english/news/assets/2026/kddi_nr-1115_4645/kddi_nr-1115_4645_pdf_01.pdf) — KDDI, 2026-07-06
- [Ministry of Internal Affairs and Communications (Japan): KDDI株式会社に対する報告徴収](https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000281.html) — Ministry of Internal Affairs and Communications (Japan), 2026-06-24
- [Ministry of Internal Affairs and Communications (Japan): 通信の秘密の保護の徹底に向けた措置について（指導）](https://www.soumu.go.jp/main_content/001083931.pdf) — Ministry of Internal Affairs and Communications (Japan), 2026-07-29
- [Personal Information Protection Commission (Japan): ＫＤＤＩ株式会社及びインターネットサービスプロバイダに対する個人情報の保護に関する法律に基づく行政上の対応並びにメールサービス利用者に対する注意喚起について](https://www.ppc.go.jp/files/pdf/260819_shiryou-1.pdf) — Personal Information Protection Commission (Japan), 2026-08-19
- [BIGLOBE: 「BIGLOBEメール」への不正アクセス発生のお詫びとご報告（第二報）](https://www.biglobe.co.jp/pressroom/release/2026/07/260706-a) — BIGLOBE, 2026-07-06
- [NIFTY: 【第二報】当社メールサービスへの不正アクセスについて](https://www.nifty.co.jp/newsrelease/nifty202607065260.htm) — NIFTY, 2026-07-06
- [Chubu Telecommunications: コミュファ光・ビジネスコミュファのメールサービスに対する不正アクセスの発生に関するお詫びとご報告](https://www.ctc.co.jp/news/2026/20260706/) — Chubu Telecommunications, 2026-07-06
- [JCOM: （更新）当社メールサービスに対する不正アクセスの発生について](https://newsreleases.jcom.co.jp/news/20260706_21698.html) — JCOM, 2026-07-21
- [KDDI Web Communications: 弊社メールサービスへの不正アクセスに関する調査結果および対応完了のご報告](https://www.cpi.ad.jp/news/support-info/260824/) — KDDI Web Communications, 2026-08-24
- [Council of Anti-Phishing Japan: 国内ISPの認証情報を不正利用して送信されたフィッシングメール](https://www.antiphishing.jp/news/alert/isp_20260626.html) — Council of Anti-Phishing Japan, 2026-06-26
- [piyolog: KDDIのISP事業者向けメールシステムへの不正アクセスについてまとめてみた](https://piyolog.hatenadiary.jp/entry/2026/07/07/182112) — piyolog, 2026-08-25
- [The Record: Major Japanese telco says cyberattack exposed 12 million emails](https://therecord.media/major-japanese-telco-cyberattack-12-million-emails) — The Record, 2026-07-07

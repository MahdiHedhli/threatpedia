---
eventId: "TP-2026-0554"
title: "Japan Mynaportal Application Systems Data Exposure, 2026"
date: 2026-12-19
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "japan-digital-agency-network-breach-2026"
tags:
  - "japan"
  - "digital-agency"
  - "mynaportal"
  - "my-number"
  - "government"
  - "personal-data"
  - "bank-account-numbers"
  - "service-outage"
sources:
  - url: "https://www.digital.go.jp/press/20261225_01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/press/20261225_01/FAQ"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.digital.go.jp/speech/minister-261222-01"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://developers.digital.go.jp/documents/mynaportal-api/maintenance/"
    publisher: "Digital Agency, Japan"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.city.sendai.jp/ict-kikaku/20261221_mynashogai.html"
    publisher: "City of Sendai"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itmedia.co.jp/mobile/articles/2612/25/news087.html"
    publisher: "ITmedia Mobile"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.watch.impress.co.jp/docs/news/2168095.html"
    publisher: "Impress Watch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nippon.com/en/articles/-/59548"
    publisher: "Jiji Press"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.freemalaysiatoday.com/category/business/2026/12/25/japan-says-data-of-300-000-people-exposed-after-cyberattack"
    publisher: "AFP"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "The Digital Agency reports unauthorized access to its online application systems, and ITmedia Mobile says the affected part connects to the internet. The method has not been disclosed, so this mapping is tentative."
---

## Summary

On December 19, 2026, Japan's Digital Agency detected unauthorized access to two online application systems that people reach through Mynaportal, the national portal for government services. One passes applications to local governments. The other handles the steps for setting up a company. The agency shut both down the same day.

On December 25, the agency said data on about 300,000 people may have leaked. For most, this means names, addresses, and similar details. It also includes the My Number national identifiers of about 9,000 people and bank account numbers of about 11,000. The agency calls these figures approximate and subject to change.

The agency says that Mynaportal itself and the health insurance card system linked to it were not accessed. It had confirmed no misuse of the data as of December 25. The cause is still being investigated, and no attacker has been named.

## Technical Analysis

### What was accessed

Mynaportal is the entry point, but the affected systems sit behind it:

- **Electronic application system (Pittari Service):** used to send applications to local governments, for example for moving house or childcare
- **One-stop service for setting up a corporation:** used to file several company registration steps together

Some early reports describe the event as a breach of Mynaportal. The agency's questions and answers draw a line between the portal and the two application systems.

### Unfinished applications

Part of the exposed data comes from applications that were started and then abandoned. People who never submitted a form may therefore be affected. The agency confirms that such records are included. Two media reports go further: Impress Watch says most of the data comes from unfinished applications, and Jiji Press says the data is believed to come from them.

### What is not known

The agency has not said how the intruder got in, when the access began, or whether a known vulnerability was involved. It describes the event only as unauthorized access. It noticed several errors in the application systems, started an investigation, and then found the intrusion. No CVE is listed here for that reason.

### No reported link to the earlier government network cases

The Digital Agency disclosed two other intrusions in 2026, both on the Government Solution Service, an IT platform for ministry staff. Those cases concern a different system and different data. The December 25 announcement, its questions and answers, and the minister's December 22 press conference do not mention that platform. None of the media reports cited here connects the events. A connection has been neither reported nor ruled out.

## Attack Chain

### Stage 1: Access From Outside

Someone reached the two application systems without authorization. The route and the start date have not been published.

### Stage 2: Possible Copying of Application Data

The agency says part of the personal data in the systems may have left them. It has not confirmed what was taken.

### Stage 3: Detection and Shutdown

Errors led to the discovery on December 19. The agency stopped both systems and cut their outside connections that day.

## Impact Assessment

**People possibly affected, as of December 25, 2026**

| Data | People |
|---|---|
| Name, address, and similar details | About 300,000 |
| My Number identifiers | About 9,000 |
| Bank account numbers | About 11,000 |
| Email addresses and phone numbers | Still being counted |

The groups overlap, so they should not be added together. ITmedia Mobile lists sex and date of birth among the basic details.

**Bank data.** The account numbers are those that applicants entered on forms. Balances were not exposed, according to the agency. It says the separately registered accounts for receiving public payments are not affected.

**My Number.** The agency says the number alone cannot be used to retrieve tax or pension information or be misused right away. It remains a lasting identifier, though, and can make a fraudulent message look more credible.

**Services.** Applications for moving, passports, pensions, and other procedures were still suspended on December 25. The agency also lists five programming interfaces used by software providers as unavailable. Sendai, one of the cities affected, reported that online applications stopped working at about 23:30 on December 19. Viewing one's own medical and tax information on the portal still works, as do My Number cards.

**Scale.** AFP reports that about 87 million people are registered on the portal, citing the digital minister.

## Attribution

No person, group, or country has been named. No claim of responsibility was found in searches on December 25, 2026.

The official pages cited here do not say whether police or the privacy regulator have been informed. The text of the minister's December 25 press conference had not been published as of that date.

## Timeline

### 2026-12-19 — Intrusion Detected

The agency notices errors, finds unauthorized access, and stops both systems. Applications fail from about 23:30, according to Sendai.

### 2026-12-22 — Public Disclosure

The digital minister announces the intrusion. The minister says it is not yet known whether personal information leaked.

### 2026-12-25 — Possible Leak Announced

The agency publishes the estimate of about 300,000 people, along with questions and answers. The minister apologizes at a press conference.

### 2027-01 — Planned Restoration

The agency aims to restore the services as early as possible in January, once the investigation is complete.

## Remediation & Mitigation

**What the agency is doing:**

- Keeping both systems offline while it investigates
- Identifying the people concerned, whom it plans to notify in turn. No date has been set.
- Preparing a dedicated contact point if a leak is confirmed

**For people who used the services:**

- Wait for the official notice. You may be affected even if you never submitted the application.
- Be careful with emails, calls, and text messages that mention an application. The agency says it will never ask for passwords or card details by email or phone.
- Use the counter or postal mail for urgent applications. If a deadline is close, contact the office that receives the application.
- If you entered bank details on a form, check your account statements for unknown transactions (general advice).

**For operators of public application systems** (general advice):

- Delete unfinished applications after a short, published period. Data that is no longer stored cannot leak.
- Encrypt identifiers and account numbers separately from the rest of the form.
- Treat bursts of application errors as a possible security event, and alert on them outside office hours.
- Keep forms, stored applications, and back-end systems apart, so that one can be shut down without the others.

## Sources & References

- [Digital Agency, Japan: マイナポータルを利用した電子申請システム及び法人設立等ワンストップサービスへの不正アクセスによる個人情報の漏えいの可能性について](https://www.digital.go.jp/press/20261225_01) — Digital Agency, Japan, 2026-12-25
- [Digital Agency, Japan: 「マイナポータルを利用した電子申請システム及び法人設立等ワンストップサービスへの不正アクセスによる個人情報の漏えいの可能性について」に関するFAQ](https://www.digital.go.jp/press/20261225_01/FAQ) — Digital Agency, Japan, 2026-12-25
- [Digital Agency, Japan: 古川大臣記者会見（令和8年12月22日）](https://www.digital.go.jp/speech/minister-261222-01) — Digital Agency, Japan, 2026-12-22
- [Digital Agency, Japan: メンテナンス・稼働状況 | マイナポータルAPI 仕様公開サイト](https://developers.digital.go.jp/documents/mynaportal-api/maintenance/) — Digital Agency, Japan, 2026-12-24
- [City of Sendai: マイナポータルの緊急メンテナンスによる本市への影響](https://www.city.sendai.jp/ict-kikaku/20261221_mynashogai.html) — City of Sendai, 2026-12-24
- [ITmedia Mobile: マイナポータルの「電子申請システム」に不正アクセス 現時点で約30万人の情報漏えいの疑い](https://www.itmedia.co.jp/mobile/articles/2612/25/news087.html) — ITmedia Mobile, 2026-12-25
- [Impress Watch: マイナポータルで個人情報漏えいの可能性、約30万件の住所など　一部マイナンバーも](https://www.watch.impress.co.jp/docs/news/2168095.html) — Impress Watch, 2026-12-25
- [Jiji Press: Personal Data May Have Leaked from Japan's Mynaportal Website](https://www.nippon.com/en/articles/-/59548) — Jiji Press, 2026-12-25
- [AFP: Japan says data of 300,000 people exposed after cyberattack](https://www.freemalaysiatoday.com/category/business/2026/12/25/japan-says-data-of-300-000-people-exposed-after-cyberattack) — AFP, 2026-12-25

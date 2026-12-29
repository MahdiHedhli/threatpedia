---
eventId: TP-2026-0380
title: "Coupang Fined Over Breach Affecting Millions of South Korean Users"
date: 2026-06-11
attackType: Data Breach
severity: high
sector: Retail & E-commerce
geography: South Korea
threatActor: Unnamed former employee
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: penfold-bot
generatedDate: 2026-06-18
generation:
  provider: xAI
  model: grok-build
  tool: grok
  agent: penfold-bot
  lane: ernest-penfold-grok-draft
  surface: grok-build
  promptProfile: ernest-penfold-grok-draft-article
cves: []
relatedSlugs: []
tags:
  - coupang
  - data-breach
  - privacy-fine
  - south-korea
  - e-commerce
  - retail
  - insider
  - appeal
sources:
  - url: "https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=12171"
    publisher: "Personal Information Protection Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://view.asiae.co.kr/article/2026061112433409244"
    publisher: "The Asia Business Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.newsis.com/view/NISX20260611_0003665194"
    publisher: "Newsis"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tradingview.com/news/reuters.com%2C2026%3Anewsml_P8N41V085%3A0-south-korea-privacy-regulator-to-fine-coupang-409-mln-over-data-breach/"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-06-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.koreatimes.co.kr/business/companies/20260210/korean-govt-confirms-3367-mil-user-records-leaked-in-coupang-breach"
    publisher: "The Korea Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://keia.org/the-peninsula/the-coupang-data-breach-a-timeline/"
    publisher: "Korea Economic Institute of America"
    publisherType: research
    reliability: R2
    publicationDate: "2026-02-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://view.asiae.co.kr/en/article/2026100819215527755"
    publisher: "The Asia Business Daily"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ajupress.com/view/20261106100839050"
    publisher: "Aju Press"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lawtimes.co.kr/news/articleView.html?idxno=229009"
    publisher: "The Law Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.segye.com/newsView/20261120501325"
    publisher: "Segye Ilbo"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1606
    techniqueName: Forge Web Credentials
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: The regulator's findings, as reported by Newsis, say a former employee used a retained signing key to forge authentication tokens and entered without a normal login.
  - techniqueId: T1552.004
    techniqueName: Private Keys
    tactic: Credential Access
    attack-version: "v19"
    confidence: confirmed
    evidence: Investigators found that the former employee took an authentication signing key that Coupang stored in readable form and did not revoke.
atlasMappings: []
framework-mappings: []
---

## Summary

South Korea's Personal Information Protection Commission (PIPC) fined the online retailer Coupang 624.68 billion won, about $409 million, on June 11, 2026. It is the largest penalty the commission has issued.

Of that, 423.6 billion won is for a 2025 breach that exposed data on about 37.55 million people. The other 201.1 billion won is for a separate matter: collecting records of what about 11.17 million members did on other websites and apps.

Investigators found that a former employee used a login signing key that Coupang had not canceled. Coupang sued on October 7 to overturn both fines. In November, a Seoul court left the breach fine in force and suspended the other one while the cases continue.

## Technical Analysis

Coupang's systems trusted login tokens signed with a secret key. The former employee had helped build the authentication software and kept a copy of a backup signing key. With it, the person could forge tokens and appear as a logged-in member without a password.

The commission faulted Coupang on several points:

- the key was stored in a form that staff could read, even when their work did not require it
- the key was not replaced or canceled after the employee left
- about 148 million requests, from only 16 IP addresses, did not trigger an alert

Coupang found out through customers who had received threatening emails. A government official called it a clear management failure.

## Attack Chain

### Stage 1: Key Kept After Departure

The employee left in late 2024 and kept the signing key. Sources differ on whether the month was November or December.

### Stage 2: Testing

A timeline by the Korea Economic Institute of America places traces of an earlier attempt around January 2025.

### Stage 3: Bulk Collection

From April 14 to November 8, 2025, the former employee used forged tokens and automated tools to read member pages and delivery address books.

### Stage 4: Threats

The former employee sent threatening emails, which brought the breach to light. Newsis reported that extortion emails quoted sensitive purchases.

## Impact Assessment

**People.** The commission counts about 33.22 million members and at least 4.33 million nonmembers. The nonmembers are mostly relatives and friends whose details were saved in members' address books. An earlier government figure of 33.67 million covered accounts only.

**Data.** Exposed details include names, email addresses, phone numbers, delivery addresses, and shared building entrance codes. Most codes were masked, but Newsis reported that some passwords appeared in plain text. Order histories were taken for about 58,000 members.

**What the attacker kept.** Coupang said the person had saved only about 3,000 records. The science ministry treated that as a claim for reference and ran its own review. As of November 2026, the commission had found no proof of secondary harm.

**Other findings.** The commission said Coupang was late to notify people, did not tell affected nonmembers, and obstructed the investigation. It is referring the obstruction finding, which includes deleted access logs, for criminal investigation.

## Attribution

The government and Coupang both blame one former employee, who has not been officially named. Segye Ilbo reports that an arrest warrant was issued for the suspect. Police said in October 2026 that they were discussing the suspect's return with China. The suspect has not been tried.

No outside hacking group is known to be involved.

## Timeline

### 2025-04-14 — Unauthorized Access Begins

The access continues until November 8, 2025.

### 2025-11-19 — Breach Reported

Coupang reports the breach to the authorities. Its first estimate is about 4,500 accounts. The report came later than the law requires.

### 2026-02-10 — Joint Investigation Results

The government confirms that 33.67 million accounts were exposed and names the signing key as the cause.

### 2026-06-11 — Fine Announced

The PIPC announces the fines and orders corrective steps.

### 2026-10-07 — Coupang Sues

Coupang files two lawsuits at the Seoul Administrative Court and asks for the fines to be suspended.

### 2026-11-05 — Breach Fine Stays in Force

The court refuses to suspend the 423.6 billion won fine, saying a financial loss could be repaid later. It does suspend the corrective orders until 30 days after the first ruling in the main case.

### 2026-11-06 — Tracking Fine Suspended

A different division of the court suspends the 201.1 billion won fine.

Neither decision settles whether the fines are lawful. As of December 24, 2026, searches found no ruling in the main cases.

## Remediation & Mitigation

The commission ordered Coupang to strengthen its security measures, notify affected nonmembers, and give its privacy officer a real role. Those orders are suspended for now.

For other companies, the case points to these steps:

- keep signing keys in a hardware or managed key service where no person can read or export them
- replace signing keys on a schedule, and at once when someone with access leaves
- check that each token matches a real login
- alert when a few addresses read very large numbers of accounts

People whose addresses were exposed should have shared entrance codes changed and be wary of messages that quote past orders.

**Correction, December 24, 2026.** An earlier version said the unauthorized access lasted about a year. The published timeline puts it at April to November 2025. The page also now covers the lawsuits and the court decisions.

## Sources & References

- [Personal Information Protection Commission: 개인정보위, 쿠팡 및 계열사의 개인정보 유출 및 침해 제재처분 의결](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=12171) — Personal Information Protection Commission, 2026-06-11
- [The Asia Business Daily: '3750만명 정보 유출' 쿠팡에 역대 최대 과징금…"조사방해 고발"](https://view.asiae.co.kr/article/2026061112433409244) — The Asia Business Daily, 2026-06-11
- [Newsis: 회원 가족·지인 434만명도 털렸다…쿠팡, 역대 최대 6200억원대 과징금 철퇴](https://www.newsis.com/view/NISX20260611_0003665194) — Newsis, 2026-06-11
- [Reuters: South Korea privacy regulator to fine Coupang $409 mln over data breach](https://www.tradingview.com/news/reuters.com%2C2026%3Anewsml_P8N41V085%3A0-south-korea-privacy-regulator-to-fine-coupang-409-mln-over-data-breach/) — Reuters, 2026-06-11
- [The Korea Times: Korean gov't confirms 33.67 mil. user records leaked in Coupang breach](https://www.koreatimes.co.kr/business/companies/20260210/korean-govt-confirms-3367-mil-user-records-leaked-in-coupang-breach) — The Korea Times, 2026-02-10
- [Korea Economic Institute of America: The Coupang Data Breach: A Timeline](https://keia.org/the-peninsula/the-coupang-data-breach-a-timeline/) — Korea Economic Institute of America, 2026-02-22
- [The Asia Business Daily: Coupang Sues Over 620 Billion Won in Fines for Data Leak, Other Violations](https://view.asiae.co.kr/en/article/2026100819215527755) — The Asia Business Daily, 2026-10-08
- [Aju Press: Court upholds record fine on Coupang over data breach](https://www.ajupress.com/view/20261106100839050) — Aju Press, 2026-11-06
- [The Law Times: 법원, 쿠팡 2,011억 개보위 과징금 집행정지 인용](https://www.lawtimes.co.kr/news/articleView.html?idxno=229009) — The Law Times, 2026-11-06
- [Segye Ilbo: 2차 피해 확인 안 됐는데…쿠팡 유출 과징금 4236억 유지](https://www.segye.com/newsView/20261120501325) — Segye Ilbo, 2026-11-20

---
eventId: "TP-2026-0532"
title: "CenterPoint Energy Customer Data Theft"
date: 2026-08-19
attackType: "Data Breach"
severity: high
sector: "Energy & Utilities"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "origin-energy-data-breach-2026"
  - "lg-energy-solution-cyberattack-2026"
  - "uk-power-generator-cyberattack-2026"
tags:
  - "centerpoint-energy"
  - "texas"
  - "electric-utility"
  - "gas-utility"
  - "customer-data"
  - "social-security-numbers"
  - "data-leak"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/0001130310/000110465926107560/tm2625326d1_8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/centerpoint-energy-confirms-customer-data-stolen-in-cyberattack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/texas-utility-centerpoint-energy-confirms-breach-after-hacker-leaks-data/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://finance.yahoo.com/technology/ai/articles/centerpoint-confirms-customer-exposed-data-204422103.html"
    publisher: "Houston Chronicle"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.click2houston.com/news/local/2026/10/14/more-than-1-million-texans-affected-by-centerpoint-data-breach-ag-report-shows/"
    publisher: "KPRC 2 Houston"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/centerpoint-energy-data-breach-impacts-1-million-texans/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-15"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://openclassactions.com/news/data-breaches/centerpoint-energy-data-breach-2026.php"
    publisher: "OpenClassActions"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "CenterPoint told the SEC that an unauthorized third party obtained personal information about some customers through an external-facing system."
  - techniqueId: "T1119"
    techniqueName: "Automated Collection"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "The person claiming the theft told BleepingComputer that records were pulled in bulk by running through customer IDs. CenterPoint has not confirmed this."
---

## Summary

CenterPoint Energy, a Houston-based electric and gas utility, confirmed on September 14, 2026 that someone had obtained personal information about some of its customers through an external-facing system. It learned of the theft from an online post by a person who claimed to have a set of its customer data. Electricity and gas delivery were not affected.

The company has not published a customer count of its own. In October, the Texas Attorney General's breach database listed 1,062,060 affected Texans. A later entry is reported to give 2,383,340 people in total, 970,891 of them in Texas. The exposed information includes names, addresses, Social Security number information, and driver's license numbers, according to reports on the state filing.

The person behind the post claimed 7.49 million records. That number is unverified. CenterPoint serves about 7 million metered customers in Indiana, Minnesota, Ohio, and Texas.

## Technical Analysis

CenterPoint has confirmed only that the data was obtained through an external-facing system. It has not named the system or described the weakness.

Two other accounts exist, and neither is confirmed:

- **The person claiming the theft** told BleepingComputer that the records came from a public CenterPoint API that did not limit the number of requests, and that they were collected by running through customer IDs.
- **Customers suing the company** point to its guest bill payment feature. The Houston Chronicle reports their allegation that the feature returned personal data once an account number was entered.

If either account is right, the weakness was in how a customer-facing service checked and limited lookups, and no break-in to the internal network would have been needed. No source cited here reports malware, encryption, or access to grid or gas control systems.

## Attack Chain

### Stage 1: Access Through an External-Facing System

An unauthorized party reached customer data through a system exposed to the internet. The Texas filing is reported to date the breach to August 19 to 22, 2026.

### Stage 2: Bulk Collection

Personal information on a portion of the company's customers was taken. The claimed method, automated lookups by customer ID, comes only from the person claiming the theft.

### Stage 3: Publication

SecurityWeek reports that a 2.5 GB archive was offered for download on a cybercrime forum on September 12. The poster also threatened to attack the company's main infrastructure next time. BleepingComputer's account mentions no ransom demand. It says the poster complained that the company had ignored their messages.

## Impact Assessment

| Figure | What it counts | Owner of the figure |
| --- | --- | --- |
| 1,062,060 | Texans affected | Texas Attorney General database, reported October 14 |
| 970,891 | Texans affected | Later Texas entry, published October 28, as reported by OpenClassActions |
| 2,383,340 | People affected in total | Same later entry |
| 7.49 million | Customer records | Unverified claim by the person who posted the data |
| About 3 million | Phone numbers in the leaked archive | SecurityWeek |

The two Texas figures come from separate entries, and no explanation was found for the lower second number. The state's database could not be read directly for this page, so the October 28 figures rest on a class-action news site that cites the entry by number. No later count was found as of December 25, 2026.

The poster claimed that the data held names, phone numbers, service and billing addresses, account numbers, billing amounts, and partial Social Security numbers. The Texas entry lists names, addresses, Social Security number information, and driver's license numbers. The wording does not settle whether full or partial Social Security numbers were exposed.

CenterPoint told investors that it did not think a material effect on its finances was reasonably likely, and that it expected cyber insurance to offset its costs.

Five customers filed proposed class actions in federal court in Houston in the week before the company confirmed the breach, the Houston Chronicle reported. OpenClassActions says later suits were consolidated into the first, filed on September 9. The claims are unproven.

## Attribution

No agency or security company has named a culprit. The person who spoke to BleepingComputer used a string of letters and numbers as an alias, and no source cited here ties it to a known group. CenterPoint said it had reported the matter to law enforcement. No arrest or charge was found as of December 25, 2026.

## Timeline

### 2026-08-19 — Reported Start of the Breach

The Texas filing, as reported by OpenClassActions, gives August 19 to 22 as the breach dates.

### 2026-09-09 — Discovery and First Lawsuit

The same filing gives this as the discovery date. The first proposed class action is filed on the same day.

### 2026-09-12 — Archive Offered on a Forum

A 2.5 GB archive said to hold CenterPoint data is posted for download.

### 2026-09-14 — Company Confirms the Theft

CenterPoint tells the Securities and Exchange Commission that customer information was obtained by an unauthorized party. It says it has notified law enforcement and certain regulators.

### 2026-10-14 — Texas Count Reported

Houston media report 1,062,060 affected Texans from the state database. The entry indicated that customers had not yet been notified. CenterPoint says it is still working out who should receive notices.

### 2026-10-28 — Higher Total Reported

A new Texas entry is reported to list 2,383,340 people in total and to say that affected people were notified by mail.

## Remediation & Mitigation

CenterPoint said it activated its incident response plan, brought in outside experts, and took steps to protect its systems further. It has not described those steps. OpenClassActions reports that the company told Texas it notified people by US mail, and that neither the state entry nor the SEC filing says whether the letters offer credit monitoring.

Customers can take these precautions:

- Place a free credit freeze with the three US credit bureaus, since Social Security and driver's license data may be involved.
- Distrust calls, texts, and emails about unpaid bills, shutoffs, or refunds, even when they quote a correct address or account number.
- Reach CenterPoint only through the number on a bill or its official website.

Utilities and other companies with public customer portals can take these general steps:

- Require proof of identity before a guest payment or account lookup page returns any personal detail, and return only what the payment needs.
- Check authorization on every record request at the server, and use identifiers that cannot be guessed in sequence.
- Limit request rates per client and alert on long runs of lookups across many accounts.
- Keep Social Security and driver's license numbers out of systems that serve public pages.
- Give outside reporters a monitored channel, and review messages about exposed data quickly.

## Sources & References

- [U.S. Securities and Exchange Commission: CenterPoint Energy Form 8-K](https://www.sec.gov/Archives/edgar/data/0001130310/000110465926107560/tm2625326d1_8k.htm) — U.S. Securities and Exchange Commission, 2026-09-14
- [BleepingComputer: CenterPoint Energy confirms customer data stolen in cyberattack](https://bleepingcomputer.com/news/security/centerpoint-energy-confirms-customer-data-stolen-in-cyberattack) — BleepingComputer, 2026-09-15
- [SecurityWeek: Texas Utility CenterPoint Energy Confirms Breach After Hacker Leaks Data](https://www.securityweek.com/texas-utility-centerpoint-energy-confirms-breach-after-hacker-leaks-data/) — SecurityWeek, 2026-09-15
- [Houston Chronicle: CenterPoint confirms customer info exposed in data breach amid class action lawsuits](https://finance.yahoo.com/technology/ai/articles/centerpoint-confirms-customer-exposed-data-204422103.html) — Houston Chronicle, 2026-09-15
- [KPRC 2 Houston: More than 1 million Texans affected by CenterPoint data breach, AG report shows](https://www.click2houston.com/news/local/2026/10/14/more-than-1-million-texans-affected-by-centerpoint-data-breach-ag-report-shows/) — KPRC 2 Houston, 2026-10-14
- [SecurityWeek: CenterPoint Energy Data Breach Impacts 1 Million Texans](https://www.securityweek.com/centerpoint-energy-data-breach-impacts-1-million-texans/) — SecurityWeek, 2026-10-15
- [OpenClassActions: CenterPoint Energy Data Breach Hits 2.38 Million People](https://openclassactions.com/news/data-breaches/centerpoint-energy-data-breach-2026.php) — OpenClassActions, 2026-12-17

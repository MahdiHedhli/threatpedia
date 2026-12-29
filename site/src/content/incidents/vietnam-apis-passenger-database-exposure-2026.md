---
eventId: "TP-2026-0467"
title: "Vietnam-Linked Passenger Information Database Exposure (June 2026)"
date: 2026-06-03
attackType: "Data Exposure"
severity: "high"
sector: "Transportation"
geography: "Vietnam"
threatActor: "None identified"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "vietnam"
  - "aviation"
  - "advance-passenger-information"
  - "passport-data"
  - "data-exposure"
  - "misconfiguration"
  - "default-credentials"
  - "elasticsearch"
sources:
  - url: "https://kinryu.sh/reports/vietnam-apis-exposure/"
    publisher: "Kinryū Labs"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/220-million-traveler-records-exposed-in-vietnam-linked-apis-leak/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securityaffairs.com/198671/data-breach/massive-vietnam-linked-apis-database-exposes-passport-and-flight-data.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://luatkhoa.com/2026/09/vietjet-vietnam-airlines-va-nhieu-hang-khac-lo-220-trieu-ban-ghi-hanh-khach-khong-ai-len-tieng/"
    publisher: "Luật Khoa"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://en.nocutnews.co.kr/news/6595426"
    publisher: "NOCUTNEWS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://english.luatvietnam.vn/decree-no-27-2011-nd-cp-dated-april-09-2011-of-the-government-on-supplying-development-handling-usage-of-passengers-information-before-entering-i-60854-doc1.html"
    publisher: "LuatVietnam"
    publisherType: vendor
    reliability: R2
    publicationDate: "2011-04-09"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078.001"
    techniqueName: "Default Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Kinryū Labs found that the database accepted factory-default credentials, which is the weakness this technique uses. No malicious use of it has been shown."
---

## Summary

A database holding more than 220 million airline passenger and crew records was left exposed on the internet. Kinryū Labs, a security research group, found it on June 3, 2026, and reported it the same day. Access was closed within days. The records cover flights from January 2017 to April 2026 and include passport details.

**No theft has been shown.** The researchers found no copy for sale, no ransom note, and no sign of tampering. They also had no server logs, so they could not rule out that someone else had copied the data.

**Nobody has claimed the database.** Kinryū Labs judged, with moderate confidence, that it was a live Vietnamese system and not a copy held by someone else. It could not confirm which organization ran it. No official Vietnamese statement was found in searches on December 25, 2026.

**The figure counts records, not people.** Each entry describes one person on one flight, so frequent travelers appear many times. The number of individuals has not been published.

## Technical Analysis

**What the system appears to be.** Advance passenger information is identity and flight data that airlines send to border authorities. A Vietnamese government decree of 2011 required airlines flying into the country to supply it for passengers and crew. The fields listed in that decree, such as name, date of birth, nationality, and travel document number, closely match those in the exposed database. That similarity fits the researchers' reading but does not identify the operator. The legal database that carries the decree does not show freely whether it is still in force.

**What was exposed.** Kinryū Labs counted these entries:

| Type | Records |
|---|---|
| Passengers | 210,318,069 |
| Crew | 10,465,631 |
| Total | 220,783,700 |

The records mention 1,008 airlines. VietJet Air and Vietnam Airlines had the most entries. Foreign carriers and transit passengers were also included.

**Why it was exposed.** BleepingComputer describes two errors that worked together. Direct requests from the internet were refused, but another route still led to the database, which accepted factory-default credentials. The refusal could have made the system look protected to anyone who tested only the direct route.

**How long it was exposed.** This is not settled. Kinryū Labs says the system had been reachable for well over three years. A public scanning service first recorded the host in October 2022. However, BleepingComputer reports that the researchers could not tell when the passenger data itself first became retrievable. The first scan date is therefore not a confirmed start date for the exposure.

**How the data was checked.** The researchers compared records with their own past trips to Vietnam.

## Attack Chain

No attack is known. The stages below describe the exposure and how it ended.

### Stage 1: Exposure

A database with passenger and crew records was reachable through a second route and had kept its default credentials. The start date is unknown.

### Stage 2: Discovery

Kinryū Labs found the system on June 3, 2026, while surveying exposed databases for research on ransomware.

### Stage 3: Reporting and Closure

The researchers alerted Vietnamese authorities, national computer emergency response teams, data protection bodies, and airlines. Singapore Airlines' security team helped to coordinate. Access was closed several days later.

## Impact Assessment

**Data at risk.** According to the researchers, a record could link the following details:

- Name, date of birth, sex, and nationality
- Passport or travel document number, issuing country, and expiration date
- Flight number, date, airline, and airports
- Seat and baggage reference

**Who could be affected.** Anyone who flew to, from, or through Vietnam in the period may have a record, as may airline crew. Having a record does not mean that the person's data was taken.

**South Korea.** NOCUTNEWS reported on October 22 that 24,803,512 records involved five South Korean airlines, citing a count by the newspaper Hankyoreh. South Korea's Personal Information Protection Commission said it had asked the Vietnamese government to verify the facts. It also said there was no confirmed indication of a leak at that point.

**Airlines' own systems.** The researchers found no evidence that the listed airlines ran the database or that their networks were breached.

**Possible misuse.** If someone did copy the data, travel histories and passport numbers could support identity fraud or convincing scam messages. They could also show where a person had traveled. This is a general risk, and no such case has been reported.

## Attribution

There is no known attacker. The open question is who was responsible for the system.

The host used network addresses assigned to the Vietnamese telecom company Viettel in Hanoi. An address assignment shows which provider supplied the connection. It does not show who owned or ran the database, and neither Kinryū Labs nor BleepingComputer could confirm that.

Vietnam's national response team, VNCERT, had not replied to the researchers by September 9. The magazine Luật Khoa contacted the civil aviation authority and the immigration department on September 16 and had no answer when it published three days later. It also could not reach Viettel.

## Timeline

### 2017-01-07 — Earliest Flight in the Data

The oldest record found by the researchers dates from this day.

### 2022-09-15 — Passenger Data Store Created

The part of the database that holds passenger records is created. An internet scanning service first records the host the next month.

### 2026-04-30 — Latest Flight in the Data

The newest record found by the researchers dates from this day.

### 2026-06-03 — Discovery and First Reports

Kinryū Labs finds the database and begins to notify authorities and airlines.

### 2026-06-08 — Closure Reported

The researchers say access was fixed on this date, according to BleepingComputer. Singapore Airlines tells them that steps have been taken to contain the issue. NOCUTNEWS gives June 7 as the date when outside access was blocked.

### 2026-09-08 — Public Disclosure

BleepingComputer publishes the findings. Kinryū Labs' own report is dated September 9.

### 2026-10-22 — South Korea Seeks Answers

The country's privacy commission is reported to have asked Vietnam's government to verify the facts.

## Remediation & Mitigation

**For operators of databases with personal data:**

- **Change default credentials** before a system is connected to any network. Kinryū Labs lists this first among its recommendations.
- **Restrict access to trusted networks.** Check every route to the system, including cloud services and proxies, and not only its public address.
- **Assume that scanners will find it.** A public scanning service had recorded this host years before the researchers reported it.
- **Know what you store.** Keep an inventory of systems with sensitive data and of the people who can reach them.
- **Keep access logs** in a separate place. Without them, an owner cannot tell whether exposed data was copied (general advice).
- **Limit retention.** Nine years of records in one place makes any mistake larger (general advice).

**For travelers:**

- No public service to check for a record was found, and no notice to travelers has been reported.
- Be careful with messages that quote a past flight or passport details, and contact the airline through its own website or app.
- Ask your own passport authority before replacing a passport. An exposure alone does not show that a document has been misused.

## Sources & References

- [Kinryū Labs: 220 Million Traveller Records: A Vietnam-Linked Passenger Database Left Exposed](https://kinryu.sh/reports/vietnam-apis-exposure/) — Kinryū Labs, 2026-09-09
- [BleepingComputer: 220 million traveler records exposed in Vietnam-linked APIS leak](https://www.bleepingcomputer.com/news/security/220-million-traveler-records-exposed-in-vietnam-linked-apis-leak/) — BleepingComputer, 2026-09-08
- [Security Affairs: Massive Vietnam-Linked APIS Database Exposes Passport and Flight Data](https://securityaffairs.com/198671/data-breach/massive-vietnam-linked-apis-database-exposes-passport-and-flight-data.html) — Security Affairs, 2026-09-08
- [Luật Khoa: Vietjet, Vietnam Airlines và nhiều hãng khác lộ 220 triệu bản ghi hành khách: Không ai lên tiếng](https://luatkhoa.com/2026/09/vietjet-vietnam-airlines-va-nhieu-hang-khac-lo-220-trieu-ban-ghi-hanh-khach-khong-ai-len-tieng/) — Luật Khoa, 2026-09-19
- [NOCUTNEWS: From passport numbers to seats…Signs of travel records exposed in Vietnam](https://en.nocutnews.co.kr/news/6595426) — NOCUTNEWS, 2026-10-22
- [LuatVietnam: Decree No. 27/2011/ND-CP dated April 09, 2011 of the Government on supplying, development, handling, usage of passengers information before entering into the border gate of Vietnam by air traffic](https://english.luatvietnam.vn/decree-no-27-2011-nd-cp-dated-april-09-2011-of-the-government-on-supplying-development-handling-usage-of-passengers-information-before-entering-i-60854-doc1.html) — LuatVietnam, 2011-04-09

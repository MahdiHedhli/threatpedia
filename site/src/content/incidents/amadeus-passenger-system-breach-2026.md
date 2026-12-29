---
eventId: "TP-2026-0480"
title: "Amadeus Passenger System Breach Affecting Airlines"
date: 2026-10-01
attackType: "Third-party data breach"
severity: high
sector: "Aviation and Travel"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "changi-airport-group-data-breach-2026"
  - "manchester-airports-group-data-breach-2026"
tags:
  - "data-breach"
  - "amadeus"
  - "airlines"
  - "third-party-risk"
  - "passenger-data"
  - "booking-references"
  - "passport-numbers"
  - "japan-airlines"
  - "cathay-pacific"
  - "singapore-airlines"
sources:
  - url: "https://amadeus.com/en/industry-messaging/amadeus-statement-oct"
    publisher: "Amadeus"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cathaypacific.com/cx/en_US/latest-news/security-and-operational-changes/personal-data-security.html"
    publisher: "Cathay Pacific"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jal.co.jp/en-jp/news/general/2026/other/261028.html"
    publisher: "Japan Airlines"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ana.co.jp/en/us/special-notice/001615.html?p1=top&p2=en&p3=global"
    publisher: "All Nippon Airways"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/japan-airlines-suffers-third-party-data-breach-exposing-passenger-info/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://australianaviation.com.au/2026/11/qantas-customer-data-possibly-exposed-in-amadeus-hack/"
    publisher: "Australian Aviation"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thestar.com.my/business/business-news/2026/11/04/singapore-airlines-says-46000-booking-records-affected-by-amadeus-breach"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/asian-airlines-announce-data-breach-it-provider-incident"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nordiskpost.com/2026/11/09/sas-data-breach-amadeus-350000-travellers/"
    publisher: "Nordisk Post"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.aviacionline.com/english/commercial-aviation/europe/finnair-confirms-amadeus-data-breach-exposed-around-116-000-of-its-bookings_a6af1fc0f4622b038fccd9ad0"
    publisher: "Aviacionline"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.thaiairways.com/en-gb/content/news-and-announcements/amadeus-reports-unauthorized-access-to-thai-passenger-data/"
    publisher: "Thai Airways"
    publisherType: community
    reliability: R1
    publicationDate: "2026-11-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://migflug.com/afterburner/airbaltic-data-breach-618000-bookings-external-it-provider-2026/"
    publisher: "MiGFlug"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Cathay Pacific says an unauthorized party used login credentials assigned to an Amadeus system account, and ANA says compromised credentials were revoked. Amadeus's public statement describes a vulnerability instead."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Several airlines report that booking records held in Amadeus's passenger service system were accessed."
---

## Summary

Someone had unauthorized access to airline booking records at Amadeus, a Spanish travel technology company, for about three years. Japan Airlines gives the period as August 10, 2023, to September 23, 2026, and Thai Airways gives the same dates. All Nippon Airways (ANA) says the affected customers booked between those two dates.

Amadeus runs reservation and ticketing systems for many airlines, so one intrusion exposed passengers of several carriers at once. Most affected bookings showed the passenger's name, booking reference and flight details. **A smaller group also had contact details or passport numbers exposed.** The airlines and Amadeus say there is no evidence that payment card data was accessed.

Amadeus has not published a total or a full list of airlines. The attacker is unknown. Singapore Airlines and Qantas say their own systems were not breached.

## Technical Analysis

### Two accounts of the cause

Amadeus and its customers describe the cause differently.

- **Amadeus** says it became aware of a vulnerability in a travel booking display environment, which made certain booking data accessible. It has fixed the flaw and added monitoring.
- **Cathay Pacific** says Amadeus told it that an unauthorized party used login credentials assigned to Amadeus's own system account. The response included a password reset.
- **ANA** also refers to compromised credentials, which have been revoked.

Both could be true, for example if a flaw exposed the credentials or let them be misused. No source reviewed explains how the two fit together.

### The system

The airlines call it the Amadeus passenger service system. Japan Airlines uses it for reservations, ticketing and check-in. Amadeus says it has seen no sign that the flaw was used for ransomware.

### Not every airline breach is part of this one

airBaltic reported a separate exposure of about 618,000 bookings in November 2026. It did not name its supplier, and the bookings it listed run into November, after the Amadeus access ended. No source reviewed links the two, so it is not counted here.

## Attack Chain

### Stage 1: Access

An unauthorized party reached booking data at Amadeus. The first traces date from August 10, 2023. The method is described in two ways, as set out above.

### Stage 2: Viewing booking records

The party could see reservation data of several airlines until September 23, 2026. Singapore Airlines says that no bookings were changed.

### Stage 3: Containment

Qantas says Amadeus told it that the issue was contained in September. No ransom demand or publication of the data was reported in the sources reviewed. Amadeus declined to tell The Record whether the attackers had contacted it.

## Impact Assessment

### Numbers by airline

The figures below cannot be added up. Some airlines count customers, while others count bookings or records, and one booking can cover several people.

| Airline | Reported as affected | Of these, with extra details |
| --- | --- | --- |
| SAS | 350,164 travelers | None identified by SAS so far |
| Finnair | About 116,000 bookings | About 750 reviewed |
| Japan Airlines and Japan Transocean Air | About 92,000 customers | About 2,000 |
| Thai Airways | About 60,529 records | About 376 (may be in addition to the total) |
| Cathay Pacific | About 53,000 bookings | A smaller group, number not given |
| Singapore Airlines | About 46,000 records | About 620 |
| ANA | About 37,800 customers | About 1,700 |

Korean Air, Asiana Airlines, Malaysia Airlines and Norwegian also reported being affected, as did the Norwegian travel agency Berg-Hansen. Qantas said on November 2 that it was still working out the effect on its bookings.

### Kinds of data

- **Most bookings:** name, booking reference, flight date, route and travel class
- **The smaller group:** email address, phone number, passport number, nationality, frequent flyer number, ticket number and seat number. The exact list differs by airline.

Japan Airlines, ANA and Finnair say that no card numbers or passwords were involved. Japan Airlines said it had no evidence that customer data had been misused.

### Why a booking reference matters

On many airline websites, a booking reference and a surname are enough to open a reservation. Singapore Airlines asked affected customers with upcoming trips to change their booking reference as a precaution. Finnair issued new codes for the reviewed bookings that were still active. Real trip details also make a fake message from an airline more believable.

## Attribution

No group or country has been named by Amadeus or by any airline whose statement was reviewed. Searches up to December 25, 2026, found no public claim of responsibility, arrest or official attribution.

## Timeline

### 2023-08-10 — Earliest Traces

Japan Airlines and Thai Airways later give this as the start of the unauthorized access.

### 2026-09-23 — Access Ends

Japan Airlines and Thai Airways give this as the last date. Norway's National Security Authority says the flaw was closed on the same day, according to Nordisk Post.

### 2026-10-01 — Amadeus Statement

Amadeus says it found a vulnerability in a booking display environment. BleepingComputer gives this date; the statement itself says only October 2026.

### 2026-10-23 — Japan Airlines Informed

Amadeus tells Japan Airlines and Japan Transocean Air about the access.

### 2026-10-28 — Cathay Pacific Informed

Amadeus notifies Cathay Pacific and gives more details the next day.

### 2026-10-30 — Cathay Pacific and ANA Publish Figures

Cathay Pacific reports about 53,000 bookings, and ANA about 37,800 customers.

### 2026-11-04 — Singapore Airlines Figure Reported

Reuters reports about 46,000 affected records.

### 2026-11-06 — Norwegian Security Agency Speaks Out

Norway's National Security Authority announces the incident in the country.

### 2026-11-09 — SAS, Finnair and Thai Airways

Reports give 350,164 affected travelers for SAS and about 116,000 bookings for Finnair. SAS has notified Sweden's data protection authority. Thai Airways reports about 60,529 records.

## Remediation & Mitigation

### For passengers

- Be careful with emails, calls, websites and social media ads that claim to come from an airline, even when they show your correct flight. Japan Airlines and ANA both give this warning.
- Contact the airline through its app or website, not through a link in a message.
- If you have a trip coming up, ask the airline whether you need a new booking reference.
- Do not post boarding passes or booking references online.
- If your airline says that your passport number was exposed, ask your passport authority what it advises.

### For airlines and other customers of shared systems

These are general steps, not findings from the investigation.

- Ask the supplier which of its own accounts can read your data, and how their use is logged.
- Agree on how quickly you must be told about an incident. Japan Airlines was told a month after the access ended.
- Look for unusual reading of old bookings, not only for changes to them.
- Keep contact and passport details only as long as they are needed.

## Sources & References

- [Amadeus: Amadeus Data and Vulnerability Statement](https://amadeus.com/en/industry-messaging/amadeus-statement-oct) — Amadeus, 2026-10-01
- [Cathay Pacific: Personal data security incident involving a third-party service provider](https://www.cathaypacific.com/cx/en_US/latest-news/security-and-operational-changes/personal-data-security.html) — Cathay Pacific, 2026-10-30
- [Japan Airlines: Regarding Unauthorized Access to Amadeus Passenger Service System and Our Response](https://www.jal.co.jp/en-jp/news/general/2026/other/261028.html) — Japan Airlines, 2026-11-20
- [All Nippon Airways: Regarding Unauthorized Access to Passenger Service System Provided by Amadeus](https://www.ana.co.jp/en/us/special-notice/001615.html?p1=top&p2=en&p3=global) — All Nippon Airways, 2026-10-30
- [BleepingComputer: Japan Airlines suffers third-party data breach exposing passenger info](https://www.bleepingcomputer.com/news/security/japan-airlines-suffers-third-party-data-breach-exposing-passenger-info/) — BleepingComputer, 2026-10-29
- [Australian Aviation: Qantas customer data possibly exposed in Amadeus hack](https://australianaviation.com.au/2026/11/qantas-customer-data-possibly-exposed-in-amadeus-hack/) — Australian Aviation, 2026-11-02
- [Reuters: Singapore Airlines says 46,000 booking records affected by Amadeus breach](https://www.thestar.com.my/business/business-news/2026/11/04/singapore-airlines-says-46000-booking-records-affected-by-amadeus-breach) — Reuters, 2026-11-04
- [The Record: More Asian airlines announce data breaches after attack on Spanish IT provider Amadeus](https://therecord.media/asian-airlines-announce-data-breach-it-provider-incident) — The Record, 2026-11-04
- [Nordisk Post: SAS data breach at Amadeus affects 350,000 travellers](https://www.nordiskpost.com/2026/11/09/sas-data-breach-amadeus-350000-travellers/) — Nordisk Post, 2026-11-09
- [Aviacionline: Finnair confirms Amadeus data breach exposed around 116,000 of its bookings](https://www.aviacionline.com/english/commercial-aviation/europe/finnair-confirms-amadeus-data-breach-exposed-around-116-000-of-its-bookings_a6af1fc0f4622b038fccd9ad0) — Aviacionline, 2026-11-09
- [Thai Airways: Amadeus Reports Unauthorized Access to THAI Passenger Data](https://www.thaiairways.com/en-gb/content/news-and-announcements/amadeus-reports-unauthorized-access-to-thai-passenger-data/) — Thai Airways, 2026-11-09
- [MiGFlug: airBaltic Data Breach: 618,000 Bookings Exposed at an IT Supplier](https://migflug.com/afterburner/airbaltic-data-breach-618000-bookings-external-it-provider-2026/) — MiGFlug, 2026-11-17

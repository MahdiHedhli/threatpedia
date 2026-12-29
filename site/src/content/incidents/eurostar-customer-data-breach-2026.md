---
eventId: "TP-2026-0572"
title: "Eurostar Customer Data Exposed Through a Supplier's Application"
date: 2026-12-17
attackType: "Data Breach / Third-Party Compromise"
severity: medium
sector: "Transportation"
geography: "United Kingdom, France, Belgium, Netherlands, Germany"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "ryanair-apexx-payment-data-breach-2026"
tags:
  - "eurostar"
  - "data-breach"
  - "third-party-breach"
  - "rail"
  - "travel"
  - "booking-data"
  - "phishing-risk"
sources:
  - url: "https://press.eurostar.com/information-on-data-security-incident/?lang=eng&amp=&country=UK"
    publisher: "Eurostar"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/eurostar-cyberattack-europe-trains"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/european-railway-operator-eurostar-discloses-data-breach"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://frenchbreaches.com/en/alertes/eurostar-cyberattack-traveler-data-leak-mxvu0jwi0nmwai30"
    publisher: "FrenchBreaches"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bluewin.ch/fr/infos/monde/eurostar-des-donn-es-de-voyageurs-menac-es-apr-s-une-cyberattaque-li.3721346"
    publisher: "Keystone-ATS via Bluewin"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nos.nl/artikel/2644846-eurostar-getroffen-door-cyberaanval-omvang-databuit-nog-onbekend"
    publisher: "NOS"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thecyberexpress.com/eurostar-data-breach-exposes-traveller-booking/"
    publisher: "The Cyber Express"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://nltimes.nl/2026/12/24/eurostar-mistakenly-tells-1800-passengers-bookings-canceled"
    publisher: "NL Times"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Eurostar reported unauthorized activity on December 17, 2026, in a supplier's application that held customer and booking details. It has not said how the application was reached or confirmed that data was copied."
---

## Summary

Eurostar, the cross-Channel and European high-speed rail operator, says a data security incident on December 17, 2026, involved an application run by one of its suppliers. Customers' names, email addresses, and booking details may have been exposed. Eurostar published a statement on December 19 and says it has informed everyone affected.

**Payment, passport, and password data are not affected,** according to Eurostar.

**No total has been published.** Eurostar told BleepingComputer that it could not give the number of affected customers while its investigation continues. No figure from Eurostar was found in searches on December 25, 2026.

**The supplier and the attacker are unnamed.** Eurostar has not identified either one, and no group had claimed the attack when BleepingComputer reported on December 21.

## Technical Analysis

**What was reached.** The Record reports that Eurostar found unauthorized activity in an outside provider's application, which its operational teams use. The sources reviewed do not say that Eurostar's own booking site, mobile app, or train systems were entered.

**What may have been exposed.** Eurostar's public statement lists only what was not affected. The list below comes from its notice to passengers, as reported by The Record and by FrenchBreaches, which says it saw the notice.

| Data | Who it concerns |
|---|---|
| Name and email address | Affected customers |
| Travel dates, route, booking reference, and seat | Affected customers, for December bookings |
| Phone number, date of birth, and travel assistance requests | Some customers only |
| Payment, passport, and password data | Not affected, Eurostar says |

Assistance requests can hint at a disability or a health need. Eurostar says no specific health information was involved.

**Whether data was copied.** Reports differ in their wording. The headline from the Dutch broadcaster NOS refers to a data haul of unknown size, while FrenchBreaches says that removal of the data has not been established. Eurostar's public statement says neither.

**How it happened.** The cause is not public. No source reviewed describes a software flaw, stolen credentials, or malware.

## Attack Chain

### Stage 1: Access to the Supplier's Application

Someone gained unauthorized access to an application that a supplier provides to Eurostar. The method is unknown.

### Stage 2: Exposure of Customer Records

The application held contact and booking details that may have been viewed or copied.

### Stage 3: Containment

Eurostar says it acted at once to contain the incident, opened an investigation, and informed affected customers.

## Impact Assessment

**Customers.** The main risk is targeted fraud. A message that quotes a real route, date, seat, and booking reference looks genuine, and the breach came just before the Christmas travel peak. No source reviewed reports confirmed misuse of the data.

**Scale.** Unknown. Eurostar has not said how many people are affected or in which countries they live. The Record, BleepingComputer, NOS, and The Cyber Express all report that no number was given.

**Rail service.** No source reviewed reports that trains were disrupted by this incident.

**Mistaken cancellation emails.** On December 24, Eurostar wrongly told about 1,800 passengers that their bookings had been canceled. That figure is Eurostar's own, reported by NL Times. It counts the faulty emails, not victims of the breach. Eurostar blamed a technical issue and declined to say whether it was connected to the December 17 incident. No link has been shown.

**Not the Eurail breach.** Eurail, which sells rail passes, is a different company. BleepingComputer reports that its own breach, disclosed in April 2026, affected more than 300,000 people. That number does not apply to Eurostar.

## Attribution

No attacker has been named. BleepingComputer reported on December 21 that no extortion or ransomware group had claimed responsibility and that Eurostar had not blamed anyone. The FrenchBreaches page, last updated on December 21, does not mention the data being offered for sale.

Several travel companies reported breaches in December 2026, including airlines whose data was exposed through the payment provider APEXX. The Record says there is no confirmed connection between them and Eurostar's.

## Timeline

### 2026-12-17 — Incident at the Supplier's Application

Eurostar detects unauthorized activity and says it takes steps to contain it.

### 2026-12-19 — Public Statement

Eurostar confirms the incident and rules out payment, passport, and password data.

### 2026-12-20 — Notice to Passengers Reported

FrenchBreaches describes the notice sent to customers. Eurostar also confirms the incident to AFP and says it cannot give a number.

### 2026-12-21 — Total Withheld

Eurostar tells BleepingComputer that the investigation is still under way and that it cannot share the number of customers or details of the data taken.

### 2026-12-24 — Mistaken Cancellation Emails

About 1,800 passengers receive false cancellation notices, which Eurostar puts down to a technical issue.

## Remediation & Mitigation

Eurostar's advice to customers:

- Be wary of unexpected emails, texts, or calls about a journey, or any that ask you to confirm payment details, passwords, or personal information.
- If a message looks suspicious, leave its links and attachments alone.
- Check a booking only by going directly to the official Eurostar website or app.
- If you responded to a fraudulent request, contact your bank or the service concerned promptly and report the message.

General guidance for travelers: a correct booking reference or seat number does not prove that a message is from Eurostar. If an email says your trip is canceled, check the booking yourself before paying for a new ticket or claiming a refund.

General guidance for transport operators:

- List the supplier applications that hold passenger data, including tools used only by operations staff.
- Send each supplier only the fields it needs. Dates of birth and assistance requests deserve separate treatment.
- Set short retention periods for past journeys.
- Agree in advance on how quickly a supplier must report an incident and share access logs.
- Ask for proof beyond a booking reference before changing or refunding a trip.

## Sources & References

- [Eurostar: Information on data security incident](https://press.eurostar.com/information-on-data-security-incident/?lang=eng&amp=&country=UK) — Eurostar, 2026-12-19
- [The Record: Rail operator Eurostar discloses data breach involving third-party software provider](https://therecord.media/eurostar-cyberattack-europe-trains) — The Record, 2026-12-21
- [BleepingComputer: European railway operator Eurostar discloses data breach](https://www.bleepingcomputer.com/news/security/european-railway-operator-eurostar-discloses-data-breach) — BleepingComputer, 2026-12-21
- [FrenchBreaches: Cyberattack: Eurostar alerts travelers after potential data leak](https://frenchbreaches.com/en/alertes/eurostar-cyberattack-traveler-data-leak-mxvu0jwi0nmwai30) — FrenchBreaches, 2026-12-20
- [Keystone-ATS via Bluewin: Des données de voyageurs menacées après une cyberattaque](https://www.bluewin.ch/fr/infos/monde/eurostar-des-donn-es-de-voyageurs-menac-es-apr-s-une-cyberattaque-li.3721346) — Keystone-ATS via Bluewin, 2026-12-20
- [NOS: Eurostar getroffen door cyberaanval, omvang databuit nog onbekend](https://nos.nl/artikel/2644846-eurostar-getroffen-door-cyberaanval-omvang-databuit-nog-onbekend) — NOS, 2026-12-21
- [The Cyber Express: Hackers Hit Eurostar Supplier Days Before Christmas, Exposing Passenger Bookings](https://thecyberexpress.com/eurostar-data-breach-exposes-traveller-booking/) — The Cyber Express, 2026-12-22
- [NL Times: Eurostar mistakenly tells 1,800 passengers their bookings are canceled](https://nltimes.nl/2026/12/24/eurostar-mistakenly-tells-1800-passengers-bookings-canceled) — NL Times, 2026-12-24

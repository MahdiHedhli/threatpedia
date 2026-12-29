---
eventId: TP-2026-0566
title: "Ryanair Passenger Data Exposed in APEXX Payment Provider Breach"
date: 2026-12-03
attackType: Data Breach / Third-Party Compromise
severity: medium
sector: Transportation / Airlines
geography: Ireland, United Kingdom, Europe
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "ryanair"
  - "apexx"
  - "jet2"
  - "virgin-atlantic"
  - "data-breach"
  - "third-party-breach"
  - "payment-orchestration"
  - "airlines"
sources:
  - url: "https://apexx.global/our-story/"
    publisher: "APEXX Global"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.irishtimes.com/business/2026/12/11/personal-details-of-half-a-million-ryanair-passengers-compromised-in-data-breach/"
    publisher: "The Irish Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.irishnews.com/news/ireland/ryanair-and-jet2-hit-by-data-breach-involving-575000-passengers-HEIFBNALB5LPRA3EMJCBQLBHBQ/"
    publisher: "The Irish News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-12"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/five-european-airlines-disclose-customer-data-breaches/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-payment-orchestration-concentration-apexx/"
    publisher: "Cloud Security Alliance"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://travelgossip.co.uk/latestnews/jet2-virgin-atlantic-and-ryanair-caught-up-in-data-breach-exoticca-also-confirms-data-incident/"
    publisher: "Travel Gossip"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/breaches/ryanair-apexx-data-breach-500000-passengers/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Ryanair's notice to passengers, reported by BleepingComputer, says an unauthorized third party accessed APEXX's database on or around December 3, 2026. How the party reached it is not public."
---

## Summary

Ryanair said on December 11, 2026 that the names, contact details, and booking reference numbers of about 500,000 passengers were exposed in a breach at APEXX, an outside payment provider. The airline says no payment information of its passengers was affected and its own systems were not touched.

Ryanair's notice to passengers, reported by BleepingComputer, says an unauthorized party accessed APEXX's database on or around December 3. APEXX, a London-based company that routes payments for merchants, confirmed a security incident in part of its systems and says it was quickly contained. It has not said how the intruder got in or how many merchants are affected.

Two more airlines reported exposure through APEXX. Jet2 put its number at about 75,000 customers, including 23 whose payment details were accessed. Virgin Atlantic reported about 100. No group had claimed the attack in the sources reviewed.

## Technical Analysis

APEXX runs a payment orchestration platform. Such a service sits between a merchant and many banks and payment methods and chooses a route for each transaction. To do that it can receive customer and booking details along with the payment itself.

The breach was in a database at APEXX, according to Ryanair's notice. The cause is not public. No source reviewed describes malware, a software flaw, or stolen credentials.

The outcome differed between merchants. Ryanair says no payment information was involved. Jet2 says payment details of 23 customers were accessed, without saying in the coverage reviewed which details those were. Virgin Atlantic says no payment data was compromised.

A booking reference deserves care because, together with a surname, it often opens a reservation on an airline's website. Ryanair reacted to that risk by closing some online functions for affected bookings.

## Attack Chain

### Stage 1: Access to APEXX

An unauthorized party entered part of APEXX's systems. The method is not public.

### Stage 2: Access to customer records

The party reached a database holding details of airline customers on or around December 3, 2026.

### Stage 3: Containment and notices

APEXX says it contained the incident and that independent specialists confirmed this. The airlines then told customers and regulators.

## Impact Assessment

| Airline | People affected | Payment data | Source of the figure |
|---|---|---|---|
| Ryanair | About 500,000 passengers | None, the airline says | Ryanair, December 11, 2026 |
| Jet2 | About 75,000 customers | 23 customers | Jet2, reported December 12, 2026 |
| Virgin Atlantic | About 100 customers | None, the airline says | Virgin Atlantic, reported December 12, 2026 |

The often-quoted total of 575,000 adds the airlines' own round numbers. It is not an APEXX figure and covers only merchants that have spoken publicly. TUI also uses APEXX and had not said whether it was affected, Travel Gossip reported. BreachNews, citing Reuters, lists ASOS as another client and reports no specific impact there.

**Passengers.** The exposed details suit fake messages about a flight change, refund, or failed payment. No source reviewed reports misuse of the data.

**Ryanair operations.** The airline disabled online changes to names, flight dates, times, and routes on affected bookings. Those passengers must contact customer service. Bags and seats can still be added online. APEXX will not process Ryanair payments until the incident is resolved.

**Separate incidents.** Wizz Air and LOT Polish Airlines disclosed breaches within the same few days. Wizz Air says its incident is not linked to APEXX, BreachNews reported. LOT's parent company said its breach, at a claims-handling provider, was unrelated to the others, according to SecurityWeek.

## Attribution

No attacker has been named. BreachNews found no public claim from an extortion group when it published on December 11, 2026. SecurityWeek wrote on December 14 that it was unclear who was responsible, and no source reviewed reports a later claim.

## Timeline

### 2026-12-03 — Database accessed

Ryanair's notice gives this as the approximate date.

### 2026-12-11 — Ryanair goes public

The airline discloses the breach, begins to notify passengers, and reports it to Ireland's Data Protection Commission. APEXX confirms an incident.

### 2026-12-12 — Jet2 and Virgin Atlantic figures reported

Jet2 says it has contacted the 23 customers whose payment details were accessed and has told the UK's data protection regulator.

### 2026-12-14 — Scope still open

The Cloud Security Alliance notes that APEXX has not published a full list of affected merchants or the way in.

## Remediation & Mitigation

For passengers of the airlines named:

- Be cautious with unexpected calls, emails, or social media messages about a booking, even when they quote the right reference number.
- Open the airline's app or type its web address to check a booking. Do not follow links in a message.
- Ryanair says it will never ask for a full card number or security code by email, text, or phone.
- Do not post boarding passes or booking references online.

For merchants that use a payment orchestrator, drawing on the Cloud Security Alliance's advice:

- Ask APEXX for written confirmation of whether your data was in scope. Do not read silence as a no.
- List every field the provider receives and keeps, including data that has nothing to do with the card.
- Send only what the payment needs, and agree on short retention periods.
- Rank suppliers by the data they hold, not by what they cost or how many transactions they carry.
- Test a way to route payments around the provider so it can be suspended.

For airlines and travel firms, as general guidance: treat the booking reference as a credential. Ask for further proof before a change of name, refund, or contact address.

## Sources & References

- [APEXX Global: About Us](https://apexx.global/our-story/) — APEXX Global, 2026-12-25
- [BleepingComputer: Ryanair data breach at payment provider impacts 500,000 passengers](https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/) — BleepingComputer, 2026-12-11
- [The Irish Times: Personal details of half a million Ryanair passengers compromised in data breach](https://www.irishtimes.com/business/2026/12/11/personal-details-of-half-a-million-ryanair-passengers-compromised-in-data-breach/) — The Irish Times, 2026-12-11
- [The Irish News: Ryanair and Jet2 hit by data breach involving 575,000 passengers](https://www.irishnews.com/news/ireland/ryanair-and-jet2-hit-by-data-breach-involving-575000-passengers-HEIFBNALB5LPRA3EMJCBQLBHBQ/) — The Irish News, 2026-12-12
- [SecurityWeek: Five European Airlines Disclose Customer Data Breaches](https://www.securityweek.com/five-european-airlines-disclose-customer-data-breaches/) — SecurityWeek, 2026-12-14
- [Cloud Security Alliance: Payment Orchestration as a Hidden Concentration Point: Lessons from APEXX](https://labs.cloudsecurityalliance.org/research/csa-research-note-payment-orchestration-concentration-apexx/) — Cloud Security Alliance, 2026-12-14
- [Travel Gossip: Jet2, Virgin Atlantic and Ryanair caught up in data breach; Exoticca also confirms data incident](https://travelgossip.co.uk/latestnews/jet2-virgin-atlantic-and-ryanair-caught-up-in-data-breach-exoticca-also-confirms-data-incident/) — Travel Gossip, 2026-12-14
- [BreachNews: Ryanair Confirms APEXX Breach Exposed Data of 500,000 Passengers](https://breachnews.com/breaches/ryanair-apexx-data-breach-500000-passengers/) — BreachNews, 2026-12-11

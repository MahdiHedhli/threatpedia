---
eventId: TP-2026-0437
title: "Changi Airport Group Breach Exposes Passport Information of 1.7 Million Passengers"
date: 2026-12-06
attackType: Data Breach
severity: high
sector: Transportation
geography: Singapore
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "manchester-airports-group-data-breach-2026"
tags:
  - "changi-airport"
  - "changi-airport-group"
  - "passport-data"
  - "data-breach"
  - "cloud"
  - "aviation"
  - "singapore"
sources:
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/10/changi-airport-group-probing-cyberattack-passport-information-of-17-million-passengers-exposed"
    publisher: "The Star"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csa.gov.sg/news-events/press-releases/media-statement-on-recent-reported-cyber-incidents/"
    publisher: "Cyber Security Agency of Singapore"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://asianews.network/passport-data-of-1-7m-passengers-exposed-in-cyberattack-on-singapores-changi-airport-group/"
    publisher: "Asia News Network"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/15/changi-airport-group-data-breach-stolen-data-tied-to-flights-completed-before-aug-1"
    publisher: "The Star"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://mustsharenews.com/changi-airport-data-stolen/"
    publisher: "MS News"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://thenextweb.com/news/changi-airport-hack-passport-data-1-7-million-passengers"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://hackread.com/singapore-changi-airport-breach-passport-data-stolen/"
    publisher: "Hackread"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Changi Airport Group says personal data was taken after unauthorized access to a cloud-based environment that hosts support systems. It has not said how the data was stored or how access was gained."
---

## Summary

Changi Airport Group (CAG), which runs Singapore's Changi Airport, says that personal data tied to flight bookings was stolen from one of its cloud-based computing environments. The data includes passport information of about 1.7 million passengers. CAG detected the unauthorized access on December 6, 2026 and announced it on December 10.

On December 15, CAG said that the data relates to flights completed before August 1, 2026, and that it contains no image files. It is working with airlines to tell the passengers affected. CAG says that no credit card or banking details were compromised, that no critical airport systems were reached, and that flights ran as normal.

CAG has not said how the intruder got in or named anyone responsible. Singapore's Personal Data Protection Commission is investigating.

## Technical Analysis

CAG's statement of December 10, as reported by The Star, describes the affected system as one of several cloud-based environments and says that it hosts support systems. It has not named the cloud provider, any supplier, or the application that held the booking data. It has also not said whether a stolen account, a software flaw, or an incorrect setting was involved. The date on which access began has not been published.

The Next Web reported that the BBC understands that the breach did not take place in systems run by Amadeus, a travel technology company. A separate Amadeus incident exposed about 46,000 Singapore Airlines booking records in November.

Singapore's Cyber Security Agency (CSA) had warned on November 13 that attackers scan the internet for vulnerable systems and that attacks were increasingly opportunistic. It said that the average monthly number of reported incidents since September was three times the average for January to August. That statement came before the Changi breach was found and does not explain it.

## Attack Chain

CAG has confirmed only the following outline.

### Stage 1: Unauthorized access

An intruder entered a cloud-based environment used for support systems. The method and start date are not public.

### Stage 2: Data theft

Personal data linked to flight bookings was extracted. CAG says that its initial checks confirmed this.

### Stage 3: Containment

CAG isolated the affected systems after detecting the access on December 6.

## Impact Assessment

| Item | What CAG says |
|---|---|
| People | About 1.7 million passengers' passport information, from initial checks |
| Data taken | Personal data tied to flight bookings, including passport information |
| Flights covered | A number of flights completed before August 1, 2026 |
| Not in the stolen data | Image files, credit card details, and banking details |
| Not affected | Critical airport systems, flight operations, and flight safety |

CAG has not published a full list of data fields. It is not known whether the passport information includes numbers, expiry dates, nationality, or dates of birth. The absence of image files means that scans or photographs of passport pages were not in the stolen data, by CAG's account.

The figure of 1.7 million is an estimate from initial checks. It covers passport information, and CAG has not said whether booking data of other people was also taken. The earliest travel date affected has not been given.

Passport and travel details can make a false message from an airline, airport, or border agency look real. CAG warned passengers about identity fraud and phishing for this reason. Hackread said on December 14 that it was watching cybercrime forums for claims of a leak, and it reported no verified one. No source reviewed reports misuse.

## Attribution

No attacker has been identified in the sources reviewed as of December 24, 2026. CAG has not mentioned a ransom demand, and no source reviewed reports a group claiming the attack.

CSA said in its general statement of November 13 that recent incidents in Singapore appeared to reflect a global rise in opportunistic attacks instead of coordinated campaigns against the country. It made that statement before this breach was found, so it is not a finding about who attacked CAG.

## Timeline

### 2026-12-06 — Unauthorized access detected

CAG finds the intrusion and later says that it isolated the affected systems.

### 2026-12-10 — Public announcement

CAG discloses the theft and the figure of 1.7 million passengers. Asked by the BBC about the four-day wait, a spokesperson says that the company first had to assess the incident and notify the authorities, The Next Web reports. The Civil Aviation Authority of Singapore asks aviation companies to increase their vigilance.

### 2026-12-11 — Regulators respond

Asia News Network, carrying a report from The Straits Times, says that the Personal Data Protection Commission is investigating and that CSA has offered help.

### 2026-12-15 — Scope narrowed

CAG says that the stolen data relates to flights completed before August 1 and contains no image files. It has filed a police report and is working with airlines to inform passengers.

## Remediation & Mitigation

CAG says that it isolated the affected systems and that outside specialists are supporting its own security team.

For passengers who flew through Changi before August 1, 2026:

- Be careful with unexpected emails, calls, or messages that claim to come from an airline, an airport, or a government agency. CAG gave this warning itself.
- Do not confirm passport details or pay a fee through a link in a message. Use the organization's official website or app.
- A message that quotes a real flight or passport detail is not proof that it is genuine.
- If you believe that your passport details have been misused, ask the authority that issued the passport what to do. The sources reviewed contain no official advice to replace passports because of this breach.

For airports, airlines, and other companies that hold travel documents, as general guidance:

- Find every copy of passport and booking data, including copies in support, testing, and reporting systems.
- Delete passport details when the flight is complete and no legal duty requires keeping them.
- Give support systems the same access controls, logging, and patching as main systems.
- Encrypt or mask passport numbers, and set alerts for bulk reads and exports.
- Agree in advance with partners on who will notify passengers after a breach, and how.

## Sources & References

- [The Star: Changi Airport Group probing cyberattack; passport information of 1.7 million passengers exposed](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/10/changi-airport-group-probing-cyberattack-passport-information-of-17-million-passengers-exposed) — The Star, 2026-12-10
- [Cyber Security Agency of Singapore: Media Statement On Recent Reported Cyber Incidents](https://www.csa.gov.sg/news-events/press-releases/media-statement-on-recent-reported-cyber-incidents/) — Cyber Security Agency of Singapore, 2026-11-13
- [Asia News Network: Passport data of 1.7m passengers exposed in cyberattack on Singapore's Changi Airport Group](https://asianews.network/passport-data-of-1-7m-passengers-exposed-in-cyberattack-on-singapores-changi-airport-group/) — Asia News Network, 2026-12-11
- [The Star: Changi Airport Group data breach: Stolen data tied to flights completed before Aug 1](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/15/changi-airport-group-data-breach-stolen-data-tied-to-flights-completed-before-aug-1) — The Star, 2026-12-15
- [MS News: Changi Airport Group says stolen personal data linked to flights before 1 Aug 2026, no image files compromised](https://mustsharenews.com/changi-airport-data-stolen/) — MS News, 2026-12-15
- [The Next Web: Changi Airport hack exposes passport data of 1.7 million passengers](https://thenextweb.com/news/changi-airport-hack-passport-data-1-7-million-passengers) — The Next Web, 2026-12-10
- [Hackread: Singapore's Changi Airport Breach: Passport Data of About 1.7M Passengers Stolen](https://hackread.com/singapore-changi-airport-breach-passport-data-stolen/) — Hackread, 2026-12-14

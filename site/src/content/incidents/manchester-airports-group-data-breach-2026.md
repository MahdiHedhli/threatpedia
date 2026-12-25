---
eventId: TP-2026-0420
title: "Manchester Airports Group Customer Data Theft and Leak by FulcrumSec"
date: 2026-08-27
attackType: Data Theft / Extortion
severity: high
sector: Transportation
geography: United Kingdom
threatActor: "FulcrumSec"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs:
  - "fulcrumsec"
tags:
  - "manchester-airports-group"
  - "manchester-airport"
  - "london-stansted"
  - "east-midlands-airport"
  - "fulcrumsec"
  - "data-extortion"
  - "exposed-credentials"
  - "iterable"
  - "aviation"
sources:
  - url: "https://manchesterairport.co.uk/help/data-security-incident/"
    publisher: "Manchester Airport"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://assets.live.dxp.maginfrastructure.com/f/73114/x/f80dd0bb34/mag-interim-report-hy27-vfinal.pdf"
    publisher: "Manchester Airports Holdings"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://haveibeenpwned.com/breach/ManchesterAirportsGroup"
    publisher: "Have I Been Pwned"
    publisherType: research
    reliability: R1
    publicationDate: "2026-09-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://scotthelme.co.uk/no-hacking-required-manchester-airports-group-data-breach/"
    publisher: "Scott Helme"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/manchester-airports-group-data-on-8-8-million-people-leaked-after-ransom-refusal/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cxtoday.com/security-privacy-compliance/8-7-million-customers-exposed-in-manchester-airport-cyberattack/"
    publisher: "CX Today"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fulcrumsec-claims-manchester-airports-hack-theft-of-86-gb-of-data/amp/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.itpro.com/security/cyber-attacks/manchester-airports-group-attack-everything-we-know-so-far-as-8-7-million-customers-impacted-in-breach"
    publisher: "IT Pro"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/manchester-airports-group-says-hackers-stole-travelers-data"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-27"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1552.001"
    techniqueName: "Credentials In Files"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: probable
    evidence: "FulcrumSec claims it used administrator keys left in the airports' website JavaScript. Scott Helme found archived copies showing such keys were public from 2022 to August 2026. MAG has not confirmed that they were the way in."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MAG confirmed that it received a ransom demand after its data was stolen, according to SecurityWeek."
---

## Summary

Manchester Airports Group (MAG), which runs Manchester, London Stansted, and East Midlands airports in the United Kingdom, said on August 27, 2026 that an intruder had obtained customer data. The data came from bookings for car parks, lounges, and Fast Track security lanes, and from sign-ups for airport Wi-Fi. MAG put the number of customers affected at around 8.7 million.

MAG confirmed that it had received a ransom demand. An extortion group called [FulcrumSec](/threat-actors/fulcrumsec/) claimed the theft and published hundreds of gigabytes of files, saying MAG had not paid. Have I Been Pwned, a breach notification service, found details of 8.8 million people in the leak.

MAG says no bank or payment details were held in the affected system and that flights and airport operations were not disrupted. In accounts signed on December 1, it said investigations were continuing and that it had recorded no material impact so far.

## Technical Analysis

MAG has said little about how the data was taken. It described the source as a database hosted by a third party, SecurityWeek reported, and did not name the host.

FulcrumSec says it used administrator keys that had been left in the JavaScript of each airport's public website. Code of this kind is sent to every visitor's browser, so anyone could have read the keys without breaking in. BleepingComputer reported that the group named the keys as credentials for Iterable, a marketing platform, but could not verify the claim.

The security researcher Scott Helme examined archived copies of the three websites and found support for part of that claim. Each site had exposed an Iterable access key since mid-2022, and the values never changed. By his account:

| Site | First archived copy with key | Last archived copy with key | Key removed |
|---|---|---|---|
| East Midlands | June 23, 2022 | August 16, 2026 | Date not known |
| Stansted | June 28, 2022 | August 23, 2026 | August 25, 2026 |
| Manchester | July 11, 2022 | August 22, 2026 | August 27, 2026 |

When Helme checked the keys, they had been disabled. He judged that they were probably meant for servers and gave wide access to customer records, but called this an inference. He considers the keys the most likely route, partly because his own record in the leak had fields and formatting typical of an Iterable export. His work shows that the keys were public. It does not prove that FulcrumSec used them, and it cannot show whether anyone else copied them in those four years.

No source reviewed reports the use of malware or a software vulnerability.

## Attack Chain

This sequence combines what MAG has confirmed with claims and outside analysis, as marked.

### Stage 1: Exposed keys

Keys for a marketing platform sat in public website code from 2022, according to Helme.

### Stage 2: Access and copying

FulcrumSec claims it used the keys to export customer data. MAG confirms only that an unauthorized party obtained the data.

### Stage 3: Ransom demand

MAG confirmed a demand but gave no amount.

### Stage 4: Publication

FulcrumSec put the files on its leak site after MAG did not pay, by the group's account.

## Impact Assessment

The published figures come from different sources:

- **MAG:** around 8.7 million customers.
- **Have I Been Pwned:** 8.8 million people, counted from the leaked files.
- **FulcrumSec:** about 8.7 million individuals, nearly 2.5 million purchases, more than 461,000 text messages, and about 108,000 vehicle registration plates. SecurityWeek had not independently verified the group's claims. The size of the leak is also reported differently: SecurityWeek gives roughly 550 GB uncompressed, and BleepingComputer about 86 GB compressed and 640 GB extracted.

The lists of exposed data also differ. MAG names email addresses, phone numbers, vehicle registrations, and postcodes. Have I Been Pwned also lists names, IP addresses, approximate locations, browser details, and purchase records, including parking history, Fast Track purchases, and lounge bookings.

Muhammad Yahya Patel of Huntress told IT Pro that the combination would help anyone planning targeted fraud or phishing. Details of a real booking or vehicle can make a false parking or travel message look genuine.

MAG kept existing bookings valid and let customers change or cancel them without charge. It said it contacted affected customers directly.

## Attribution

No criminal group had publicly claimed the attack when MAG announced it, BleepingComputer reported. FulcrumSec had done so by August 30. Have I Been Pwned and SecurityWeek link the published files to the group.

MAG's statements cited here do not name an attacker. The link therefore rests on the group's own claim and on its possession of the data, which Have I Been Pwned examined. Nothing reviewed identifies the people behind the group.

## Timeline

### 2022-06-23 — First archived copy with an exposed key

Helme's earliest evidence is from the East Midlands Airport site. The other two sites follow by July 11.

### 2026-08-25 — Stansted key removed

An archived copy shows the key emptied that evening, two days before MAG's announcement.

### 2026-08-27 — MAG discloses the incident

The company says it has contained the risk and hired specialists. CX Today reports the figure of 8.7 million customers and MAG's statement that it had informed the National Cyber Security Centre and the Information Commissioner's Office.

### 2026-08-30 — FulcrumSec's claim reported

BleepingComputer publishes the group's account of the theft. MAG declines to address the specific claims.

### 2026-09-02 — Leaked data added to Have I Been Pwned

The service lets people check whether their email address is included.

### 2026-09-03 — Leak and ransom refusal reported

SecurityWeek describes the published files and the group's account of how it got in.

### 2026-09-07 — Exposed keys analyzed

Helme publishes his review of the archived website code.

### 2026-12-01 — Interim accounts signed

MAG reports that investigations are ongoing and that no material impact had been recorded at the date of the report. It is still assessing the possible financial and operational effects.

## Remediation & Mitigation

For customers:

- Be wary of messages about parking, flights, lounges, or refunds, even when they quote a correct booking or vehicle registration. Go to the airport's website directly instead of using a link.
- MAG says it will never contact people unexpectedly to ask for card details, bank information, or passwords.
- Check Have I Been Pwned to see whether an email address was in the leak.

For organizations that use marketing or customer data platforms:

- Search public website code, including old and split script files, for keys. Remove any that are found, and revoke them at the provider, because removal alone leaves a copied key working.
- Use keys made for browsers in web pages, with access limited to the few functions the page needs. Keep server keys on servers.
- Replace keys on a schedule, and set alerts for bulk exports or use from unfamiliar addresses.
- Delete old booking and Wi-Fi records when they are no longer needed, so that a leaked key exposes less.

## Sources & References

- [Manchester Airport: Manchester Airport Data Security Incident - Update & FAQs](https://manchesterairport.co.uk/help/data-security-incident/) — Manchester Airport, 2026-08-27
- [Manchester Airports Holdings: 2026 Interim Report and Accounts](https://assets.live.dxp.maginfrastructure.com/f/73114/x/f80dd0bb34/mag-interim-report-hy27-vfinal.pdf) — Manchester Airports Holdings, 2026-12-01
- [Have I Been Pwned: Manchester Airports Group Data Breach](https://haveibeenpwned.com/breach/ManchesterAirportsGroup) — Have I Been Pwned, 2026-09-02
- [Scott Helme: No Hacking Required: The Manchester Airports Group Data Breach](https://scotthelme.co.uk/no-hacking-required-manchester-airports-group-data-breach/) — Scott Helme, 2026-09-07
- [SecurityWeek: Manchester Airports Group Data on 8.8 Million People Leaked After Ransom Refusal](https://www.securityweek.com/manchester-airports-group-data-on-8-8-million-people-leaked-after-ransom-refusal/) — SecurityWeek, 2026-09-03
- [CX Today: 8.7 Million Customers Exposed in Manchester Airport Cyberattack](https://www.cxtoday.com/security-privacy-compliance/8-7-million-customers-exposed-in-manchester-airport-cyberattack/) — CX Today, 2026-08-27
- [BleepingComputer: FulcrumSec claims Manchester Airports hack, theft of 86 GB of data](https://www.bleepingcomputer.com/news/security/fulcrumsec-claims-manchester-airports-hack-theft-of-86-gb-of-data/amp/) — BleepingComputer, 2026-08-30
- [IT Pro: Manchester Airports Group attack: Everything we know so far as 8.7 million customers impacted in breach](https://www.itpro.com/security/cyber-attacks/manchester-airports-group-attack-everything-we-know-so-far-as-8-7-million-customers-impacted-in-breach) — IT Pro, 2026-08-28
- [BleepingComputer: Manchester Airports Group says hackers stole travelers' data](https://bleepingcomputer.com/news/security/manchester-airports-group-says-hackers-stole-travelers-data) — BleepingComputer, 2026-08-27

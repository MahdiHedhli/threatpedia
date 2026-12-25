---
eventId: "TP-2026-0400"
title: "Denmark CPR Population Register Data Breach"
date: 2026-09-10
attackType: "Data Breach / Misuse of Third-Party Access"
severity: critical
sector: "Government"
geography: "Denmark"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "denmark"
  - "cpr"
  - "population-register"
  - "national-id"
  - "third-party-access"
  - "data-breach"
  - "government"
  - "gdpr"
sources:
  - url: "https://fudm.dk/aktuelt/pressemeddelelser/2026/oktober/omfattende-uautoriseret-adgang-til-borgeres-cpr-oplysninger/"
    publisher: "Danish Ministry of Research, Education and Digitalisation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cpr.dk/cpr-nyt/nyhedsarkiv/2026/okt/omfattende-uautoriseret-adgang-til-borgeres-cpr-oplysninger"
    publisher: "CPR-administrationen"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://via.ritzau.dk/pressemeddelelse/15313498/trusselsbilledet-skaerper-krav-til-cpr-systemet?publisherId=2869389"
    publisher: "Danish Ministry of Research, Education and Digitalisation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://via.ritzau.dk/pressemeddelelse/15346465/massivt-angreb-pa-cpr-stoppet-i-weekenden?publisherId=2869389&amp=&lang=da"
    publisher: "Danish Ministry of Research, Education and Digitalisation"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/denmark-population-registry-data-breach-affects-88-million-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sermitsiaq.ag/samfund/medie-it-kriminel-havde-adgang-til-cpr-register-i-21-dage-og-17-timer/2434811"
    publisher: "Ritzau via Sermitsiaq"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.nordiskpost.com/2026/10/12/denmark-cpr-hacker-breach-discovery/"
    publisher: "NordiskPost"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kristeligt-dagblad.dk/danmark/medie-program-bag-cpr-laek-var-skabt-af-kunstig-intelligens"
    publisher: "Ritzau via Kristeligt Dagblad"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dinavis.dk/krimi/ECE19724998/cprlaekket-vi-er-den-virksomhed-der-har-vaeret-udsat-for-et-angreb/"
    publisher: "Ritzau via Din Avis"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.kristeligt-dagblad.dk/endnu-et-cpr-laek-med-11000-personer-er-blevet-opdaget"
    publisher: "Ritzau via Kristeligt Dagblad"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ops-indsigt.dk/2026/12/14/nyt-cpr-angreb-aktualiserer-kontrollen-med-over-1-000-virksomheder/"
    publisher: "OPS Indsigt"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Danish ministry says a private company's lawful access to the register was misused."
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The intruder reached the government register through a private company that was authorized to search it."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Data on about 8.8 million people was taken through searches of the national register, according to the ministry and the CPR office's report."
---

## Summary

An intruder used a private company's lawful access to Denmark's Central Population Register (CPR) to extract data on about 8.8 million people in September 2026. The information included names, addresses, and CPR numbers, which are national identification numbers. The total exceeds the country's population because it covers people who have died or moved abroad.

The CPR administration noticed irregular activity on the evening of October 2. The Ministry of Research, Education and Digitalisation announced the breach on October 5. People registered for name and address protection were not affected, according to the ministry.

Two smaller incidents followed. Data on about 11,000 people was accessed on November 23, and on about 250 people overnight into December 12. An 18-year-old has been charged over the November case. As of December 24, 2026, no source found names a suspect in the September extraction, and officials have not said that the three incidents are connected.

## Technical Analysis

**Access.** Private companies such as banks, insurers, and law firms can be authorized to look people up in the register. The ministry says the intruder misused one such company's legitimate access and stayed within the data that private companies may normally search. The government has not named the company. The company identified itself: the chief executive of Pays ApS, a small IT firm in Odense, confirmed to the broadcaster TV 2 that its lawful access had been misused in an attack. The newspaper Politiken's separate investigation also names Pays.

**Extraction.** The Danish Data Protection Agency told BleepingComputer that the attack involved a form of brute forcing to find valid CPR numbers, followed by extraction of the associated data. About 14 million searches were run through the company's access, according to the Danish news agency Ritzau. The CPR office said that number far exceeded the company's customer base. The company said it had not made the searches.

**Duration.** The CPR office's report to the data protection agency, obtained by TV 2, dates the start to September 10. The activity appears to have stopped on September 20, but access remained open until October 2, a total of 21 days and 17 hours.

**Detection.** No automatic alarm stopped the searches. A senior ministry official said an unusually large invoice drew attention to them, Ritzau reported.

**How the account was obtained.** This is not officially explained. An anonymous person who claims to be the hacker told the newspaper Politiken that they had used a former employee's password found in an earlier, unrelated leak. Politiken found that at least three of the company's accounts had shared one very weak password. The person's identity and account have not been verified, and investigators have not confirmed the method.

**The program used.** The same person gave Politiken a program said to have collected 8,749,975 CPR numbers. Two experts who reviewed it for the newspaper concluded that its code was written by artificial intelligence, Ritzau reported.

## Attack Chain

### Stage 1: Access Through an Authorized Company

The intruder used a private company's legitimate connection to the register.

### Stage 2: Number Guessing

Searches were used to find which CPR numbers were valid, according to the data protection agency.

### Stage 3: Bulk Extraction

Names, addresses, and other details linked to valid numbers were retrieved over about ten days in September.

## Impact Assessment

**Scale.** The register holds about 11 million records, so roughly four in five were affected. The figure includes living, deceased, and emigrated people.

**Data.** Officials list names, addresses, CPR numbers, and "etc." without specifying the rest.

**Protected persons.** The ministry says people with name and address protection were not included in any of the three incidents.

**Risk to individuals.** The data can make fraudulent calls and messages more convincing. The ministry warns that a caller who knows someone's name, address, and CPR number is not necessarily genuine. In November, the minister said CPR numbers should no longer be treated as private, and that MitID, the national digital identity, should be used to prove who someone is.

**Use of the data.** Authorities have not said what happened to it. The person who spoke to Politiken reportedly said they did not plan to sell or publish it, which is also unverified.

**Later incidents.** These are counted separately:

- **November 23:** Lookups through one company exposed data on about 11,000 people. Monitoring added after the first breach stopped the activity.
- **December 12:** About 250 people were affected before new safeguards halted the attack. The ministry called it the third massive attack on the register in four months. It has not described the method.

## Attribution

The perpetrator of the September extraction has not been identified publicly. The ministry said on October 5 that it was not yet known who was responsible. Police are investigating.

East Jutland Police charged an 18-year-old man from a town south of Aarhus with gaining unlawful access to the 11,000 records in the November case. The charge is an allegation. The sources reviewed do not connect him to the September breach.

## Timeline

### 2026-09-10 — Unauthorized Access Begins

The date comes from the CPR office's report to the data protection agency.

### 2026-09-20 — Extraction Appears to Stop

The company's access remains open.

### 2026-10-02 — Breach Discovered

The CPR administration notices irregular activity and closes the access.

### 2026-10-05 — Public Disclosure

The ministry announces that about 8.8 million people are affected. The matter has been reported to police and the data protection agency, and Minister Christina Egelund orders a security review.

### 2026-10-09 — Companies Reminded of Their Duties

The CPR administration writes to 1,039 companies with access to the register.

### 2026-11-23 — Second Incident

New monitoring detects irregular lookups affecting about 11,000 people.

### 2026-11-26 — Second Incident Announced

The ministry says requirements for companies will be tightened. Police report a charge against an 18-year-old.

### 2026-12-12 — Third Incident

Data on about 250 people is accessed. Parts of the system are closed temporarily to some companies.

### 2026-12-13 — Review Nearly Complete

The minister says the security review is almost finished and that a modernization plan is expected during 2027. Searches on December 24 found no published results.

## Remediation & Mitigation

**Government measures.** Authorities closed the affected company's access, added technical monitoring of lookups, and reminded companies of their security duties. NordiskPost reports that these include naming a person responsible for security, reviewing staff access, and watching search volumes.

**People in Denmark.** The ministry advises never giving out passwords or other confidential information by phone or email, even if the other person already knows your name, address, and CPR number. Guidance is available at sikkerdigital.dk.

**Companies that use CPR data.** A CPR number should not be accepted as proof of identity. Close accounts when staff leave, require multifactor authentication, and check credentials against known leaks. This is general advice, since the cause of the breach has not been confirmed.

**Operators of national registers.** The facts of the case suggest several controls:

1. Cap the number of searches each authorized organization can make, based on its expected need.
2. Alert on bulk searches, sequential numbers, and high rates of failed lookups.
3. Suspend access automatically when limits are exceeded.
4. Review regularly which outside organizations still need access.

## Sources & References

- [Danish Ministry of Research, Education and Digitalisation: Omfattende uautoriseret adgang til borgeres CPR-oplysninger](https://fudm.dk/aktuelt/pressemeddelelser/2026/oktober/omfattende-uautoriseret-adgang-til-borgeres-cpr-oplysninger/) — Danish Ministry of Research, Education and Digitalisation, 2026-10-05
- [CPR-administrationen: Omfattende uautoriseret adgang til borgeres CPR-oplysninger](https://www.cpr.dk/cpr-nyt/nyhedsarkiv/2026/okt/omfattende-uautoriseret-adgang-til-borgeres-cpr-oplysninger) — CPR-administrationen, 2026-10-05
- [Danish Ministry of Research, Education and Digitalisation: Trusselsbilledet skærper krav til CPR-systemet](https://via.ritzau.dk/pressemeddelelse/15313498/trusselsbilledet-skaerper-krav-til-cpr-systemet?publisherId=2869389) — Danish Ministry of Research, Education and Digitalisation, 2026-11-26
- [Danish Ministry of Research, Education and Digitalisation: Massivt angreb på CPR stoppet i weekenden](https://via.ritzau.dk/pressemeddelelse/15346465/massivt-angreb-pa-cpr-stoppet-i-weekenden?publisherId=2869389&amp=&lang=da) — Danish Ministry of Research, Education and Digitalisation, 2026-12-13
- [BleepingComputer: Denmark population registry data breach affects 8.8 million people](https://www.bleepingcomputer.com/news/security/denmark-population-registry-data-breach-affects-88-million-people/) — BleepingComputer, 2026-10-05
- [Ritzau via Sermitsiaq: Medie: IT-kriminel havde adgang til CPR-register i 21 dage og 17 timer](https://www.sermitsiaq.ag/samfund/medie-it-kriminel-havde-adgang-til-cpr-register-i-21-dage-og-17-timer/2434811) — Ritzau via Sermitsiaq, 2026-10-09
- [NordiskPost: New details reveal how Denmark's massive data breach went unnoticed](https://www.nordiskpost.com/2026/10/12/denmark-cpr-hacker-breach-discovery/) — NordiskPost, 2026-10-12
- [Ritzau via Kristeligt Dagblad: Medie: Program bag CPR-læk var skabt af kunstig intelligens](https://www.kristeligt-dagblad.dk/danmark/medie-program-bag-cpr-laek-var-skabt-af-kunstig-intelligens) — Ritzau via Kristeligt Dagblad, 2026-10-13
- [Ritzau via Din Avis: CPR-lækket: »Vi er den virksomhed, der har været udsat for et angreb«](https://dinavis.dk/krimi/ECE19724998/cprlaekket-vi-er-den-virksomhed-der-har-vaeret-udsat-for-et-angreb/) — Ritzau via Din Avis, 2026-10-09
- [Ritzau via Kristeligt Dagblad: Endnu et CPR-læk med 11.000 personer er blevet opdaget](https://www.kristeligt-dagblad.dk/endnu-et-cpr-laek-med-11000-personer-er-blevet-opdaget) — Ritzau via Kristeligt Dagblad, 2026-11-26
- [OPS Indsigt: Nyt CPR-angreb aktualiserer kontrollen med plus 1.000 virksomheder](https://www.ops-indsigt.dk/2026/12/14/nyt-cpr-angreb-aktualiserer-kontrollen-med-over-1-000-virksomheder/) — OPS Indsigt, 2026-12-14

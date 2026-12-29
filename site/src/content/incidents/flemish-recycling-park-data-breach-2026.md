---
eventId: "TP-2026-0545"
title: "Flemish Recycling-Park Data Breach at Total Waste Solutions (November 2026)"
date: 2026-11-16
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "Belgium"
threatActor: "BabidiGhost"
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "belgium"
  - "flanders"
  - "total-waste-solutions"
  - "inovim"
  - "babidighost"
  - "municipalities"
  - "national-register-number"
  - "third-party-risk"
  - "data-breach"
sources:
  - url: "https://news.belgium.be/nl/centrum-voor-cybersecurity-belgie-en-digitaal-vlaanderen-publiceren-lijst-van-getroffen-gemeentes"
    publisher: "Centre for Cybersecurity Belgium"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.vlaamsparlement.be/nl/parlementair-werk/plenaire-vergaderingen/2091493/verslag/2097741"
    publisher: "Flemish Parliament"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.miwa.be/datalek-bij-miwa-recyclageparken-bevestigd"
    publisher: "MIWA"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.imog.be/faq/datalek/"
    publisher: "IMOG"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ivvo.be/FAQ-datalek"
    publisher: "IVVO"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://intradura.be/nl/onderzoek-naar-datalek-bij-leverancier-van-recyclageparken-0"
    publisher: "Intradura"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://socradar.io/blog/babidighost-ai-augmented-cybercrime/"
    publisher: "SOCRadar"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cyber3lab.be/en/news/behind-the-hack-recycling-park-server-1-2-million-flemish-people"
    publisher: "Howest Cyber3Lab"
    publisherType: research
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.vrt.be/vrtnws/en/2026/11/25/data-of-1-2-million-flemings-from-82-municipalities-stolen/"
    publisher: "VRT NWS"
    publisherType: media
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://denderjournaal.be/grote-cyberaanval-treft-82-vlaamse-gemeenten-gegevens-van-12-miljoen-inwoners-mogelijk-gestolen/"
    publisher: "Dender Journaal"
    publisherType: media
    reliability: R3
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.brusselstimes.com/2433346/belgian-privacy-group-files-lawsuit-after-flemish-recycling-park-hack"
    publisher: "The Brussels Times"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://focus-wtv.be/nieuws/kortrijk-dient-klacht-in-na-datalek-bij-recyclageparken"
    publisher: "Focus-WTV"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.oostende.be/datalektws"
    publisher: "City of Ostend"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "SOCRadar states that a weak administrator password opened the internet-exposed management interface of the provider's storage server."
---

## Summary

In November 2026 an intruder copied personal data about residents of Flanders from a server at Total Waste Solutions (TWS), a Belgian company whose software is used by recycling parks. Many Flemish municipalities and the waste associations they share had placed visitor or resident data with the company. The municipalities' own networks were not reported as breached.

The Centre for Cybersecurity Belgium (CCB) and the regional agency Digitaal Vlaanderen published a list of affected municipalities on November 30. Flemish minister-president Matthias Diependaele put the number at 142 two days later. The security companies Secutec and SOCRadar, which made the case public on November 25, had first counted 82.

Secutec and SOCRadar estimate that the data concerns about 1.2 million people. The CCB said on November 25 that it could not confirm exact numbers, and no official total was found in the sources reviewed. The CCB does say that the stolen data is being offered online.

## Technical Analysis

SOCRadar found the case while studying the exposed working files of an operator it calls BabidiGhost. Its report says the IT provider had left the management interface of a storage server reachable from the internet, protected by a weak administrator password. SOCRadar does not name the provider, but says that it keeps visitor data for Flemish recycling centers. It says no zero-day was involved.

VRT NWS, reporting Secutec's findings, adds that the files were not encrypted and that one login opened the folders of every client. Secutec's chief executive said the subcontractor had not met its security responsibilities. TWS sent its clients an update on December 4, according to Intradura, but its text was not found in searches.

**Whose data was on the server.** Two company names appear in official notices:

- **TWS** ran the affected server, according to the waste association Intradura. MIWA, another association, also names TWS as its supplier that was attacked.
- **INOVIM**, which processes household-waste data for the association IMOG, had data on the same server. IMOG does not use TWS software, and learned only on November 30 that its residents were involved through INOVIM. The municipality of Zele named Inovim Belgium as the breached provider, according to the research group Howest Cyber3Lab. The sources reviewed do not explain how the two companies are connected.

**Old data was there too.** IVVO, a waste association covering twelve municipalities, stopped using TWS access software in 2020. It says the stolen data is historical and dates from before 2020.

**Role of AI.** SOCRadar says the operator had an AI agent carry out much of the work, in a wider spree against organizations in several European countries. The weaknesses it describes at the recycling-park provider were ordinary ones: an exposed login page and a poor password.

## Attack Chain

### Stage 1: Access to the storage server

The operator reached an exposed management interface and got in with a weak administrator password, according to SOCRadar. It places the main activity of the wider spree between November 9 and 13, 2026, and gives no separate date for this intrusion. Zele dates the break-in to November 7, according to Howest Cyber3Lab, as does Ostend.

### Stage 2: Collection across clients

The server held separate folders for municipalities and waste associations. VRT NWS reported that access to one meant access to all.

### Stage 3: Removal of data

SOCRadar found 23 archives of about 8.6 GB belonging to municipalities and other public bodies among the operator's files.

### Stage 4: Offer for sale

Secutec found data from some local authorities on sale on the dark web by November 25. The CCB confirmed on November 30 that stolen data was being offered online.

## Impact Assessment

**Number of municipalities.** The figure rose as folders were checked: 82 on November 25, and 142 according to the official list as reported on December 2. The CCB says its list reflects what was known at 15:00 on November 30. In some merged municipalities only certain districts are affected.

**Number of people.** The estimate of 1.2 million comes from Secutec and SOCRadar. Intradura said on December 7 that the forensic investigation had not shown which data of which residents was stolen, and it treats everything it ever shared with TWS as possibly taken. Ostend said on December 17 that the CCB had finished its technical investigation of the storage server without being able to establish exactly which data was taken.

**Type of data.** VRT NWS lists names, addresses, dates of birth, gender, national register numbers, identity card numbers, bank account numbers (IBAN), and some license plates. This describes the whole collection. The local notices differ:

| Organization | What it says may be affected |
|---|---|
| MIWA | Name, address, national register number, visit times, paid waste types and amounts, weighbridge payment, and the last four digits of the bank card. No account numbers or license plates |
| IMOG (via INOVIM) | Name, address, and national register number of people registered in 11 municipalities from about September 2024 |
| IVVO | Name, address, national register number, visit times, and paid waste details from before 2020 |
| Ostend | Name, address, national register number, date of birth, household composition, and for some people the identity card number, shared since November 2023. No license plates |

**Why it matters.** A national register number does not change after a leak. Together with a name, an address, and the date of a recycling-park visit, it can make a false fine or payment request look real.

**Legal follow-up.** The East Flanders prosecutor's office opened an investigation, Dender Journaal reported on November 25. The foundation Ministry of Privacy announced a group claim for compensation on December 2. Kortrijk filed a police complaint against persons unknown, reported on December 11.

## Attribution

SOCRadar and Secutec attribute the theft to one French-speaking operator using the name BabidiGhost. Secutec describes the person as a member of a group called Ghost Hunters. SOCRadar sees overlaps in tools and methods with another cluster, BlackHatSect0r, but notes that BabidiGhost lacks that group's own platform and infrastructure.

The CCB's notice names no suspect. No arrest or charge was found in searches up to December 25, 2026.

## Timeline

### 2026-11-07 — Reported date of the break-in

Zele gives this date for the intrusion, according to Howest Cyber3Lab, and so does Ostend's notice. Other sources reviewed give no exact day.

### 2026-11-09 — Main activity begins

SOCRadar dates the central phase of the operator's wider campaign from November 9 to 13.

### 2026-11-16 — CCB is informed

Dender Journaal reports that Secutec alerted the CCB, which passed the case to police and prosecutors. Diependaele told parliament that the first report from a local authority also came that day.

### 2026-11-25 — Public disclosure

Secutec and SOCRadar announce the breach and name 82 affected municipalities as the first count.

### 2026-11-30 — Official list

The CCB and Digitaal Vlaanderen publish the list of affected municipalities. MIWA confirms that it is involved, and reports on December 7 that the CCB has confirmed the theft of its residents' data.

### 2026-12-01 — More notifications

Remaining local authorities are informed. IMOG reports the INOVIM data to the Flemish supervisory commission.

### 2026-12-02 — Debate in parliament

Diependaele gives the figure of 142 municipalities. One member criticizes the nine days between the first report and the wider warning.

### 2026-12-11 — Complaint by Kortrijk

The city's police complaint is reported.

### 2026-12-17 — Technical investigation reported finished

Ostend reports that the CCB has completed its work on the storage server. The exact data taken remains unknown.

## Remediation & Mitigation

MIWA says TWS changed and further secured its systems as soon as the breach was found. Ostend adds that TWS replaced the central storage, renewed passwords, and limited each client to its own data.

**For residents**, the official advice is to:

- check a claimed fine or invoice in your own government mailbox or banking app, never through a link in a message
- never share passwords, PINs, or itsme codes
- forward suspicious messages to `verdacht@safeonweb.be`
- call your bank and Card Stop (078 170 170) at once if you shared bank details or paid

**For municipalities and waste associations:**

- Ask former suppliers as well as current ones what data they still hold. Request deletion and written confirmation.
- Ask each supplier whether it passes data to, or stores it with, another company. The INOVIM case shows that a client may not know.
- Question whether a recycling park needs the national register number at all, and set a retention period for visit records.

**For software suppliers**, these general measures address the weaknesses described:

- Keep storage and administration interfaces off the public internet, and require multi-factor authentication.
- Separate clients so that one account cannot open every folder, and encrypt stored files.
- Alert on large archives being created or sent out.

SOCRadar advises organizations to search logs from November 5 to 17, 2026, for the indicators in its report.

## Sources & References

- [Centre for Cybersecurity Belgium: Centrum voor Cybersecurity België en Digitaal Vlaanderen publiceren lijst van getroffen gemeentes na datalek bij recyclageparken (Dutch)](https://news.belgium.be/nl/centrum-voor-cybersecurity-belgie-en-digitaal-vlaanderen-publiceren-lijst-van-getroffen-gemeentes) — Centre for Cybersecurity Belgium, 2026-11-30
- [Flemish Parliament: Verslag plenaire vergadering woensdag 2 december 2026, 14 uur (Dutch)](https://www.vlaamsparlement.be/nl/parlementair-werk/plenaire-vergaderingen/2091493/verslag/2097741) — Flemish Parliament, 2026-12-02
- [MIWA: Datalek bij MIWA-recyclageparken bevestigd (Dutch)](https://www.miwa.be/datalek-bij-miwa-recyclageparken-bevestigd) — MIWA, 2026-12-07
- [IMOG: Veel gestelde vragen - Datalek bij onze externe dienstverlener (Dutch)](https://www.imog.be/faq/datalek/) — IMOG, 2026-12-09
- [IVVO: Veel gestelde vragen - Datalek TWS (Dutch)](https://www.ivvo.be/FAQ-datalek) — IVVO, 2026-12-25
- [Intradura: Onderzoek naar datalek bij leverancier van recyclageparken (Dutch)](https://intradura.be/nl/onderzoek-naar-datalek-bij-leverancier-van-recyclageparken-0) — Intradura, 2026-12-07
- [SOCRadar: BabidiGhost: An AI-Augmented Cybercrime Operation](https://socradar.io/blog/babidighost-ai-augmented-cybercrime/) — SOCRadar, 2026-11-27
- [Howest Cyber3Lab: Behind the Hack: How One Recycling Park Server Leaked the Data of 1.2 Million Flemish People](https://www.cyber3lab.be/en/news/behind-the-hack-recycling-park-server-1-2-million-flemish-people) — Howest Cyber3Lab, 2026-12-01
- [VRT NWS: Data of 1.2 million Flemings from 82 municipalities stolen](https://www.vrt.be/vrtnws/en/2026/11/25/data-of-1-2-million-flemings-from-82-municipalities-stolen/) — VRT NWS, 2026-11-25
- [Dender Journaal: Grote cyberaanval treft 82 Vlaamse gemeenten: gegevens van 1,2 miljoen inwoners mogelijk gestolen (Dutch)](https://denderjournaal.be/grote-cyberaanval-treft-82-vlaamse-gemeenten-gegevens-van-12-miljoen-inwoners-mogelijk-gestolen/) — Dender Journaal, 2026-11-25
- [The Brussels Times: 'Containergate': Belgian privacy group files lawsuit after Flemish recycling park hack](https://www.brusselstimes.com/2433346/belgian-privacy-group-files-lawsuit-after-flemish-recycling-park-hack) — The Brussels Times, 2026-12-03
- [Focus-WTV: Kortrijk dient klacht in na datalek bij recyclageparken (Dutch)](https://focus-wtv.be/nieuws/kortrijk-dient-klacht-in-na-datalek-bij-recyclageparken) — Focus-WTV, 2026-12-11
- [City of Ostend: Datalek van TWS systeem in de recyclageparken - update (Dutch)](https://www.oostende.be/datalektws) — City of Ostend, 2026-12-17

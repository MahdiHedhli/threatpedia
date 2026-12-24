---
eventId: TP-2026-0058
title: "French ANTS Portal Data Breach, April 2026"
date: 2026-04-15
attackType: Data breach
severity: high
sector: Government / identity services
geography: France
threatActor: Unknown
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-05-13
cves: []
relatedSlugs: []
tags:
  - ants
  - france-titres
  - france
  - government
  - identity-services
  - data-breach
  - personal-data
sources:
  - url: "https://www.interieur.gouv.fr/actualites/communiques-de-presse/incident-de-securite-relatif-au-portail-antsgouvfr"
    publisher: "Ministère de l'Intérieur"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.info.gouv.fr/actualite/france-titres-le-point-sur-l-incident-de-securite"
    publisher: "Gouvernement français"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.tribunal-de-paris.justice.fr/sites/default/files/2026-04/2026-04-30%20-%20CP%20interpellation%20fuite%20de%20donn%C3%A9es%20ANTS.pdf"
    publisher: "Tribunal judiciaire de Paris"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QOSD727.pdf"
    publisher: "Assemblée nationale"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/france-investigates-teen-over-national-id-agency-hack"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.linforme.com/tech-telecom/article/fuite-de-donnees-la-cnil-va-controler-l-ants-france-titres_12836.html"
    publisher: "L'Informé"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://frenchbreaches.com/blog/piratage-de-france-titres-la-cnil-lance-des-controles-apres-la-fuite-de-millions-de-donnees"
    publisher: "FrenchBreaches"
    publisherType: media
    reliability: R3
    publicationDate: "2026-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.clubic.com/actualite-580066-le-hacker-qui-dit-vendre-des-bases-de-donnees-geantes-de-l-ants-et-de-france-travail-est-le-roi-du-pipeau.html"
    publisher: "Clubic"
    publisherType: media
    reliability: R3
    publicationDate: "2025-09-22"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1213
    techniqueName: Data from Information Repositories
    tactic: Collection
    attack-version: "v19"
    confidence: probable
    evidence: "A French minister told parliament that data from 11.67 million accounts was extracted from the agency's system, and prosecutors are investigating fraudulent extraction. The method has not been published."
---

## Summary

On April 15, 2026, France's agency for secure documents detected a security incident on its portal, ants.gouv.fr. The agency, known as ANTS and now also called France Titres, handles applications for passports, national identity cards, residence permits, and driver's licenses.

The government later said that data from 11.67 million personal and professional accounts had been extracted. Uploaded documents and biometric data were not included.

A 15-year-old was taken into custody on April 25 and placed under judicial supervision. A judicial investigation is open, and no one has been convicted. In October 2026, the French news site L'Informé reported that the data protection authority, CNIL, would inspect the agency.

## Technical Analysis

The government has not published how the intruder got in. When asked in the National Assembly, the minister called it a major security incident and said the technical investigation would have to establish any failings. Descriptions of a specific flaw circulate in the press, but the official documents listed below do not confirm one.

The Interior Ministry said the exposed fields on personal accounts were:

- login identifier and unique account identifier
- title, last name, and first names
- email address
- date of birth
- for some accounts, postal address, place of birth, and phone number

The ministry said this data does not allow someone to open the accounts.

## Attack Chain

### Stage 1: Access and Extraction

Someone extracted account records from the portal's data. The date the access began and the method are not public. The Paris prosecutor's statement dates unusual activity on the agency's network to April 13, two days before the detection date the ministry gives.

### Stage 2: Offer for Sale

Between 12 and 18 million lines of data were offered on cybercrime forums in April, according to the Paris prosecutor. Lines of data are not the same as people. The government's count is 11.67 million accounts.

## Impact Assessment

The affected people face a higher risk of convincing phishing, because the data links names, birth dates, and contact details to a real government service. The ministry told users to be very wary of texts, calls, and emails that seem to come from the agency.

The portal was closed on the evening of April 24 and stayed closed for 13 days. During that time, online applications through it were not available.

The breach also had policy effects. The prime minister announced a state digital authority with €200 million, and a requirement that ministries spend 5 percent of their digital budgets on cybersecurity from 2027.

## Attribution

Prosecutors suspect that a 15-year-old was behind the online account that advertised the data. The investigation covers fraudulent access to a state-run personal data system, staying in it, and extracting data. These offenses carry up to seven years in prison and a €300,000 fine. The suspect has not been named and is presumed innocent.

A different seller claimed in September 2025 to have about 12 million agency records. The agency denied an intrusion then and said the sample did not match its data formats. None of the sources listed below links that claim to the April 2026 breach.

## Timeline

### 2026-04-15 — Incident Detected

The agency detects the incident. It notifies CNIL, reports it to the Paris prosecutor, and alerts the national cybersecurity agency, ANSSI.

### 2026-04-20 — Public Statement

The Interior Ministry publishes its first statement, without a number of accounts.

### 2026-04-22 — Scale Published

The government's information site says 11.7 million accounts may be affected.

### 2026-04-24 — Portal Closed

The portal closes at 7:30 PM for 13 days of security work.

### 2026-04-25 — Suspect in Custody

A 15-year-old is taken into police custody.

### 2026-04-29 — Judicial Investigation Opened

The Paris prosecutor opens a judicial investigation, led by an investigating judge, and asks for charges and judicial supervision.

### 2026-10-29 — CNIL Inspection Reported

L'Informé reports that CNIL will inspect the agency. According to a later summary of that report, the inspection will check whether the agency met its security duties under the GDPR. An inspection is not a finding of a violation.

As of December 24, 2026, searches found no published result from CNIL or the court.

## Remediation & Mitigation

The minister said the closure was used to strengthen the portal's security and add multifactor authentication.

People with an account should:

- change the password at the next login, as the government advises
- change it anywhere else it was used
- open the portal by typing its address, not from a link in a message
- treat any message that quotes personal details and asks for payment or a code as suspect

Organizations that run similar portals should check that every request for an account record is authorized for that user, limit how many records one session can read, and alert on bulk reads.

**Correction, December 24, 2026.** An earlier version said that the number of accounts had not been disclosed and that no suspect was known. Both statements were out of date.

## Sources & References

- [Ministère de l'Intérieur: Incident de sécurité relatif au portail ants.gouv.fr](https://www.interieur.gouv.fr/actualites/communiques-de-presse/incident-de-securite-relatif-au-portail-antsgouvfr) — Ministère de l'Intérieur, 2026-04-20
- [Gouvernement français: France Titres : le point sur l'incident de sécurité](https://www.info.gouv.fr/actualite/france-titres-le-point-sur-l-incident-de-securite) — Gouvernement français, 2026-04-24
- [Tribunal judiciaire de Paris: Communiqué de presse, interpellation, fuite de données ANTS](https://www.tribunal-de-paris.justice.fr/sites/default/files/2026-04/2026-04-30%20-%20CP%20interpellation%20fuite%20de%20donn%C3%A9es%20ANTS.pdf) — Tribunal judiciaire de Paris, 2026-04-30
- [Assemblée nationale: Question orale sans débat n° 727 et réponse du Gouvernement](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QOSD727.pdf) — Assemblée nationale, 2026-05-13
- [The Record: France investigates 15-year-old over alleged hack of national ID agency](https://therecord.media/france-investigates-teen-over-national-id-agency-hack) — The Record, 2026-04-30
- [L'Informé: Fuite de données : la CNIL va contrôler l'ANTS (France Titres)](https://www.linforme.com/tech-telecom/article/fuite-de-donnees-la-cnil-va-controler-l-ants-france-titres_12836.html) — L'Informé, 2026-10-29
- [FrenchBreaches: Piratage de France Titres : la CNIL lance des contrôles après la fuite de millions de données](https://frenchbreaches.com/blog/piratage-de-france-titres-la-cnil-lance-des-controles-apres-la-fuite-de-millions-de-donnees) — FrenchBreaches, 2026-10-30
- [Clubic: Le hacker qui dit vendre des bases de données géantes de l'ANTS et de France Travail est le roi du pipeau](https://www.clubic.com/actualite-580066-le-hacker-qui-dit-vendre-des-bases-de-donnees-geantes-de-l-ants-et-de-france-travail-est-le-roi-du-pipeau.html) — Clubic, 2025-09-22

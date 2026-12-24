---
eventId: "TP-2026-0050"
title: "Cegedim Santé Healthcare Data Breach"
date: 2025-10-27
attackType: "Data Breach"
severity: critical
sector: "Healthcare"
geography: "France"
threatActor: "DumpSec (claimed)"
attributionConfidence: A4
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "conduent-data-breach-2026"
  - "chipsoft-ransomware-dutch-healthcare-2026"
  - "carecloud-healthcare-breach-2026"
tags:
  - "healthcare"
  - "pii"
  - "france"
  - "patient-data"
  - "gdpr"
  - "cnil"
sources:
  - url: "https://www.edpb.europa.eu/news/national-news/2024/commercial-prospecting-french-sa-fined-cegedim-sante-eur-800-000_en"
    publisher: "European Data Protection Board"
    publisherType: government
    reliability: R1
    publicationDate: "2024-09-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://conseil-etat.fr/fr/arianeweb/CE/decision/2026-02-13/498628"
    publisher: "Conseil d'État"
    publisherType: government
    reliability: R1
    publicationDate: "2026-02-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.cegedim.fr/Communique/Cegedim_Communique26022026.pdf"
    publisher: "Cegedim"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://fr.news.yahoo.com/donn%C3%A9es-m%C3%A9dicales-15-millions-fran%C3%A7ais-121214457.html"
    publisher: "France 24 via Yahoo Actualités"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.aa.com.tr/en/europe/15m-french-citizens-affected-by-massive-data-breach-following-cyberattack-on-medical-software/3842345"
    publisher: "Anadolu Agency"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.caducee.net/actualite-medicale/16822/cegedim-l-etat-acte-l-ampleur-de-la-fuite-et-precise-le-risque-donnees-sensibles-pour-164-000-personnes.html"
    publisher: "Caducee.net"
    publisherType: media
    reliability: R2
    publicationDate: "2026-02-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.connexionfrance.com/news/doctors-records-hit-by-cyberattack-up-to-15-million-patients-in-france-affected/773980"
    publisher: "The Connexion"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techradar.com/pro/security/hack-on-french-medical-site-sees-over-15-million-records-leaked-including-private-health-info"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://frenchbreaches.com/blog/cyberattaques-revente-de-donnees-et-arrestations-comment-dumpsec-a-fini-par-tomber"
    publisher: "FrenchBreaches"
    publisherType: community
    reliability: R3
    publicationDate: "2026-06-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://android-mt.ouest-france.fr/news/dumpsec-le-reseau-de-jeunes-hackers-qui-a-siphonne-la-france/203717/"
    publisher: "Android MT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.europe1.fr/police-justice/cyberattaques-deux-hackers-de-15-et-22-ans-mis-en-examen-suspectes-davoir-derobe-des-donnees-dentreprises-et-de-lassemblee-nationale-954788"
    publisher: "Europe 1"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://pharmactu.fr/articles/cyberattaque-cegedim-ivanti-donnees-revendication-pharmacies"
    publisher: "Pharmactu"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Cegedim says patient data was illegally viewed or extracted from the administrative files held in its MLM medical software."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Cegedim says it saw abnormal application requests on the accounts of doctors who use MLM. It has not said how those accounts were used or reached."
---

## Summary

In late 2025, attackers took patient data from MLM (MonLogicielMedical.com), medical software sold to French doctors by Cegedim Santé. The company says 1,500 of the 3,800 doctors who use MLM were affected. France's health ministry put the number of patients concerned at about 15 million.

The breach became widely known on February 26, 2026, when France 2 reported on it. Cegedim says the data came only from patients' administrative files and that structured medical records were not affected. Those files include a free-text comment field, and for roughly 164,000 to 169,000 people it held notes that may be sensitive.

A group called DumpSec claimed the theft. Paris prosecutors opened an investigation in November 2025. No source cited here reports an official finding on who was responsible or how the attackers got in.

## Technical Analysis

Cegedim says it detected abnormal application requests on the accounts of doctors who use MLM. Patient data was then found to have been illegally viewed or extracted. The company has not published a cause, a vulnerability or any technical indicators.

According to Cegedim, the exposed fields were name, sex, date of birth, phone number, postal address, email address and the administrative comment. Its list does not include social security numbers.

## Attack Chain

### Stage 1: Access

The activity appeared on doctors' MLM accounts. How the attackers were able to use them has not been disclosed.

### Stage 2: Data Theft

Administrative patient files were viewed or extracted through application requests, according to Cegedim.

### Stage 3: Release

The alleged hacker told France 2 that only part of the data had been published online, The Connexion reported. DumpSec said a former member had decided to resell some of it, according to France 24.

## Impact Assessment

Figures vary by source:

- **Patients:** the health ministry gave a figure of about 15 million, and the minister said that many people could be concerned. TechRadar reported 15.8 million records in total.
- **Free-text notes:** the health minister gave about 164,000 people on February 27 and said the notes were not necessarily health data. The ministry also gave 169,000, and Cegedim 165,000.
- **Doctors:** Cegedim gives 1,500 affected out of 3,800 users.

Cegedim described the patients with sensitive notes as a very small number. Press reports said some notes covered highly private matters. TechRadar, citing France 24, reported that politicians were among the people affected.

The CNIL, France's data protection authority, said in late February that it could not yet confirm the scale of the breach. It said it would analyze the reports and carry out checks if needed. No source cited here reports a CNIL decision on this breach as of December 24, 2026.

### Earlier CNIL Fine

The CNIL fined Cegedim Santé €800,000 on September 5, 2024, in a separate case. It found that the company had processed health data without the required authorization and had collected some data unlawfully. The Conseil d'État, France's highest administrative court, dismissed the company's appeal on February 13, 2026.

## Attribution

DumpSec claimed the theft, according to France 24. The health ministry said at the time that the hacker's identity and nationality were not known. Cegedim said the attacker never contacted it.

Separately, French police arrested seven people suspected of belonging to DumpSec on June 9, 2026, Android MT reported. On June 16, the Paris prosecutor's office said two suspects, aged 15 and 22, had been placed under formal investigation, according to Europe 1. Its report does not mention Cegedim.

No source cited here quotes an official linking the arrests or the two suspects to the Cegedim breach. Android MT itself attributes the attack to the group. FrenchBreaches lists Cegedim among the group's own claims and says the group's overall figures are not officially confirmed.

## Timeline

### 2025-10-27 — Complaint Filed

Cegedim Santé files a criminal complaint, according to France 24. The Connexion reports that the company also notified the CNIL in October.

### 2025-11-03 — Investigation Opened

The Paris prosecutor's office opens an investigation into offenses against an automated data system.

### 2026-01 — Doctors Contacted

Cegedim contacts the affected doctors in early January and offers help with CNIL notifications and patient communication.

### 2026-02-26 — Public Disclosure

France 2 reports the breach on its evening news. Cegedim responds the same day and disputes the report's account that the attacker had contacted it.

### 2026-02-27 — Ministry Statement

The health ministry confirms the theft of administrative data on about 15 million people. The minister says the incident involves a private provider and not state systems.

### 2026-06-09 — DumpSec Arrests

Seven suspected members of the group are arrested in several French cities. No source cited here quotes an official connecting the arrests to the Cegedim breach.

### 2026-12-12 — Separate Cegedim Incident

Cegedim confirms that data was stolen through an Ivanti support-ticket application used by some clients of Cegedim Outsourcing. It says its medical software is not affected. A group called ScarlettGroup claimed an attack on Cegedim the same day; Cegedim has not confirmed the group's figures, according to Pharmactu.

## Remediation & Mitigation

Cegedim says it is cooperating with the authorities. The health minister asked it to explain the technical causes, the corrective measures and the guarantees against a repeat, Caducee.net reported. No source cited here gives an account of those measures.

Patients can take these general precautions:

- Be wary of calls, texts or emails that use personal details to sound genuine, especially about health care or reimbursements.
- Ask their doctor whether the practice used MLM and was among those affected.

Practices that use hosted medical software can take these general steps:

- Check with the vendor whether they were affected and whether their own CNIL and patient notifications are complete.
- Turn on multi-factor authentication where it is offered, and close unused accounts.
- Keep clinical or private remarks out of administrative comment fields.
- Ask the vendor how it detects bulk access to patient files.

Correction, 2026-12-24: earlier text here listed social security numbers among the stolen data, described missing encryption and monitoring, and suggested cloud storage or a software flaw as the cause; these were removed because no source we could open supports them.

## Sources & References

- [European Data Protection Board: Commercial prospecting: French SA fined CEGEDIM SANTÉ EUR 800 000](https://www.edpb.europa.eu/news/national-news/2024/commercial-prospecting-french-sa-fined-cegedim-sante-eur-800-000_en) — European Data Protection Board, 2024-09-17
- [Conseil d'État: Décision n° 498628](https://conseil-etat.fr/fr/arianeweb/CE/decision/2026-02-13/498628) — Conseil d'État, 2026-02-13
- [Cegedim: Communication concernant le reportage diffusé lors du journal de 20h de France 2 du 26/02/2026](https://www.cegedim.fr/Communique/Cegedim_Communique26022026.pdf) — Cegedim, 2026-02-26
- [France 24 via Yahoo Actualités: Les données personnelles de 15 millions de patients piratées en France](https://fr.news.yahoo.com/donn%C3%A9es-m%C3%A9dicales-15-millions-fran%C3%A7ais-121214457.html) — France 24 via Yahoo Actualités, 2026-02-27
- [Anadolu Agency: 15M French citizens affected by massive data breach following cyberattack on medical software](https://www.aa.com.tr/en/europe/15m-french-citizens-affected-by-massive-data-breach-following-cyberattack-on-medical-software/3842345) — Anadolu Agency, 2026-02-27
- [Caducee.net: Cegedim : l'État acte l'ampleur de la fuite et précise le risque « données sensibles » pour 164 000 personnes](https://www.caducee.net/actualite-medicale/16822/cegedim-l-etat-acte-l-ampleur-de-la-fuite-et-precise-le-risque-donnees-sensibles-pour-164-000-personnes.html) — Caducee.net, 2026-02-28
- [The Connexion: Doctors' records hit by cyberattack: up to 15 million patients in France affected](https://www.connexionfrance.com/news/doctors-records-hit-by-cyberattack-up-to-15-million-patients-in-france-affected/773980) — The Connexion, 2026-03-02
- [TechRadar: Hack on French medical site sees over 15 million records leaked, including private health info](https://www.techradar.com/pro/security/hack-on-french-medical-site-sees-over-15-million-records-leaked-including-private-health-info) — TechRadar, 2026-03-04
- [FrenchBreaches: Cyberattaques, revente de données et arrestations : comment DumpSec a fini par tomber](https://frenchbreaches.com/blog/cyberattaques-revente-de-donnees-et-arrestations-comment-dumpsec-a-fini-par-tomber) — FrenchBreaches, 2026-06-12
- [Android MT: DumpSec : le réseau de jeunes hackers qui a siphonné la France](https://android-mt.ouest-france.fr/news/dumpsec-le-reseau-de-jeunes-hackers-qui-a-siphonne-la-france/203717/) — Android MT, 2026-06-15
- [Europe 1: Cyberattaques : deux hackers de 15 et 22 ans mis en examen, suspectés d'avoir dérobé des données d'entreprises et de l'Assemblée nationale](https://www.europe1.fr/police-justice/cyberattaques-deux-hackers-de-15-et-22-ans-mis-en-examen-suspectes-davoir-derobe-des-donnees-dentreprises-et-de-lassemblee-nationale-954788) — Europe 1, 2026-06-16
- [Pharmactu: Cyberattaque chez Cegedim : ce que le groupe confirme, ce que revendiquent les pirates et la vigilance en officine](https://pharmactu.fr/articles/cyberattaque-cegedim-ivanti-donnees-revendication-pharmacies) — Pharmactu, 2026-12-14

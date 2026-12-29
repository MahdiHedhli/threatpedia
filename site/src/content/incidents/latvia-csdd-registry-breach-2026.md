---
eventId: "TP-2026-0460"
title: "Latvia Road Traffic Safety Directorate (CSDD) Registry Data Breach"
date: 2026-08-08
attackType: "Data Breach / Exploitation of Public-Facing Application"
severity: high
sector: "Government"
geography: "Latvia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "denmark-cpr-population-register-breach-2026"
tags:
  - "latvia"
  - "csdd"
  - "vehicle-registry"
  - "government"
  - "data-breach"
  - "personal-codes"
  - "gdpr"
  - "baltics"
sources:
  - url: "https://www.sam.gov.lv/lv/jaunums/pabeigts-csdd-kiberincidenta-izvertejums-apkopoti-ieteikumi-nepieciesamajiem-uzlabojumiem"
    publisher: "Latvian Ministry of Transport"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.sam.gov.lv/lv/jaunums/satiksmes-ministrs-aicina-atkapties-csdd-valdi"
    publisher: "Latvian Ministry of Transport"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.lv/lv/2026/08/csdd-saskaries-ar-kiberdrosibas-incidentu"
    publisher: "CERT.LV"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://lvportals.lv/dienaskartiba/393323-noslegusies-csdd-kiberincidenta-izguto-datu-analize-2026"
    publisher: "CSDD via LV portāls"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://lvportals.lv/dienaskartiba/393428-svariga-informacija-csdd-klientiem-kadi-personas-dati-skarti-kiberuzbrukuma-2026"
    publisher: "CSDD via LV portāls"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.dvi.gov.lv/lv/csdd-incidents"
    publisher: "Latvian Data State Inspectorate"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cert.lv/lv/2026/12/atskats-uz-2026-gadu-latvijas-kibertelpa-un-prognozes-2027-gadam"
    publisher: "CERT.LV"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.lsm.lv/raksts/zinas/latvija/23.08.2026-csdd-uzbrukusais-hakeris-visticamak-meginajis-ieklut-ari-citas-valsts-sistemas.a659976/"
    publisher: "LSM.lv"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/latvia-cyberattack-vehicle-data"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://jauns.lv/raksts/bizness/740507-nopluda-12-miljonu-cilveku-dati-cik-talu-pavirzijusies-csdd-datu-nopludes-parbaude"
    publisher: "Jauns.lv"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Ministry of Transport says a vulnerability in a CSDD web application gave the attacker initial access."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "CERT.LV's deputy head told LSM that weak network separation let the attacker query the payment database."
---

## Summary

An attacker broke into the systems of Latvia's Road Traffic Safety Directorate (CSDD) in August 2026 and copied payment records covering about 1.2 million people and 200,000 companies and other legal entities. CSDD, a state-owned company, registers vehicles and drivers. Latvia has a population of just over 1.8 million.

The records date back to 2008 and include names, personal codes, addresses, payment amounts and dates, and vehicle plate numbers. CSDD says phone numbers, email addresses, bank details, and portal access information were not affected.

A Ministry of Transport commission reported on September 18 that the attacker had entered through a flaw in a CSDD web application. It also found gaps in testing, network protection, and authentication. Police opened a criminal case. No suspect had been publicly identified in the sources reviewed as of December 25, 2026.

## Technical Analysis

**Entry point.** The ministry says the attacker gained initial access through a vulnerability in a web application that CSDD maintained for medical use. The public broadcaster LSM reported that about 200 doctors used the platform and that it had not been properly tested for security. Officials have not published an identifier for the flaw.

**Movement to the payment data.** The deputy head of CERT.LV, the national incident response team, told LSM that the attacker used several vulnerabilities in sequence. The network was not separated well enough, which allowed queries to reach the payment database. The records were then drawn out through error messages, the official said.

**Extraction.** CSDD and CERT.LV say data was taken from August 8 to August 10, inclusive. According to the ministry, there were no adequate limits on the volume of requests and no effective detection of unusual activity. This allowed a large amount of data to be extracted over a long period.

**Detection.** Accounts differ. CSDD's head said that employees found and stopped the intrusion within hours and that its infrastructure contractor, Tet, had not reported it, according to The Record. Tet said it was responsible for only parts of the infrastructure and that investigators first needed to establish what happened. CSDD and CERT.LV date the extraction to three days, and LSM reported that CSDD alerted CERT.LV on the evening of August 10.

**Further attempts.** CSDD blocked a second targeted attack in the following days. CERT.LV believes the same attacker probably also tried, without success, to enter other state systems. It bases this on the methods and timing.

## Attack Chain

### Stage 1: Entry Through a Web Application

A flaw in an internet-facing CSDD application gave the attacker a foothold.

### Stage 2: Access to Internal Data

Further weaknesses and limited network separation opened a route to the payment database.

### Stage 3: Bulk Extraction

Payment records were copied over three days.

## Impact Assessment

**Official counts.** CSDD and CERT.LV put the total at 1.2 million individuals and 200,000 legal entities. The ministry's September report gives about 1.15 million individuals and up to 200,000 legal entities. CERT.LV was still using the figure of about 1.2 million in its annual review on December 22.

**Data taken.** The payment records contain:

- Personal code, or registration number for a company
- Name of the person or company
- Payment amount and date
- Vehicle registration plate
- Address registered on the day of the service, which CSDD says is incomplete in some records

**Fraud risk.** CERT.LV considers fraud to be the main danger, because the details can make a message or call more convincing. It also warned about sign-in requests that a person did not start. A personal code can serve as the user ID for the Smart-ID and eParaksts mobile identity services.

**Publication.** LSM reported on August 23 that police were monitoring the black market online for the data. None of the sources reviewed reports that it has been published.

**Services.** CSDD said its operations continued. It restricted a public service that showed a vehicle's make and model from its plate number.

**Leadership.** The transport minister asked the entire management board to resign on August 19. The supervisory board resigned the same day. LSM reported that the management board then also resigned. An interim management board was elected on August 21.

## Attribution

The attacker has not been identified publicly. CERT.LV called the attack targeted and said it showed preparation and technical skill. The sources reviewed contain no official attribution to a group or state.

Police opened a criminal case that covers unauthorized access to critical infrastructure and the use of malware, LSM reported. The Prosecutor General's Office is separately reviewing whether violations or negligence contributed to the leak. The ministry's commission did not judge the liability of individual officials and is sending its findings to law enforcement.

## Timeline

### 2026-08-08 — Data Extraction Begins

LSM reports that the break-in took place overnight on August 7 and 8.

### 2026-08-10 — Extraction Ends

CSDD informs CERT.LV that evening, according to LSM.

### 2026-08-13 — CERT.LV Notice

CERT.LV publishes information about the incident.

### 2026-08-18 — Scope Announced

CSDD completes its analysis of the stolen data and announces the number of people and entities affected.

### 2026-08-19 — Resignations

The minister asks the management board to step down, and the supervisory board resigns. An interim management board is elected two days later.

### 2026-09-18 — Ministry Report

The commission publishes its conclusions and recommendations.

### 2026-12-01 — Regulator's Review Continues

Jauns.lv reports that the Data State Inspectorate's initial review is close to completion and will be followed by a supervisory process.

## Remediation & Mitigation

**Ministry recommendations.** The commission advised CSDD to:

1. Fix the identified security and data protection risks.
2. Review how long it keeps personal data.
3. Ensure that it has enough cybersecurity staff.
4. Improve its contract with Tet and introduce a system for managing outsourced services.

**Regulatory review.** The Data State Inspectorate opened its review on its own initiative, so individual complaints are not needed. Accounts of the reporting time conflict. LSM reported in August that CSDD had not notified the inspectorate within the legal limit of 72 hours. The ministry's September report says CSDD met its reporting duties on time. The inspectorate had not announced a decision in the sources reviewed.

**Compensation.** The inspectorate does not award compensation. People can ask CSDD directly or go to court, but they must show that they suffered harm because of the breach.

**People and companies in Latvia.** Official advice includes the following:

- Sign in at e.csdd.lv and review your payment history. CSDD says the payments listed there show which records may be affected.
- Do not open links in messages that claim to come from CSDD. Use the official site or app.
- Reject any Smart-ID or eParaksts mobile request that you did not start.
- If your eParaksts mobile user number is your personal code, consider changing it to a random number.

**Other registry operators.** The commission's findings support several general measures:

1. Include minor and specialist web applications in security testing.
2. Separate public applications from databases that hold personal records.
3. Limit query volumes and alert on bulk access.
4. Require multifactor authentication on partner and administrative portals.
5. Delete or archive old payment records when they are no longer needed.

## Sources & References

- [Latvian Ministry of Transport: Pabeigts CSDD kiberincidenta izvērtējums, apkopoti ieteikumi nepieciešamajiem uzlabojumiem](https://www.sam.gov.lv/lv/jaunums/pabeigts-csdd-kiberincidenta-izvertejums-apkopoti-ieteikumi-nepieciesamajiem-uzlabojumiem) — Latvian Ministry of Transport, 2026-09-18
- [Latvian Ministry of Transport: Satiksmes ministrs aicina atkāpties CSDD valdi](https://www.sam.gov.lv/lv/jaunums/satiksmes-ministrs-aicina-atkapties-csdd-valdi) — Latvian Ministry of Transport, 2026-08-19
- [CERT.LV: CSDD saskāries ar kiberdrošības incidentu](https://cert.lv/lv/2026/08/csdd-saskaries-ar-kiberdrosibas-incidentu) — CERT.LV, 2026-08-13
- [CSDD via LV portāls: Noslēgusies CSDD kiberincidentā izgūto datu analīze](https://lvportals.lv/dienaskartiba/393323-noslegusies-csdd-kiberincidenta-izguto-datu-analize-2026) — CSDD via LV portāls, 2026-08-18
- [CSDD via LV portāls: Svarīga informācija CSDD klientiem – kādi personas dati skarti kiberuzbrukumā](https://lvportals.lv/dienaskartiba/393428-svariga-informacija-csdd-klientiem-kadi-personas-dati-skarti-kiberuzbrukuma-2026) — CSDD via LV portāls, 2026-08-20
- [Latvian Data State Inspectorate: CSDD incidents](https://www.dvi.gov.lv/lv/csdd-incidents) — Latvian Data State Inspectorate, 2026-09-03
- [CERT.LV: Atskats uz 2026. gadu Latvijas kibertelpā un prognozes 2027. gadam](https://cert.lv/lv/2026/12/atskats-uz-2026-gadu-latvijas-kibertelpa-un-prognozes-2027-gadam) — CERT.LV, 2026-12-22
- [LSM.lv: CSDD uzbrukušais hakeris, visticamāk, mēģinājis iekļūt arī citās valsts sistēmās](https://www.lsm.lv/raksts/zinas/latvija/23.08.2026-csdd-uzbrukusais-hakeris-visticamak-meginajis-ieklut-ari-citas-valsts-sistemas.a659976/) — LSM.lv, 2026-08-23
- [The Record: Latvian officials resign after cyberattack exposes data on 1.2 million people](https://therecord.media/latvia-cyberattack-vehicle-data) — The Record, 2026-08-19
- [Jauns.lv: Noplūda 1,2 miljonu cilvēku dati - cik tālu pavirzījusies CSDD datu noplūdes pārbaude?](https://jauns.lv/raksts/bizness/740507-nopluda-12-miljonu-cilveku-dati-cik-talu-pavirzijusies-csdd-datu-nopludes-parbaude) — Jauns.lv, 2026-12-01

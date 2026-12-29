---
eventId: "TP-2026-0536"
title: "Medyc Medical Software Data Breach (Qbusoft, Poland)"
date: 2026-09-24
attackType: "Data Breach"
severity: high
sector: "Healthcare"
geography: "Poland"
threatActor: "Fingerprint (claimed)"
attributionConfidence: A4
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "mydr-poland-medical-platform-breach-2026"
  - "cegedim-sante-health-breach-2026"
  - "chipsoft-ransomware-dutch-healthcare-2026"
tags:
  - "healthcare"
  - "poland"
  - "electronic-health-records"
  - "pesel"
  - "sql-injection"
  - "uodo"
  - "gdpr"
  - "third-party-risk"
sources:
  - url: "https://medyc.pl/komunikaty/"
    publisher: "Qbusoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://uodo.gov.pl/pl/138/4585"
    publisher: "UODO"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://terapia-inowroclaw.pl/aktualnosci/zawiadomienie-o-naruszeniu-ochrony-danych-osobowych/"
    publisher: "Terapia Inowrocław"
    publisherType: community
    reliability: R1
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ulekarzy.pl/informacja-dotyczaca-naruszenia-bezpieczenstwa-danych-osobowych/"
    publisher: "Centrum Medyczne U Lekarzy"
    publisherType: community
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://zaufanatrzeciastrona.pl/post/sprawcy-ataku-na-system-medyc-twierdza-ze-ukradli-dane-5-milionow-pacjentow-i-8-milionow-zdjec/"
    publisher: "Zaufana Trzecia Strona"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.rmf24.pl/fakty/polska/news-wyciek-danych-medycznych-polakow-ustalenia-rmf-fm,nIdn,1019148"
    publisher: "RMF24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/poland-cyberattack-medical-medyc"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/09/29/qbusoft-medyc-data-breach-poland/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberdefence24.pl/cyberbezpieczenstwo/wycieki-danych/duzy-wyciek-danych-medycznych-z-medyc-sprawdz-czy-cie-dotyczy"
    publisher: "CyberDefence24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberdefence24.pl/cyberbezpieczenstwo/wycieki-danych/duze-wycieki-danych-medycznych-polakow-wciaz-malo-konkretow-opinia"
    publisher: "CyberDefence24"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-28"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "An affected clinic, relaying the vendor's findings, says the attacker exploited an SQL injection flaw in the application's interface."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "The Inowrocław clinic says database export commands were used and that an encrypted database archive was moved out of the vendor's systems."
---

## Summary

Personal data was stolen from Medyc, a cloud platform that Polish medical offices use for records, scheduling, and prescriptions. Its maker, Qbusoft, confirmed unauthorized access and theft. The company listed names, national identification (PESEL) numbers, home addresses, phone numbers, and email addresses.

According to a clinic that relayed the vendor's findings, the intruder used an SQL injection flaw on August 22 and 23, 2026. The attack was detected on the night of September 8 to 9 and became public on September 24.

No official count of affected people has been published. An actor called "Fingerprint" claims data on 5 million patients and 8 million photos. Those numbers are unverified. The same name is tied to the earlier [MyDr breach](/incidents/mydr-poland-medical-platform-breach-2026/), which is a separate incident at a different company.

## Technical Analysis

**Entry point.** The Addiction and Psychiatric Treatment Center in Inowrocław published the most detailed account, based on information from Qbusoft. It says an unauthorized person exploited an SQL injection flaw in the application's interface. Such a flaw lets an attacker pass database commands through an input that the software does not check properly. The attacker then moved an encrypted database archive out of the vendor's systems.

**Data confirmed by the vendor.** Qbusoft's public notice, updated on September 28, lists the identity and contact data given above.

**Medical records.** The accounts differ:

- Qbusoft's public notice says the theft of medical documentation had not been confirmed at that stage.
- The Inowrocław clinic says the vendor considers it very likely that medical documentation was also taken.
- CyberDefence24 cites a clinic's notice saying the supplier considers the theft of all stored photos and PDF files highly likely.

**Encryption.** Names and PESEL numbers were stored in encrypted form, according to the Inowrocław clinic. The vendor nevertheless told it to assume that the attackers could decrypt them easily.

**Export without a time limit.** The export commands had no date restriction. For that reason, the clinic believes that data on every day-unit patient from July 1, 2024 to August 23, 2026 was taken.

## Attack Chain

### Stage 1: Initial Access

The attacker used the SQL injection flaw on August 22 and 23, 2026, according to the clinic's notice.

### Stage 2: Database Export

Commands exported database contents without a time limit.

### Stage 3: Exfiltration

An encrypted archive was transferred outside the vendor's environment.

### Stage 4: Publicity

The group sent Zaufana Trzecia Strona a short statement about the scale of the theft. On September 25, the outlet said it knew of no publication or sale of the data. No later report of publication was found.

## Impact Assessment

**People.** The available numbers have different owners:

| Figure | Owner | Status |
|---|---|---|
| 5 million patients and 8 million photos | The "Fingerprint" actor | Unverified claim |
| At least 1 million people | Zaufana Trzecia Strona's first estimate | Press estimate |
| Up to 5 million people | Media reports, as cited by the data protection authority (UODO) | Not an official count |

Qbusoft has not given a number. The Ministry of Digital Affairs told a member of parliament that the exact number of records was known to the affected organizations. CyberDefence24 noted on November 28 that no official figure had been released.

**Sensitivity.** Medical documentation can reveal psychiatric or addiction treatment. The Inowrocław clinic warned its patients that such information could be used against them, and that fraudsters could cite past treatment to offer fake medical services. Zaufana Trzecia Strona reported that some photos may show undressed patients, but it could not confirm how many photos were taken.

**Clinics.** Medical offices are the controllers of their patients' data and have their own duties to notify the authority and patients. One Warsaw medical center said in October that it was still trying to establish which of its patients' data had been affected. The Inowrocław clinic was affected by both the MyDr and Medyc breaches.

**Services.** Qbusoft said that repeated attacks had continued, that the service might be slower, and that some modules might be limited.

## Attribution

Polish authorities have not publicly named a perpetrator. The police cybercrime bureau (CBZC) is investigating, according to UODO and RMF FM. Zaufana Trzecia Strona reported that the group calls itself "fingerprint." RMF FM reported that the people behind the Medyc theft are linked to the August theft from MyDr. The actor said that the aim was to expose weak security, not to make money, according to The Record.

**Separate from MyDr.** Medyc belongs to Qbusoft and MyDr to MyDr sp. z o.o. The intrusions fall on different dates, and Zaufana Trzecia Strona says the platforms ran on different cloud services. The Inowrocław clinic's notice covers the two breaches as distinct events. The shared element is the claimed perpetrator.

**Reporting dispute.** Digital Affairs Minister Krzysztof Gawkowski said on September 24 that Qbusoft had not reported the incident to CERT Polska or to CSIRT CeZ, the response team for healthcare. Qbusoft's notice says that it informed UODO and the police on September 9, while the Inowrocław clinic dates the report to UODO to September 10. The company adds that it also reported to the cybercrime bureau, CSIRT NASK, the e-Health Center, and the social insurance institution. Its notice does not date those other reports.

## Timeline

### 2026-08-22 to 2026-08-23 — Data Theft

The attacker exploits the flaw and moves the database archive out, according to the Inowrocław clinic.

### 2026-09-09 — Detection and First Reports

The attack is found overnight. The flaw is removed the same day. Qbusoft says it notifies UODO and police; the clinic gives September 10 for the report to UODO.

### 2026-09-24 — Public Disclosure

The Inowrocław clinic informs its patients. Press reports follow, and Gawkowski criticizes Qbusoft on social media.

### 2026-09-25 — Regulator Announces Inspection

UODO says it will inspect Qbusoft. Zaufana Trzecia Strona publishes the claim of 5 million patients.

### 2026-09-28 — Vendor Notice Updated

Qbusoft confirms the theft of personal data but not of medical documentation.

### 2026-11-03 — Lookup Tool Reported

CyberDefence24 reports that people can check whether their PESEL number is in the Medyc data on bezpiecznedane.gov.pl.

### 2026-11-28 — Still No Official Count

CyberDefence24 reports that public bodies have not confirmed the scale. No result of UODO's inspection was found as of December 25.

## Remediation & Mitigation

**Vendor measures.** According to the Inowrocław clinic, Qbusoft removed the flaw on the day of detection, restricted database permissions, replaced passwords and technical secrets, and added constant monitoring.

**Patients.** Polish guidance recommends blocking the PESEL number, which can be done free of charge in the mObywatel app or on gov.pl. The government lookup site shows whether a number is in the data set, but not which records were taken. That information has to come from the clinic. Treat unexpected calls, text messages, and emails that mention treatment with caution.

**Clinics using Medyc.** Ask the vendor in writing which patients and record types are affected, including photos and PDF files. Record the answers and dates, and assess the duty to notify the regulator and patients. The vendor's public notice alone does not settle whether medical documentation was taken.

**Software vendors.** As general practice, use parameterized database queries and test for injection flaws, and give the application account only the database rights it needs. Alert on bulk exports, and keep encryption keys apart from the data they protect. These points are general and do not come from an official report on this case.

## Sources & References

- [Qbusoft: Komunikaty o bezpieczeństwie danych](https://medyc.pl/komunikaty/) — Qbusoft, 2026-09-28
- [UODO: Miliony Polaków poszkodowane. Po nowym wycieku danych medycznych PUODO zapowiada kontrolę](https://uodo.gov.pl/pl/138/4585) — UODO, 2026-09-25
- [Terapia Inowrocław: Zawiadomienie o naruszeniu ochrony danych osobowych](https://terapia-inowroclaw.pl/aktualnosci/zawiadomienie-o-naruszeniu-ochrony-danych-osobowych/) — Terapia Inowrocław, 2026-09-24
- [Centrum Medyczne U Lekarzy: Informacja dotycząca naruszenia bezpieczeństwa danych osobowych Pacjentów Centrum Medycznego U Lekarzy](https://ulekarzy.pl/informacja-dotyczaca-naruszenia-bezpieczenstwa-danych-osobowych/) — Centrum Medyczne U Lekarzy, 2026-10-14
- [Zaufana Trzecia Strona: Sprawcy ataku na system Medyc twierdzą, że ukradli dane 5 milionów pacjentów i 8 milionów zdjęć](https://zaufanatrzeciastrona.pl/post/sprawcy-ataku-na-system-medyc-twierdza-ze-ukradli-dane-5-milionow-pacjentow-i-8-milionow-zdjec/) — Zaufana Trzecia Strona, 2026-09-25
- [RMF24: Wyciek danych medycznych Polaków. Ustalenia RMF FM](https://www.rmf24.pl/fakty/polska/news-wyciek-danych-medycznych-polakow-ustalenia-rmf-fm,nIdn,1019148) — RMF24, 2026-09-25
- [The Record: Cyberattack on Polish medical software provider exposes patient data](https://therecord.media/poland-cyberattack-medical-medyc) — The Record, 2026-09-28
- [Help Net Security: Hackers exploit SQL injection flaw to steal patient data from Polish medical software provider](https://www.helpnetsecurity.com/2026/09/29/qbusoft-medyc-data-breach-poland/) — Help Net Security, 2026-09-29
- [CyberDefence24: Duży wyciek danych medycznych z Medyc. Sprawdź, czy Cię dotyczy](https://cyberdefence24.pl/cyberbezpieczenstwo/wycieki-danych/duzy-wyciek-danych-medycznych-z-medyc-sprawdz-czy-cie-dotyczy) — CyberDefence24, 2026-11-03
- [CyberDefence24: Duże wycieki danych medycznych Polaków. Wciąż mało konkretów \[OPINIA\]](https://cyberdefence24.pl/cyberbezpieczenstwo/wycieki-danych/duze-wycieki-danych-medycznych-polakow-wciaz-malo-konkretow-opinia) — CyberDefence24, 2026-11-28

---
eventId: TP-2026-0315
title: "7-Eleven Franchisee Document Data Breach Claimed by ShinyHunters, April 2026"
date: 2026-04-08
attackType: data breach
severity: high
sector: Retail & convenience
geography: United States
threatActor: ShinyHunters
attributionConfidence: A3
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: dangermouse-bot
generatedDate: 2026-06-05
cves: []
relatedSlugs:
  - "shinyhunters"
  - "hims-hers-shinyhunters-breach-2026"
tags:
  - data-breach
  - extortion
  - shinyhunters
  - franchisee-data
  - retail
  - personal-information
sources:
  - url: "https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/4fe778c0-a3a9-4dbe-8e79-2c229ac5c36b.html"
    publisher: "Maine Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/7-eleven-confirms-data-breach-claimed-by-the-shinyhunters-gang"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.techradar.com/pro/security/7-eleven-confirms-cyberattack-says-personal-information-may-have-been-hit"
    publisher: "TechRadar"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://haveibeenpwned.com/Breach/7-Eleven"
    publisher: "Have I Been Pwned"
    publisherType: community
    reliability: R2
    publicationDate: "2026-05-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/05/26/7-eleven-data-breach-affects-over-185000-peoples-personal-data/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/185000-likely-impacted-by-7-eleven-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://news.bloomberglaw.com/litigation/7-eleven-sued-after-shinyhunters-says-it-leaked-600-000-records"
    publisher: "Bloomberg Law"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "7-Eleven said an unauthorized third party gained access to systems used to store franchisee documents."
---

## Summary

7-Eleven says an unauthorized party gained access on April 8, 2026 to systems it uses to store franchisee documents. The extortion group ShinyHunters claimed the theft on April 17 and published a 9.4 GB archive after the company did not pay.

7-Eleven's filing with the Maine Attorney General leaves the total number of affected people blank and lists two Maine residents. The widely quoted figure of about 185,000 comes from Have I Been Pwned, which counted 185,300 unique email addresses in the published data. It is not a company figure.

## Technical Analysis

**Confirmed by 7-Eleven.** The company discovered the intrusion on the day it happened and brought in an outside cybersecurity firm. TechCrunch, citing the Maine filing, quotes its chief information security officer describing the target as an internal server holding franchisee documents. The company has not said how the attacker got in.

**Claimed by ShinyHunters.** The group said it took more than 600,000 records from 7-Eleven's Salesforce environment, including personal information and internal corporate data. 7-Eleven has not confirmed that Salesforce was involved, and its own description of the affected system does not mention it. The 600,000 figure counts records, not people.

**Seen in the leaked data.** Have I Been Pwned says the published files are consistent with the company's statement that the breach was limited to franchisee document systems.

## Attack Chain

### Stage 1: Initial Access

Not disclosed.

### Stage 2: Access to Franchisee Documents

On April 8 the attacker reached systems used to store franchisee documents.

### Stage 3: Extortion

ShinyHunters listed the company on its leak site on April 17 and set an April 21 deadline for payment.

### Stage 4: Publication

The group released a 9.4 GB archive about a day after the deadline, according to TechRadar. SecurityWeek reports it also offered the data for sale on a Russian-language hacking forum.

## Impact Assessment

The people affected are connected to franchise paperwork. No source consulted reports that payment systems, store operations or loyalty accounts were compromised.

Have I Been Pwned lists names, email addresses, phone numbers, physical addresses and dates of birth, with further fields in a small number of records. TechCrunch reports that 7-Eleven's Massachusetts filing lists Social Security and driver's license numbers. How many people had those numbers exposed is not stated.

Two proposed class actions were filed in the Northern District of Texas, Bloomberg Law reported on June 1. Their claims are allegations and repeat the group's figure of 600,000 records.

## Attribution

ShinyHunters claimed the attack and published the data. Have I Been Pwned describes the event as part of the group's "pay or leak" extortion activity. 7-Eleven's Maine filing names no attacker. BleepingComputer notes that the group had been targeting Salesforce customers for about a year, which fits its account of this theft but does not prove it.

## Timeline

### 2026-04-08 — Intrusion and discovery

The Maine filing gives this date for both.

### 2026-04-17 — ShinyHunters claim

The group says it holds more than 600,000 records.

### 2026-04-21 — Payment deadline

The date the group set for a deal, followed by release of the archive.

### 2026-05-01 — Letters sent

7-Eleven begins written notice to affected people.

### 2026-05-15 — State filings

The company reports the breach to several states, according to BleepingComputer.

### 2026-05-24 — Have I Been Pwned listing

The service adds 185,300 accounts.

## Remediation & Mitigation

7-Eleven is offering 24 months of identity-theft protection and monitoring through IDX. Anyone who has applied for or held a 7-Eleven franchise can check their email address at Have I Been Pwned, place a credit freeze if a Social Security number may be involved, and be suspicious of messages that quote franchise paperwork.

Organizations that hold applicant or franchise files should limit who can reach them, require phishing-resistant multifactor authentication, alert on bulk downloads, and delete applications they no longer need. A threat actor's record count should not be reported as a number of victims.

## Sources & References

- [Maine Attorney General: Data Breach Notifications, 7-Eleven, Inc.](https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/4fe778c0-a3a9-4dbe-8e79-2c229ac5c36b.html) — Maine Attorney General, 2026-05-15
- [BleepingComputer: 7-Eleven confirms data breach claimed by the ShinyHunters gang](https://www.bleepingcomputer.com/news/security/7-eleven-confirms-data-breach-claimed-by-the-shinyhunters-gang) — BleepingComputer, 2026-05-19
- [TechRadar: 7-Eleven confirms cyberattack, says personal information may have been hit](https://www.techradar.com/pro/security/7-eleven-confirms-cyberattack-says-personal-information-may-have-been-hit) — TechRadar, 2026-05-19
- [Have I Been Pwned: 7-Eleven Data Breach](https://haveibeenpwned.com/Breach/7-Eleven) — Have I Been Pwned, 2026-05-24
- [TechCrunch: 7-Eleven data breach affects over 185,000 people's personal data](https://techcrunch.com/2026/05/26/7-eleven-data-breach-affects-over-185000-peoples-personal-data/) — TechCrunch, 2026-05-26
- [SecurityWeek: 185,000 Likely Impacted by 7-Eleven Data Breach](https://www.securityweek.com/185000-likely-impacted-by-7-eleven-data-breach/) — SecurityWeek, 2026-05-26
- [Bloomberg Law: 7-Eleven Sued After ShinyHunters Says It Leaked 600,000 Records](https://news.bloomberglaw.com/litigation/7-eleven-sued-after-shinyhunters-says-it-leaked-600-000-records) — Bloomberg Law, 2026-06-01

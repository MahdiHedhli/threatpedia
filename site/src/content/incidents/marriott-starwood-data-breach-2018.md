---
eventId: TP-2018-0001
title: "Marriott International Starwood Reservation System Breach"
date: 2018-11-30
attackType: Data Breach
severity: critical
sector: Hospitality
geography: Global
threatActor: "China-linked operators"
attributionConfidence: A1
attributionRationale: "U.S. Secretary of State Mike Pompeo in December 2018 and Attorney General William Barr in February 2020 publicly attributed the breach to China. The rating covers the country only. The officials named no group, no charges over this breach are cited, and Marriott's chief executive said the company did not know who was responsible."
reviewStatus: under_review
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "equifax-data-breach-2017"
tags:
  - data-breach
  - hospitality
  - marriott
  - starwood
  - payment-card
  - passport
  - espionage
  - acquisition
sources:
  - url: "https://nsarchive.gwu.edu/media/20195/ocr"
    publisher: "Marriott International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/CHRG-116shrg36304/html/CHRG-116shrg36304.htm"
    publisher: "U.S. Government Publishing Office"
    publisherType: government
    reliability: R1
    publicationDate: "2019-03-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://marriott.gcs-web.com/news-releases/news-release-details/marriott-announces-starwood-guest-reservation-database-security"
    publisher: "Marriott International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-11-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://marriott.gcs-web.com/node/28411"
    publisher: "Marriott International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-01-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.csoonline.com/article/2096365/marriott-admits-it-falsely-claimed-for-five-years-it-was-using-encryption-during-2018-breach.html"
    publisher: "CSO Online"
    publisherType: media
    reliability: R2
    publicationDate: "2024-04-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.ftc.gov/node/86484"
    publisher: "Federal Trade Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2024-10-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ftc.gov/news-events/news/press-releases/2024/12/ftc-finalizes-order-marriott-starwood-requiring-them-implement-robust-data-security-program-address"
    publisher: "Federal Trade Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2024-12-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.wired-gov.net/wg/news.nsf/print/ICO+fines+Marriott+International+Inc+18.4million+for+failing+to+keep+customers+personal+data+secure+02112020091000"
    publisher: "WiredGov"
    publisherType: media
    reliability: R2
    publicationDate: "2020-10-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military"
    publisher: "U.S. Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2020-02-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/us-believes-chinese-intelligence-behind-marriott-hack"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2018-12-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.alstonprivacy.com/suite-victory-marriott-finally-checks-out-of-court/"
    publisher: "Alston & Bird"
    publisherType: research
    reliability: R2
    publicationDate: "2025-06-09"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK Information Commissioner's Office says the attacker installed a web shell on a device in the Starwood system in 2014."
  - techniqueId: "T1003"
    techniqueName: "OS Credential Dumping"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Marriott's chief executive testified that investigators found Mimikatz, a tool that searches device memory for usernames and passwords."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "The UK Information Commissioner's Office says harvested credentials were used to access and export the Starwood reservation database."
  - techniqueId: "T1560"
    techniqueName: "Archive Collected Data"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Marriott's chief executive testified that investigators recovered two deleted files that had been compressed and encrypted."
---

## Summary

On November 30, 2018, Marriott International announced that an intruder had been in the network of its Starwood hotel business since 2014 and had reached the Starwood guest reservation database. Marriott bought Starwood in September 2016, so the intrusion began before the purchase and went on for almost two years after it.

Marriott first said up to about 500 million guests could be affected. It later set an upper limit of about 383 million guest records. U.S. and UK regulators use 339 million. The data included about 5.25 million unencrypted passport numbers.

Senior U.S. officials have blamed China. Marriott's chief executive told the U.S. Senate in March 2019 that the company did not know who was behind it.

In April 2024, Marriott corrected a long-standing claim: card numbers and some passport numbers that it had described as encrypted had been protected only with SHA-1, a hashing method.

## Technical Analysis

The UK Information Commissioner's Office (ICO) says the attacker placed a web shell on a device in the Starwood system in 2014. That gave remote access, which was used to install malware and reach other devices with high privileges. More tools collected login details for other users. The attacker then used those details to open and export the reservation database.

Marriott's testimony to the Senate describes how it was found:

- On September 7, 2018, IBM Guardium, a database monitoring tool, raised an alert. An administrator's account had asked for the number of rows in a table, and the person who owned the account had not run the query. Accenture, which managed the database, told Marriott the next day.
- On September 17, investigators found a remote access trojan.
- In early October, they found Mimikatz, which searches a device's memory for usernames and passwords.
- On November 13, they found traces of two deleted files that had been compressed and encrypted. They decrypted them on November 19 and confirmed that the files held guest data.

Marriott said there was evidence that the two files may have been taken out of the Starwood network.

## Attack Chain

### Stage 1: Web Shell

The attacker put a web shell on a Starwood device. Marriott found evidence of the intruder on the network from July 2014. The sources cited here do not say how the attacker first got in.

### Stage 2: Malware and Remote Access

Malware, including a remote access trojan, gave the attacker privileged access to more devices.

### Stage 3: Credential Theft

Tools such as Mimikatz collected usernames and passwords.

### Stage 4: Database Export

The attacker used stolen credentials to reach the reservation database and export guest data.

### Stage 5: Packaging and Possible Removal

Data was placed in compressed, encrypted files that were later deleted. Marriott said they had potentially been removed from the network.

## Impact Assessment

Marriott said some guests had more than one record, so the number of people is lower than the number of records. Its January 2019 update gave these figures:

- about 5.25 million unencrypted passport numbers
- about 20.3 million passport numbers it called encrypted
- about 8.6 million payment cards it called encrypted, of which about 354,000 had not expired as of September 2018

In March 2019, its chief executive put the card figure at about 9.1 million, plus possibly several thousand unencrypted numbers. Other data included names, contact details, and arrival and departure information.

**The encryption claim was wrong.** Marriott had said that AES-128 encryption protected the card numbers. CSO Online reported that its lawyers told a U.S. court on April 10, 2024 that AES-128 had not been in use. Marriott then updated its 2018 and 2019 notices to say that the card numbers and some passport numbers had been protected with SHA-1. Card and passport numbers follow known patterns, so hashes of them can be much easier to reverse than properly encrypted data.

Penalties and court cases:

- **United Kingdom.** The ICO fined Marriott £18.4 million on October 30, 2020. The fine covers only the period from May 25, 2018, when the General Data Protection Regulation took effect.
- **U.S. states.** In October 2024, Marriott agreed to pay $52 million to 49 states and the District of Columbia.
- **Federal Trade Commission (FTC).** An order made final on December 20, 2024 requires a full security program and limits on how long data is kept. It covers three breaches, not only this one, and carries no FTC fine.
- **Class action.** On June 3, 2025, a U.S. appeals court threw out class certification for the second time. It said guests had agreed to waive class actions.

## Attribution

Secretary of State Mike Pompeo said in December 2018 that the U.S. government believed China was behind the theft. AFP reported that the hackers were thought to work for China's Ministry of State Security. In February 2020, Attorney General William Barr listed the Marriott intrusion among thefts of Americans' data that he attributed to China. He was announcing charges over the [2017 Equifax breach](/incidents/equifax-data-breach-2017/), and those charges do not cover Marriott.

The sources cited here show no charges for the Marriott breach. The ICO called the attacker unknown.

## Timeline

### 2014-07 — Intruder on the Starwood Network

Marriott's investigation later finds evidence of access from this month.

### 2016-09-23 — Marriott Buys Starwood

The purchase closes with the intruder still in the network.

### 2018-09-07 — Alert Raised

A monitoring tool flags an unusual database query. Marriott is told the next day.

### 2018-10-29 — FBI Contacted

Marriott gives the FBI information about the attacker's tools.

### 2018-11-19 — Guest Data Confirmed

Investigators decrypt the two recovered files.

### 2018-11-30 — Breach Announced

Marriott gives a first estimate of up to about 500 million guests.

### 2018-12-18 — Database Retired

Marriott stops using the Starwood database for business operations.

### 2019-01-04 — Figures Revised

The upper limit falls to about 383 million records.

### 2020-10-30 — UK Fine

The ICO fines Marriott £18.4 million.

### 2024-04-17 — Encryption Claim Corrected

Marriott adds the SHA-1 correction to its earlier notices.

### 2024-10-09 — U.S. Settlements Announced

The FTC and the states announce their settlements.

### 2024-12-20 — FTC Order Final

The FTC finalizes its order.

### 2025-06-03 — Class Certification Reversed

The appeals court rules for Marriott.

## Remediation & Mitigation

Marriott offered guests a year of free web monitoring. Under the FTC order, U.S. customers must also have a link to ask for their data to be deleted, and Marriott must review loyalty accounts on request and restore stolen points. Guests who stayed at a Starwood hotel on a reservation made on or before September 10, 2018 should treat their card and passport details from that time as exposed, whatever the earlier notices said about encryption.

General steps for organizations:

- Look for existing intruders before and soon after buying a company, not only for missing controls.
- Monitor database queries by administrator accounts, and confirm unusual ones with the account owner.
- Require multifactor authentication for privileged accounts, and separate reservation systems from the rest of the network.
- Check in the live system that sensitive fields are encrypted as claimed. A plain hash is not a substitute.
- Delete passport and card data when it is no longer needed.

A correction made on 2026-12-24 removed an FTC order dated 2020 and a statement that card numbers were encrypted, because the sources show both to be wrong.

## Sources & References

- [Marriott International: Testimony of Arne Sorenson Before the Senate Permanent Subcommittee on Investigations](https://nsarchive.gwu.edu/media/20195/ocr) — Marriott International, 2019-03-07
- [U.S. Government Publishing Office: Examining Private Sector Data Breaches (Senate Hearing 116-40)](https://www.govinfo.gov/content/pkg/CHRG-116shrg36304/html/CHRG-116shrg36304.htm) — U.S. Government Publishing Office, 2019-03-07
- [Marriott International: Marriott Announces Starwood Guest Reservation Database Security Incident](https://marriott.gcs-web.com/news-releases/news-release-details/marriott-announces-starwood-guest-reservation-database-security) — Marriott International, 2018-11-30
- [Marriott International: Marriott Provides Update on Starwood Database Security Incident](https://marriott.gcs-web.com/node/28411) — Marriott International, 2019-01-04
- [CSO Online: Marriott admits it falsely claimed for five years it was using encryption during 2018 breach](https://www.csoonline.com/article/2096365/marriott-admits-it-falsely-claimed-for-five-years-it-was-using-encryption-during-2018-breach.html) — CSO Online, 2024-04-29
- [Federal Trade Commission: FTC Takes Action Against Marriott and Starwood Over Multiple Data Breaches](https://www.ftc.gov/node/86484) — Federal Trade Commission, 2024-10-09
- [Federal Trade Commission: FTC Finalizes Order with Marriott and Starwood Requiring Them to Implement a Robust Data Security Program to Address Security Failures](https://ftc.gov/news-events/news/press-releases/2024/12/ftc-finalizes-order-marriott-starwood-requiring-them-implement-robust-data-security-program-address) — Federal Trade Commission, 2024-12-20
- [WiredGov: ICO fines Marriott International Inc £18.4million for failing to keep customers' personal data secure](https://www.wired-gov.net/wg/news.nsf/print/ICO+fines+Marriott+International+Inc+18.4million+for+failing+to+keep+customers+personal+data+secure+02112020091000) — WiredGov, 2020-10-30
- [U.S. Department of Justice: Attorney General William P. Barr Announces Indictment of Four Members of China's Military for Hacking into Equifax](https://www.justice.gov/archives/opa/speech/attorney-general-william-p-barr-announces-indictment-four-members-china-s-military) — U.S. Department of Justice, 2020-02-10
- [SecurityWeek: U.S. Believes Chinese Intelligence Behind Marriott Hack](https://www.securityweek.com/us-believes-chinese-intelligence-behind-marriott-hack) — SecurityWeek, 2018-12-13
- [Alston & Bird: Suite Victory: Marriott Finally Checks Out of Court](https://www.alstonprivacy.com/suite-victory-marriott-finally-checks-out-of-court/) — Alston & Bird, 2025-06-09

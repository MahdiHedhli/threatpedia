---
eventId: "TP-2026-0530"
title: "Florida Driver Records Breached Through Compromised Police Credentials (September 2026)"
date: 2026-09-04
attackType: "Data Breach"
severity: high
sector: "Government"
geography: "United States"
threatActor: "ShinyHunters (claimed)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
  - "idscan-veriscan-breach-2026"
  - "fbi-fbijobs-peoplesoft-shinyhunters-breach-2026"
tags:
  - "florida"
  - "flhsmv"
  - "david-database"
  - "driver-license"
  - "government"
  - "law-enforcement"
  - "stolen-credentials"
  - "shinyhunters"
  - "extortion"
  - "data-breach"
sources:
  - url: "https://content.govdelivery.com/accounts/FLHSMV/bulletins/42f4dc7"
    publisher: "Florida Department of Highway Safety and Motor Vehicles"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cyberflorida.org/critical-infrastructure-bulletins/ci-bulletin-vol-2-issue-17-nov-3-2026"
    publisher: "Cyber Florida"
    publisherType: research
    reliability: R2
    publicationDate: "2026-11-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/florida-confirms-dmv-database-breached-via-stolen-police-account"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.wcjb.com/2026/09/10/florida-database-breached-incident-not-ongoing-state-agency-confirms/"
    publisher: "WCJB"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://kfdm.com/news/nation-world/florida-driver-database-breached-hack-through-compromised-police-credentials-plant-city-police-200000-florida-driver-records-shinyhunters-flhsmv-driver-license-cyberattack-data-breach-compromised-"
    publisher: "KFDM"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://hackread.com/florida-dmv-breach-shinyhunters-leak-ssn-cards-licenses/"
    publisher: "Hackread"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/09/16/hackers-publish-thousands-of-drivers-data-after-breaching-florida-motor-vehicle-database/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberinsider.com/shinyhunters-claims-breach-of-florida-dmv-threatens-data-leak/"
    publisher: "CyberInsider"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-08"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://settlementinsight.com/dmv-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The Florida Department of Highway Safety and Motor Vehicles says a malicious actor used compromised credentials to access department records on September 4, 2026."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "ShinyHunters listed the Florida agency on its leak site with a September 11 deadline, and TechCrunch reported on September 16 that the group had published files because the victim did not pay. No ransom amount is reported in the sources reviewed."
---

## Summary

On September 4, 2026, an intruder used compromised police credentials to reach driver and vehicle records held by the State of Florida. The Florida Department of Highway Safety and Motor Vehicles (FLHSMV) has confirmed the breach. It says the credentials belonged to a single user at the Plant City Police Department and had been improperly stored on the employee's personal device.

News reports identify the system as DAVID, the Driver and Vehicle Information Database. Police and other authorized agencies use it to look up drivers and vehicles.

**Confirmed by the state:** the date, the use of compromised credentials, and the types of data involved, including images of documents. The state has not said how many people are affected.

**Claimed by the attackers:** the ShinyHunters extortion group says it took more than 200,000 driver records. It later published a large set of files, which Hackread and TechCrunch examined. FLHSMV has not confirmed the number or commented on the published files.

The department began mailing letters in October and is offering one year of free credit monitoring.

## Technical Analysis

The state and the attackers describe the start of the intrusion in different ways.

**The state's account.** BleepingComputer quotes FLHSMV as saying that an international cybercriminal organization was behind the breach. The department traced the access to one Plant City Police Department user. Its public notice of October 16 says only that a malicious actor used compromised credentials and that the department moved quickly to contain the activity.

**The group's account.** ShinyHunters has not been consistent. It first told reporters that it had used a flaw in the password reset process to get into several accounts, which it said included accounts of department staff and at least one linked to the FBI. It later told Hackread that the first login came from credentials collected by information-stealing malware, and that weak password recovery then gave it more accounts. The later version is closer to the state's account, in which the login had been kept on a personal device, but the state has not mentioned malware.

FLHSMV has not confirmed that more than one account was used, that password recovery was abused, or that any federal account was involved. The department has not said whether the login was protected by multi-factor authentication.

Many separate agencies use DAVID. In a shared system of this kind, the safety of statewide records depends on how logins are protected and monitored at every agency.

## Attack Chain

### Stage 1: Compromise of a police login

The state says the credentials of one Plant City Police Department user were compromised and that they had been stored on a personal device. It has not said how they were taken. ShinyHunters says information-stealing malware collected them.

### Stage 2: Access to state records

The intruder signed in and reached department records on September 4. ShinyHunters told BleepingComputer that it had begun collecting records on September 3. The state gives only the later date.

### Stage 3: Bulk collection

According to the group, it worked through record numbers in order and saved the pages and images attached to them. The state has not described how the data was copied.

### Stage 4: Extortion

The group listed the State of Florida on its leak site on September 7 and set a deadline of September 11.

### Stage 5: Publication

Hackread was examining material supplied by the group by September 14. TechCrunch reported on September 16 that the group had published hundreds of thousands of files, saying the state had not paid.

## Impact Assessment

**What the state says was exposed.** The October notice lists driver license data, motor vehicle data, document images, and other personal information. FLHSMV says it has no evidence of misuse.

**What reporters found in the files.** Accounts differ. Hackread described a compressed archive of about 52.3 GB with 612,982 ZIP files. It saw scans of Social Security cards, driver's licenses from the United States and other countries, residence and work permits, and vehicle ownership papers, many of them unredacted. Hackread cautioned that the number of files is not the number of people, because one person or transaction can have several. TechCrunch, which also saw a copy, described mostly vehicle ownership certificates with names, addresses, and vehicle identification numbers, and a smaller number of files with Social Security numbers, passports, and immigration papers. Unlike Hackread, it said the data did not appear to include driver's licenses. The state has not verified the files.

**How many people.** As of December 25, 2026, no official figure had been found. Settlement Insight, updated on December 9, also reported that the number was unconfirmed. The figure of 200,000 comes only from the attackers.

**Who may be affected.** Letters go to current holders of Florida licenses and ID cards whose data may be involved. The department issued a public substitute notice as well, because it may not have current addresses for people who no longer hold one or who once titled a vehicle in the state. Former residents could therefore be affected without receiving a letter.

**Why document images matter.** A password can be changed, but a scan of an identity document stays useful to criminals for years. It can support false applications for credit, accounts, or benefits.

**Lawsuits.** Settlement Insight found no class action over this breach in federal court as of November 24, 2026. Its search did not cover Florida state courts.

## Attribution

FLHSMV blames an international cybercriminal organization and has not named it. ShinyHunters claimed the attack, showed reporters a screenshot, and listed the state on its site. Cyber Florida wrote in November that the group may be responsible and noted that the department had not named it.

The claim is credible because the group announced the breach before the state confirmed it. It still rests on the group's own statements. The [ShinyHunters profile](/threat-actors/shinyhunters/) covers the arrests and charges linked to that name. None of the sources reviewed here ties a named defendant to the Florida breach.

The group said this breach is separate from the [IDScan.net exposure](/incidents/idscan-veriscan-breach-2026/) of driver's license scans, which came to light around the same time.

The state has not accused the police employee of taking part in the theft. Its statement concerns how the credentials were stored.

## Timeline

### 2026-09-03 — Collection begins, according to the group

ShinyHunters says it started to go through record numbers.

### 2026-09-04 — State learns of the breach

FLHSMV says the access took place and was discovered on this date, and that it was quickly contained.

### 2026-09-07 — Leak site listing

ShinyHunters lists the State of Florida and sets a deadline of September 11.

### 2026-09-10 — Agency confirms the breach

WCJB reports the department's confirmation that a police employee's credentials were used.

### 2026-09-11 — Written statement reported

BleepingComputer publishes the department's statement along with the group's claims.

### 2026-09-14 — Files examined

Hackread reports on the contents of an archive supplied by the group.

### 2026-09-16 — Files published

TechCrunch reports that ShinyHunters has published hundreds of thousands of files.

### 2026-10-16 — Public notice

FLHSMV describes the types of data involved, announces letters, and offers credit monitoring.

### 2026-11-03 — Cyber Florida bulletin

Cyber Florida summarizes the breach and advises agencies to audit credentials that give access to shared systems.

## Remediation & Mitigation

FLHSMV reported the breach to the Florida Attorney General. It is working with the Florida Digital Service and the Florida Department of Law Enforcement, and the investigation is criminal.

**For current and former Florida drivers:**

- If you receive a letter, use the offer in it. It covers one year of identity and credit monitoring through Sontiq, a TransUnion company, with up to $1 million in identity theft insurance.
- If you have moved or given up a Florida license, do not wait for a letter. The October notice gives the department's contact details.
- Consider a free credit freeze with Equifax, Experian, and TransUnion.
- Be wary of messages about your license, vehicle title, or tolls that quote real details.

**For agencies with access to shared government databases.** Cyber Florida recommends that they:

- audit credentials shared between governments, and prohibit unencrypted storage of state database logins on local devices
- require phishing-resistant multi-factor authentication and device checks for access to central databases
- change credentials promptly for accounts that connect to shared law enforcement systems

**For operators of such databases**, these general controls limit what one stolen login can do:

- Set lookup limits that match normal police work, and alert on sequential or bulk queries.
- Restrict access to managed devices or agency networks.
- Remove security questions from account recovery, and require the user's own agency to approve resets.

## Sources & References

- [Florida Department of Highway Safety and Motor Vehicles: Public Notice Regarding September Security Incident](https://content.govdelivery.com/accounts/FLHSMV/bulletins/42f4dc7) — Florida Department of Highway Safety and Motor Vehicles, 2026-10-16
- [Cyber Florida: Critical Infrastructure Bulletin, Vol. 2, Issue 17](https://www.cyberflorida.org/critical-infrastructure-bulletins/ci-bulletin-vol-2-issue-17-nov-3-2026) — Cyber Florida, 2026-11-03
- [BleepingComputer: Florida confirms DMV database breached via stolen police account](https://bleepingcomputer.com/news/security/florida-confirms-dmv-database-breached-via-stolen-police-account) — BleepingComputer, 2026-09-11
- [WCJB: Florida database breached; Incident not ongoing, state agency confirms](https://www.wcjb.com/2026/09/10/florida-database-breached-incident-not-ongoing-state-agency-confirms/) — WCJB, 2026-09-10
- [KFDM: Florida driver database hacked through compromised police credentials, state says](https://kfdm.com/news/nation-world/florida-driver-database-breached-hack-through-compromised-police-credentials-plant-city-police-200000-florida-driver-records-shinyhunters-flhsmv-driver-license-cyberattack-data-breach-compromised-) — KFDM, 2026-09-14
- [Hackread: Florida Confirms DMV Breach as ShinyHunters Leak Exposes SSN Cards and Licenses](https://hackread.com/florida-dmv-breach-shinyhunters-leak-ssn-cards-licenses/) — Hackread, 2026-09-14
- [TechCrunch: Hackers publish thousands of drivers' data after breaching Florida motor vehicle database](https://techcrunch.com/2026/09/16/hackers-publish-thousands-of-drivers-data-after-breaching-florida-motor-vehicle-database/) — TechCrunch, 2026-09-16
- [CyberInsider: ShinyHunters claims breach of Florida DMV, threatens data leak](https://cyberinsider.com/shinyhunters-claims-breach-of-florida-dmv-threatens-data-leak/) — CyberInsider, 2026-09-08
- [Settlement Insight: DMV Data Breach Lawsuit: Florida Letters, Oregon and California Cases](https://settlementinsight.com/dmv-data-breach-lawsuit) — Settlement Insight, 2026-12-09

---
eventId: "TP-2026-0405"
title: "IDScan.net VeriScan Breach and Sale of Driver's License Scans (2026)"
date: 2026-09-01
attackType: "Data Breach"
severity: critical
sector: "Technology"
geography: "United States and Canada"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "idscan-net"
  - "veriscan"
  - "nexus"
  - "drivers-licenses"
  - "identity-documents"
  - "identity-verification"
  - "data-breach"
  - "third-party-risk"
  - "canada"
sources:
  - url: "https://idscan.net/notification-data-security-incident/"
    publisher: "IDScan.net"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.mass.gov/doc/2026-1577-idscannet/download"
    publisher: "Commonwealth of Massachusetts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_260921/"
    publisher: "Office of the Privacy Commissioner of Canada"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.schatz.senate.gov/imo/media/doc/nexus_breach_letter.pdf"
    publisher: "Office of U.S. Senator Brian Schatz"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2026/09/fbi-probes-service-selling-153m-drivers-licenses/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R1
    publicationDate: "2026-09-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://krebsonsecurity.com/2026/12/lawmakers-probe-data-security-at-id-verification-firms/"
    publisher: "Krebs on Security"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://this.weekinsecurity.com/idscan-confirms-hackers-stole-millions-of-drivers-licenses-during-data-breach/"
    publisher: "this week in security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.claimdepot.com/data-breach/idscannet-2026"
    publisher: "ClaimDepot"
    publisherType: media
    reliability: R3
    publicationDate: "2026-09-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/idscan-confirms-breach-tied-to-153-million-stolen-drivers-licenses"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://topclassactions.com/lawsuit-settlements/lawsuit-news/hertz-class-action-lawsuit-alleges-renters-drivers-license-images-were-stolen-sold/"
    publisher: "Top Class Actions"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-16"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1530"
    techniqueName: "Data from Cloud Storage"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "IDScan.net said an unauthorized third party gained access to part of its cloud environment and may have accessed or copied customer information stored in cloud accounts."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "The Nexus service sold access to license scans that Krebs on Security traced to IDScan.net; the company has not described the seller's role in the intrusion."
---

## Summary

IDScan.net, a Louisiana company that checks identity documents for other businesses, says an unauthorized party had access to part of its cloud environment from April 4 to September 2, 2026. The company limits the incident to VeriScan, its platform for scanning and recording visitors' IDs. The exposed information may include names, contact details, dates of birth, and the numbers of driver's licenses, passports, and other government documents.

The breach became public on September 1, when Krebs on Security reported on Nexus, a dark web service that sold access to scanned identity documents. The seller claimed more than 153 million driver's licenses from the United States and Canada. Krebs checked samples and concluded that the images appeared to come from IDScan.net. The FBI's New Orleans office opened an investigation.

Two very different totals are in circulation, and they come from different parties. The 153 million figure is the seller's claim about license records. IDScan.net's own filings with state regulators estimate 13 million people, or a range of 13 to 15 million. The company has not publicly explained the difference.

## Technical Analysis

**What the company has said.** IDScan.net received information on or around September 1 that data may have been accessed without authorization. Its first notice, dated September 4, said a third party may have accessed or copied customer information stored in accounts on its cloud, and listed names and government ID numbers. An update on September 29 added the access window, named VeriScan, and widened the list of data types. It also said the exposed fields vary from person to person because each business configures the product differently. No other IDScan.net product has been identified as involved.

The company has not disclosed how the intruder got in. In a filing with the Illinois attorney general, described by the newsletter this week in security, it said it had further restricted access to its programming interfaces, including for client accounts. That is a response measure. It does not establish that the interfaces were the way in.

**What the seller claimed.** Nexus was advertised on the Exploit forum. Besides the licenses, its operator listed more than 10 million ID cards, more than 3 million travel documents, and at least 579,000 medical cards. The operator said the data had been copied continuously for more than a year from a major identity verification company, without naming it. That is longer than the five-month window IDScan.net has given.

**What reporters could check.** Krebs found their own license in the service and the licenses of several people who agreed to be searched. Nine people confirmed that they had traveled at about the time shown on their scans. Several records matched visits to Hertz rental counters, and another matched a Las Vegas dispensary. An empty search returned roughly 11.5 million pages at about 15 results each, and the license count grew by almost 400,000 in a day. Those observations support the seller's claim to hold a very large set of records. They do not show how many different people are in it.

IDScan.net's notice lists document numbers but does not say that images of documents were taken. BleepingComputer pointed out the same omission in the first version.

## Attack Chain

### Stage 1: Entry to the cloud environment

An unauthorized party gained access to part of IDScan.net's cloud. The company's notice gives April 4, 2026 as the start. The state filings described by this week in security and ClaimDepot give April 1. The method is not public.

### Stage 2: Collection of ID records

Information in customer accounts on the VeriScan platform was accessed and may have been copied until September 2.

### Stage 3: Sale through a search service

Scans that Krebs traced to IDScan.net were offered through Nexus, where buyers could search for individual people. It is not known whether the operator of Nexus also carried out the intrusion.

### Stage 4: Service withdrawn, data still at large

Nexus went offline within hours of the first report. BleepingComputer later saw several sellers claiming to have the full database, and could not confirm that any of those offers were genuine.

## Impact Assessment

| Figure | Who gave it | What it counts |
|---|---|---|
| More than 153 million | Nexus seller, reported by Krebs | Driver's license records, U.S. and Canada |
| 13 million | IDScan.net filing with Oregon, reported by ClaimDepot | People affected |
| 13 to 15 million | IDScan.net filing with Illinois, reported by this week in security | People affected, preliminary estimate |
| About 1.1 million | Search results seen by Krebs | Canadian license results |

IDScan.net told Illinois that it could not determine how many of the affected people live there. The filing did not say how the overall estimate was reached.

**People.** License scans can be used to impersonate someone or to pass remote identity checks, and a document number or date of birth is hard to replace. IDScan.net said it was not aware of misuse of information from the incident and is offering free credit monitoring and identity protection.

**Businesses that used the product.** Reporting has named companies that appear in IDScan.net's marketing or in matching scans. Being named does not show that a company was itself breached or that its visitors' records were taken. Caesars Entertainment told Krebs that it had not been a client since February 2025 and had not authorized data retention.

**Regulators and courts.** Canada's privacy commissioner opened an investigation on September 21 into the company's safeguards and the adequacy of its notifications. Several class actions have been filed. One, reported on December 16, names Hertz as well as IDScan.net in federal court in California. Its allegations have not been tested, and according to the complaint Hertz had made no public statement on the matter.

**Congress.** On November 23, U.S. lawmakers wrote to IDScan.net and four other identity verification companies, asking about retention, cloud storage, and sharing of ID data by January 5, 2027. The four others were asked about their practices; the letters do not say that they were breached.

## Attribution

No person or group has been publicly named or charged over the intrusion or the Nexus service. The operator of Nexus was a new user of the forum. The FBI is investigating, and IDScan.net says it is cooperating with law enforcement. The link between the data on sale and IDScan.net rests on Krebs's sample checks, along with the company's later confirmation that its cloud had been accessed during the same period.

## Timeline

### 2026-04-04 — Unauthorized access begins

This is the start date in IDScan.net's notice. State filings are reported to list April 1.

### 2026-09-01 — Nexus reported and company alerted

Krebs on Security publishes its findings, and the FBI investigation becomes known. IDScan.net receives information about possible unauthorized access. Nexus goes offline that evening.

### 2026-09-02 — Access ends

IDScan.net gives this as the last day of unauthorized access.

### 2026-09-04 — First company notice

IDScan.net posts a notice and begins notifying people. BleepingComputer, citing TechCrunch, says the page carried an instruction telling search engines not to index it.

### 2026-09-17 — Estimate given to Illinois

The company tells the state that 13 to 15 million people may be affected. A filing with Oregon that lists 13 million is reported the next day.

### 2026-09-21 — Canadian investigation

The federal privacy commissioner announces a formal investigation.

### 2026-09-29 — Notice updated

IDScan.net publishes the access window and limits the incident to VeriScan.

### 2026-11-23 — Letters from Congress

Lawmakers ask five identity verification companies to explain how they protect and retain ID data.

## Remediation & Mitigation

IDScan.net says it secured its systems, hired outside specialists, and is adding security controls. Its notice gives a telephone line for affected people.

For individuals whose ID has been scanned at a venue, rental counter, or store:

- Place a credit freeze, which is free in the United States, and consider a fraud alert.
- Be suspicious of callers who prove their identity by quoting your license number or address.
- Ask the licensing authority in your state or province whether it will issue a new number.

For organizations that scan IDs:

- Check how long the vendor keeps records and images. Krebs reported in December that IDScan.net's documentation describes keeping all records in its cloud as the default for new customers. IDScan.net has not said that this setting affected the size of the breach.
- Store only the result of the check, such as an age confirmation, where the law allows it.
- When a contract ends, obtain confirmation that historic records have been deleted.
- Review vendor API keys and accounts, and alert on bulk reads of stored records.

## Sources & References

- [IDScan.net: Notification of Data Security Incident](https://idscan.net/notification-data-security-incident/) — IDScan.net, 2026-09-29
- [Commonwealth of Massachusetts: IDScan.net Notification of Data Security Incident (2026-1577)](https://www.mass.gov/doc/2026-1577-idscannet/download) — Commonwealth of Massachusetts, 2026-09-04
- [Office of the Privacy Commissioner of Canada: Privacy Commissioner of Canada launches investigation into a data breach involving stolen identification details](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_260921/) — Office of the Privacy Commissioner of Canada, 2026-09-21
- [Office of U.S. Senator Brian Schatz: Letters to identity verification companies on the Nexus breach](https://www.schatz.senate.gov/imo/media/doc/nexus_breach_letter.pdf) — Office of U.S. Senator Brian Schatz, 2026-11-23
- [Krebs on Security: FBI Probes Service Selling 153M+ Drivers Licenses](https://krebsonsecurity.com/2026/09/fbi-probes-service-selling-153m-drivers-licenses/) — Krebs on Security, 2026-09-01
- [Krebs on Security: Lawmakers Probe Data Security at ID Verification Firms](https://krebsonsecurity.com/2026/12/lawmakers-probe-data-security-at-id-verification-firms/) — Krebs on Security, 2026-12-02
- [this week in security: IDScan confirms hackers stole millions of driver's licenses during data breach](https://this.weekinsecurity.com/idscan-confirms-hackers-stole-millions-of-drivers-licenses-during-data-breach/) — this week in security, 2026-09-19
- [ClaimDepot: IDScan.net Data Breach Exposes Government ID Numbers: 13 Million Impacted](https://www.claimdepot.com/data-breach/idscannet-2026) — ClaimDepot, 2026-09-18
- [BleepingComputer: IDScan confirms breach tied to 153 million stolen driver's licenses](https://bleepingcomputer.com/news/security/idscan-confirms-breach-tied-to-153-million-stolen-drivers-licenses) — BleepingComputer, 2026-09-10
- [Top Class Actions: Hertz class action lawsuit alleges renters' driver's license images were stolen, sold](https://topclassactions.com/lawsuit-settlements/lawsuit-news/hertz-class-action-lawsuit-alleges-renters-drivers-license-images-were-stolen-sold/) — Top Class Actions, 2026-12-16

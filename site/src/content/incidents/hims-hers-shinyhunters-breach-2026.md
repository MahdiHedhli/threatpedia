---
eventId: TP-2026-0029
title: "Hims & Hers Health Zendesk Breach Linked to ShinyHunters"
date: 2026-02-05
attackType: data-breach
severity: high
sector: Healthcare
geography: United States
threatActor: ShinyHunters
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: penfold-bot
generatedDate: 2026-04-20
cves: []
relatedSlugs:
  - "shinyhunters"
  - "7-eleven-franchisee-data-breach-2026"
  - "carecloud-healthcare-breach-2026"
tags:
  - "data-breach"
  - "telehealth"
  - "zendesk"
  - "okta"
  - "shinyhunters"
  - "social-engineering"
  - "support-tickets"
  - "healthcare"
sources:
  - url: https://oag.ca.gov/ecrime/databreach/reports/sb24-621205
    publisher: California Attorney General
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
  - url: https://oag.ca.gov/system/files/Hims%20%26%20Hers%2C%20Inc.%20-%20Notice%20of%20Data%20Event%20-%20CA_0.pdf
    publisher: Hims & Hers
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
  - url: https://techcrunch.com/2026/04/02/telehealth-giant-hims-hers-says-its-customer-support-system-was-hacked/
    publisher: TechCrunch
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
  - url: https://www.bleepingcomputer.com/news/security/hims-and-hers-warns-of-data-breach-after-zendesk-support-ticket-breach/
    publisher: BleepingComputer
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
  - url: https://www.healthcaredive.com/news/hims-hers-data-stolen-social-engineering/816746/
    publisher: Healthcare Dive
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
  - url: https://law360.com/articles/2465284
    publisher: Law360
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-14"
    accessDate: "2026-12-24"
  - url: https://www.sec.gov/Archives/edgar/data/1773751/000177375126000022/hims-20251231.htm
    publisher: Hims & Hers Health
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-23"
    accessDate: "2026-12-24"
  - url: https://www.help.senate.gov/imo/media/doc/letter_to_hims_and_hers_on_data_breachpdf.pdf
    publisher: U.S. Senate HELP Committee
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
mitreMappings:
  - techniqueId: T1078
    techniqueName: "Valid Accounts"
    tactic: Initial Access
    attack-version: "v19"
    confidence: possible
    evidence: "BleepingComputer's sources say an Okta single sign-on account was used to reach the company's Zendesk instance. Hims & Hers has confirmed social engineering but not this detail."
  - techniqueId: T1213
    techniqueName: "Data from Information Repositories"
    tactic: Collection
    attack-version: "v19"
    confidence: confirmed
    evidence: "The company's notice says customer service tickets were accessed or acquired without authorization."
---

## Summary

Telehealth company Hims & Hers says an unauthorized party accessed or acquired customer service tickets from its third-party support platform between February 4 and February 7, 2026. It calls the cause a social engineering attack. The tickets held names, contact information and other details of support requests. The company says medical records and messages with healthcare providers were not accessed.

BleepingComputer reported that the ShinyHunters extortion group was behind the breach and took millions of tickets from the company's Zendesk instance through an Okta single sign-on account. Hims & Hers has not confirmed the group, the platform's name or the ticket count. No total number of affected people was found in public records as of December 24, 2026.

## Technical Analysis

Two accounts of the intrusion exist, and they differ in how well they are established.

**From the company.** Its notice says it noticed suspicious activity on the support platform on February 5, secured the platform and investigated. On March 3 it determined that affected tickets contained personal information about a limited set of individuals. Its annual report, filed with the SEC on February 23, had already disclosed a social engineering attack on two employees and said a material effect on its finances was not likely.

**From BleepingComputer's sources.** The attackers used an Okta single sign-on account to open the company's Zendesk instance, as part of a wider campaign in which compromised sign-on accounts were used to reach cloud storage and software services. The company did not answer the outlet's question about the number of customers affected.

## Attack Chain

### Stage 1: Social Engineering

The company says it was the target of social engineering; its annual report refers to two employees. The method of contact has not been published.

### Stage 2: Access to the Support Platform

The attacker reached the third-party customer service platform. The use of an Okta account to open Zendesk is reported by BleepingComputer and not confirmed by the company.

### Stage 3: Ticket Theft

Customer service tickets were accessed or acquired from February 4 to February 7.

## Impact Assessment

A company spokesperson said the data was mainly customer names and email addresses. TechCrunch reported that the notice filed in California had other data types redacted. According to Healthcare Dive, the SEC filing said some treatment information may have been accessed for certain customers who contacted customer service between February 2025 and February 2026. A support ticket can reveal why someone is a customer even when medical records are untouched.

A customer filed a proposed class action in federal court in California on April 14, Law360 reported. It alleges that the breach was foreseeable and that the company waited two months to tell customers. These are allegations.

On May 21, Senator Bill Cassidy, chairman of the Senate health committee, wrote to the company asking when it learned of the incident, what the dataset contained and how people were being told, with answers due by June 8.

## Attribution

ShinyHunters is named on the basis of BleepingComputer's reporting, which says the outlet learned in March that the group carried out the breach. TechCrunch reported that the company would not say whether it had heard from the hackers. No law enforcement attribution of this breach was found.

## Timeline

### 2026-02-04 — Access begins

Start of the period in which tickets were accessed.

### 2026-02-05 — Activity detected

The company notices suspicious activity and starts to respond.

### 2026-02-07 — Access ends

Last day of the access window given in the notice.

### 2026-02-23 — SEC disclosure

The company files its annual report, which describes the attack.

### 2026-03-03 — Personal information confirmed

The company determines that affected tickets contained personal information.

### 2026-04-02 — Public notice

The California Attorney General publishes the breach notice; letters carry the same date.

### 2026-04-03 — ShinyHunters link reported

BleepingComputer publishes its account of the Okta and Zendesk access.

### 2026-05-21 — Senate inquiry

The Senate health committee chairman sends written questions.

## Remediation & Mitigation

Hims & Hers said it secured the platform, notified federal law enforcement, and is reviewing its policies and procedures. It offered 12 months of credit monitoring and identity restoration through Cyberscout.

Customers should be wary of messages that refer to a past support request or treatment. Organizations that run support desks on hosted platforms can reduce exposure by requiring phishing-resistant multifactor authentication for single sign-on, verifying help desk requests through a second channel, alerting on bulk ticket views or exports, and deleting old tickets that contain sensitive details.

## Sources & References

- [California Attorney General: Submitted Breach Notification Sample, Hims & Hers, Inc.](https://oag.ca.gov/ecrime/databreach/reports/sb24-621205) — California Attorney General, 2026-04-02
- [Hims & Hers: Notice of Data Event](https://oag.ca.gov/system/files/Hims%20%26%20Hers%2C%20Inc.%20-%20Notice%20of%20Data%20Event%20-%20CA_0.pdf) — Hims & Hers, 2026-04-02
- [TechCrunch: Telehealth giant Hims & Hers says its customer support system was hacked](https://techcrunch.com/2026/04/02/telehealth-giant-hims-hers-says-its-customer-support-system-was-hacked/) — TechCrunch, 2026-04-02
- [BleepingComputer: Hims & Hers warns of data breach after Zendesk support ticket breach](https://www.bleepingcomputer.com/news/security/hims-and-hers-warns-of-data-breach-after-zendesk-support-ticket-breach/) — BleepingComputer, 2026-04-03
- [Healthcare Dive: Hims & Hers says limited data stolen in social engineering attack](https://www.healthcaredive.com/news/hims-hers-data-stolen-social-engineering/816746/) — Healthcare Dive, 2026-04-06
- [Law360: Hims Didn't Protect Customer Data From Hackers, Suit Says](https://law360.com/articles/2465284) — Law360, 2026-04-14
- [U.S. Senate HELP Committee: Letter to Hims & Hers on data breach](https://www.help.senate.gov/imo/media/doc/letter_to_hims_and_hers_on_data_breachpdf.pdf) — U.S. Senate HELP Committee, 2026-05-21
- [Hims & Hers Health: Form 10-K for fiscal 2025, Item 1C](https://www.sec.gov/Archives/edgar/data/1773751/000177375126000022/hims-20251231.htm) — Hims & Hers Health, 2026-02-23

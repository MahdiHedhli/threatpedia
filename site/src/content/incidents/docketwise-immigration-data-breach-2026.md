---
eventId: "TP-2026-0047"
title: "DocketWise Immigration Case Management Breach Affects 143,480 People"
date: 2026-04-03
attackType: "Data Breach"
severity: high
sector: "Legal Services"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "under_review"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-16
cves: []
relatedSlugs:
  - "conduent-data-breach-2026"
  - "carecloud-healthcare-breach-2026"
tags:
  - "data-breach"
  - "immigration"
  - "legal"
  - "ssn"
  - "passport"
  - "valid-accounts"
  - "third-party"
  - "pii"
  - "medical-data"
sources:
  - url: "https://oag.ca.gov/system/files/DocketWise%20-%20California%20AG%20Notice%20and%20Consumer%20Notification%20Letter_0.pdf"
    publisher: "California Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA37590.pdf"
    publisher: "Washington State Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.classaction.org/media/docketwise-data-breach-online-notice-2026.pdf"
    publisher: "DocketWise"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/5d299575-817a-40f1-88bf-d7146e8e0c1d.html"
    publisher: "Maine Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-05-01"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://complexdiscovery.com/when-your-legal-tech-vendor-gets-breached-docketwise-incident-exposes-116666-immigration-records-and-a-professions-blind-spot/"
    publisher: "ComplexDiscovery"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-09"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://topclassactions.com/lawsuit-settlements/lawsuit-news/docketwise-class-action-claims-utter-failure-to-protect-information-led-to-data-breach/"
    publisher: "Top Class Actions"
    publisherType: media
    reliability: R3
    publicationDate: "2026-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/docketwise-data-breach-impacts-143000/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-25"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.prnewswire.com/news-releases/class-action-settlement-announced-for-individuals-affected-by-docketwise-data-incident-302834228.html"
    publisher: "Kroll Settlement Administration"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-07-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.docketwisesettlement.com/"
    publisher: "Docketwise Settlement"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DocketWise's notices say an unauthorized actor used valid credentials to reach certain third-party partner repositories. How the credentials were obtained has not been disclosed."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "DocketWise's notices say the actor cloned certain third-party partner repositories, some of them part of a data migration pipeline for its application."
---

## Summary

DocketWise, whose case management software is used by immigration law firms, began mailing breach notices on April 3, 2026. The company says someone using valid credentials cloned some of its third-party partner repositories. Some of them supported data migration for the DocketWise application, which held law firm records containing personal information.

The count has grown since the first notices. An early April filing in Maine listed 116,666 people. A supplemental filing, which gives May 1, 2026 as its notification date, raised the total to 143,480. The information varies by person and can include Social Security, passport, and financial account numbers as well as medical details.

DocketWise has not said who was responsible. A class action settlement was announced in July 2026, and its website listed a final approval hearing for October 19. No report of the outcome was found as of December 24, 2026.

## Technical Analysis

According to DocketWise's letter to the Washington attorney general, the company determined in October 2025 that credentials to one of its third-party partner instances may have been accessed. A forensic investigation then found that valid credentials had been used to clone certain partner repositories.

DocketWise has not named the partner, the type of credentials, or the way they were obtained. Its notices do not say whether they were stolen from DocketWise, from the partner, or from someone else.

The dates on record differ by what they measure. The supplemental Maine filing gives September 1, 2025 as the date the breach occurred and February 19, 2026 as the date of discovery. The company's notices say it became aware of the possible credential access in October 2025. ComplexDiscovery, citing the breach notification, describes February 19 as the date the scope was confirmed.

DocketWise says it has found no sign that unauthorized activity is continuing, that immigration firms were the intended target, or that personal information was published.

## Attack Chain

### Stage 1: Use of Valid Credentials

An unauthorized actor used valid credentials to reach third-party partner repositories. The Maine filing dates the breach to September 1, 2025.

### Stage 2: Cloning of Repositories

The actor cloned certain repositories, including some used in data migration for the DocketWise application. No later stage has been described publicly.

## Impact Assessment

The supplemental Maine filing lists 143,480 people, 15 of them Maine residents. DocketWise's April 3 letter to Washington reported 689 residents of that state, on behalf of one law firm customer.

DocketWise's online notice says the affected information varies and may include:

- Name, address, and date of birth
- Social Security, driver's license, passport, tax, and other government ID numbers
- Financial account and payment card numbers and access information
- Health insurance policy numbers and medical condition or treatment information
- Usernames and access information for non-financial accounts

The letters are addressed to people whose information DocketWise received through their immigration law firms. The company notified individuals on behalf of the firms that own the data. Its Washington letter says firms were given until March 5, 2026 to choose that option, and that late elections led to several rounds of notices.

## Attribution

No actor has been publicly identified. DocketWise's notices refer only to an unauthorized actor, and SecurityWeek's May report names no group. No reporting reviewed supports a motive.

## Timeline

### 2025-09-01 — Breach Date in Maine Filing

The supplemental filing gives this as the date the breach occurred.

### 2025-10 — Possible Credential Access Identified

DocketWise determines that credentials for a third-party partner instance may have been accessed, and investigates with outside experts.

### 2026-02-19 — Discovery Date in Maine Filing

The filing lists this as the discovery date.

### 2026-04-03 — Notices Begin

DocketWise starts mailing letters and notifies state attorneys general. The first Maine total is 116,666.

### 2026-05-01 — Further Notices

The supplemental Maine filing lists this notification date and a total of 143,480.

### 2026-05-05 — Lawsuit Reported

Top Class Actions reports a proposed class action, *Emerokwam v. 8am LLC*, in federal court in Texas.

### 2026-07-27 — Settlement Announced

The settlement administrator announces a settlement in *Emerokwam v. 8am LLC d/b/a Docketwise*, in Florida's Eleventh Judicial Circuit Court. DocketWise denies the claims and any wrongdoing.

### 2026-10-19 — Final Approval Hearing Scheduled

The settlement website lists the hearing for this date. No report of the outcome was found.

## Remediation & Mitigation

DocketWise says it notified the FBI, remediated the issue, added security measures, and is reviewing its policies. It offered two years of credit monitoring and identity restoration through IDX, with an enrollment deadline of July 3, 2026 in the April notices.

If the court approves it, the settlement provides up to $5,000 per person for documented losses and lost time, or a $50 cash payment, plus two years of credit monitoring. The claim deadline was October 15, 2026. Class members can check the settlement website for the court's decision.

Affected people should keep reviewing financial statements and credit reports, as the notice advises. As a general precaution, a credit freeze with each credit bureau is free and limits new accounts opened with a stolen Social Security number.

Law firms that use or used DocketWise can identify which client matters were stored in or migrated through the platform, and review what their contracts say about breach notice. More generally, firms and vendors that move client files between systems should limit who can reach migration storage, rotate its credentials, and delete copies once a migration ends.

On December 24, 2026, statements about how the credentials were stolen, inadequate access controls, and possible motives were removed from this page because no source supported them, and the number of people affected was updated.

## Sources & References

- [California Attorney General: DocketWise - California AG Notice and Consumer Notification Letter](https://oag.ca.gov/system/files/DocketWise%20-%20California%20AG%20Notice%20and%20Consumer%20Notification%20Letter_0.pdf) — California Attorney General, 2026-04-03
- [Washington State Attorney General: DocketWise Breach Notification Letter](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA37590.pdf) — Washington State Attorney General, 2026-04-03
- [DocketWise: DocketWise Data Incident](https://www.classaction.org/media/docketwise-data-breach-online-notice-2026.pdf) — DocketWise, 2026-04-03
- [Maine Attorney General: DocketWise - SUPPLEMENTAL](https://www.maine.gov/agviewer/content/ag/985235c7-cb95-4be2-8792-a1252b4f8318/5d299575-817a-40f1-88bf-d7146e8e0c1d.html) — Maine Attorney General, 2026-05-01
- [ComplexDiscovery: When Your Legal Tech Vendor Gets Breached: DocketWise Incident Exposes 116,666 Immigration Records and a Profession's Blind Spot](https://complexdiscovery.com/when-your-legal-tech-vendor-gets-breached-docketwise-incident-exposes-116666-immigration-records-and-a-professions-blind-spot/) — ComplexDiscovery, 2026-04-09
- [Top Class Actions: DocketWise class action claims 'utter failure' to protect information led to data breach](https://topclassactions.com/lawsuit-settlements/lawsuit-news/docketwise-class-action-claims-utter-failure-to-protect-information-led-to-data-breach/) — Top Class Actions, 2026-05-05
- [SecurityWeek: DocketWise Data Breach Impacts 143,000](https://www.securityweek.com/docketwise-data-breach-impacts-143000/) — SecurityWeek, 2026-05-25
- [Kroll Settlement Administration: Class Action Settlement Announced for Individuals Affected by Docketwise Data Incident](https://www.prnewswire.com/news-releases/class-action-settlement-announced-for-individuals-affected-by-docketwise-data-incident-302834228.html) — Kroll Settlement Administration, 2026-07-27
- [Docketwise Settlement: Ngozi Emerokwam, et al. v. 8am LLC d/b/a Docketwise](https://www.docketwisesettlement.com/) — Docketwise Settlement, 2026-12-24

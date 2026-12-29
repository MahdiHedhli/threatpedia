---
eventId: "TP-2026-0515"
title: "Origin Energy Customer Data Breach"
date: 2026-07-22
attackType: "Data Breach"
severity: high
sector: "Energy & Utilities"
geography: "Australia"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "uk-power-generator-cyberattack-2026"
  - "doordash-data-breach-2026"
  - "coupang-fined-over-breach-south-korea-2026"
tags:
  - "origin-energy"
  - "australia"
  - "energy-retail"
  - "customer-data"
  - "call-center"
  - "third-party-risk"
  - "extortion"
sources:
  - url: "https://cdn-api.markitdigital.com/apiman-gateway/ASX/asx-research/1.0/file/2924-03113242-2A1685461&v=undefined"
    publisher: "Origin Energy"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://announcements.asx.com.au/asxpdf/20260723/pdf/071zt5x0qf90sq.pdf"
    publisher: "Origin Energy"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ia.acs.org.au/article/2026/hacker-claims-deal-struck-with-origin-over-data-breach.html"
    publisher: "Information Age"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenightly.com.au/business/origin-energy-chief-executive-frank-calabria-confirms-900000-accounts-hacked--c-22637842"
    publisher: "The Nightly"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/origin-energy-data-breach-affects-900000-australians/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.abc.net.au/news/2026-08-18/origin-energy-hack-traced-to-accenture-manila-office/107049188"
    publisher: "ABC News (Australia)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.abc.net.au/news/2026-08-21/origin-energy-hack-update-60-customers-bank-account-access/107062636"
    publisher: "ABC News (Australia)"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ia.acs.org.au/article/2026/origin-energy-reveals-full-bank-account-numbers-exposed.html"
    publisher: "Information Age"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenightly.com.au/business/origin-energy-breach-no-evidence-customer-data-published-on-dark-web-by-hackers-leadership-says-c-23015831"
    publisher: "The Nightly"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://announcements.asx.com.au/asxpdf/20261214/pdf/077szg01ttlq1v.pdf"
    publisher: "Origin Energy"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-14"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://announcements.asx.com.au/asxpdf/20261216/pdf/077x5sg0mn48qj.pdf"
    publisher: "Origin Energy"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Origin confirmed unauthorized access to and disclosure of customer records covering about 900,000 current and former customers."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "SecurityWeek reports that the alleged hacker threatened to leak the data unless a ransom was paid. Origin has not commented on the demand."
---

## Summary

Origin Energy, one of Australia's large electricity and gas retailers, confirmed on July 23, 2026 that some customers' data had been accessed and disclosed without authorization. On July 28 it put the number at about 900,000 current and former customers. It has more than 4.7 million customers.

Origin said the information could include names, addresses, dates of birth, phone numbers, account information, and the last digits of a credit card or bank account. In August it added smaller groups with more serious exposure: about 60 customers whose full bank account numbers were accessed, about 100 whose ID document numbers were accessed, and about 15,000 with numbers linked to government concession programs.

Origin has not said how the data was reached or who was responsible. A person claiming to be the hacker told media that an agreement had been reached and that nothing would be released. Origin has neither confirmed nor denied that. In October its chairman said the company had seen no evidence that the data had been published.

In December 2026 Origin disclosed two further incidents, one at its 1Bill subsidiary and one in its own customer portal. They are described separately below.

## Technical Analysis

Origin has not explained how the data was reached. The only account of the method comes from the person claiming to be the hacker. According to Information Age, that person said a customer management system had been targeted and that access lasted three weeks. Origin has not commented on those claims, and they are unconfirmed.

No source cited here reports malware, encryption, or an effect on energy supply.

## Attack Chain

### Stage 1: Access to Customer Records

Someone gained unauthorized access to customer data held by Origin. The company has not given the method or the dates of access.

### Stage 2: Data Taken

Origin confirmed both access to and disclosure of customer data. The Australian reported that the alleged hacker sent a sample of 50 customer records, according to ABC News.

### Stage 3: Pressure on the Company

SecurityWeek reports that the alleged hacker threatened to release everything unless a ransom was paid. The person later said an agreement had been reached and that nothing would be released. Origin has neither confirmed nor denied an agreement.

## Impact Assessment

| Group | Number | Owner of the figure |
| --- | --- | --- |
| Current and former customers with data accessed | About 900,000 | Origin, July 28 |
| Numbers linked to government concession programs | About 15,000 | Origin, August |
| ID document numbers | About 100 | Origin, August |
| Full bank account numbers | About 60 | Origin, August |
| Customers claimed by the alleged hacker | 2 million | Unconfirmed claim |

Origin's description of the financial data changed over time. On July 22 it did not believe card or bank details were involved. On July 23 it said the last four digits of a credit card or the last three digits of a bank account might be affected, and that such partial numbers could not be used to make purchases. In August it disclosed the small group with full account numbers. It said no scanned copies of ID documents were affected.

Origin told ABC News in August that the alleged hacker had not released any customer data to the public. At the annual meeting on October 14, chairman Scott Perkins said the company had seen no evidence of the data on the internet or the dark web, but that the risk remained, The Nightly reported. The company offered affected customers identity monitoring and 12 months of free credit monitoring.

Origin's annual report cut chief executive Frank Calabria's pay by A$357,000 and that of other executives by a combined A$607,000 because of the incident, ABC News and Information Age reported.

### Separate Incidents in December

- **1Bill:** on December 14, Origin said its security testing had found unauthorized access to customer systems at 1Bill, a household bill management business it owns. 1Bill has its own app and systems, which were taken offline. The affected data had not been determined.
- **Customer portal:** on December 16, Origin said testing had also found unauthorized access to its online customer portal. It believed names, addresses, and phone numbers were accessed and did not yet know how many customers were affected.

Origin said these two incidents were not related to each other. Its December announcements do not mention the July breach. No later figures were found as of December 25, 2026.

## Attribution

No official attribution was found as of December 25, 2026. ABC News reported on August 18 that a criminal investigation was under way and had traced the breach to an outsourced call center in Manila.

A person claiming responsibility contacted Australian media in July. That claim has not been verified, and no source cited here ties the breach to a known threat group.

## Timeline

### 2026-07 — Early Warning Reviewed

Origin reviews a potential threat in early July and judges it not credible, as it later acknowledges.

### 2026-07-22 — Investigation Announced

Origin says new information points to a potential incident. It tells the stock exchange and says it has contacted the Australian Cyber Security Centre, the federal police, and the privacy regulator.

### 2026-07-23 — Breach Confirmed

Origin confirms unauthorized access to and disclosure of some customers' data and lists the types that may be affected.

### 2026-07-27 — Agreement Claimed

Information Age reports the alleged hacker's claim of an agreement with Origin. The company does not confirm it.

### 2026-07-28 — Scale Given

Origin says about 900,000 current and former customers were affected, and its chief executive apologizes.

### 2026-08-21 — More Serious Exposure Disclosed

ABC News reports Origin's figures for full bank account numbers, ID document numbers, and concession numbers.

### 2026-10-14 — No Publication Seen

Origin's chairman tells shareholders that the company has seen no evidence of the data being published.

### 2026-12-14 — 1Bill Incident

Origin discloses unauthorized access to customer systems at its 1Bill subsidiary.

### 2026-12-16 — Customer Portal Incident

Origin discloses unauthorized access to its online customer portal and says it is not related to the 1Bill incident.

## Remediation & Mitigation

Origin said it was securing its systems with independent cyber experts, contacting affected customers directly, and running a dedicated phone line. It told ABC News in August that it had taken several steps to improve the security of its systems, without listing them.

Customers can take these precautions:

- Treat unexpected calls, texts, and emails about energy accounts, refunds, or concessions with caution, even when they quote correct personal details.
- Contact Origin through its official website or app and not through a link or number in a message.
- Use the credit and identity monitoring offered. People whose bank account or ID numbers were exposed can ask their bank and the issuing agency what further protection is available.

Companies that use outsourced call centers can take these general steps:

- Limit each agent to the records needed for the current contact, and mask bank and ID numbers by default.
- Alert on unusual record lookups and block bulk export from customer systems.
- Remove access promptly when it is no longer needed, at contractors as well as in-house.
- Reassess earlier low-credibility threats as new information arrives, and keep sample data for comparison.
- Delete former customers' records when the legal retention period ends.

## Sources & References

- [Origin Energy: Origin investigating potential security incident](https://cdn-api.markitdigital.com/apiman-gateway/ASX/asx-research/1.0/file/2924-03113242-2A1685461&v=undefined) — Origin Energy, 2026-07-22
- [Origin Energy: Update on data security incident](https://announcements.asx.com.au/asxpdf/20260723/pdf/071zt5x0qf90sq.pdf) — Origin Energy, 2026-07-23
- [Information Age: Hacker claims deal struck with Origin over data breach](https://ia.acs.org.au/article/2026/hacker-claims-deal-struck-with-origin-over-data-breach.html) — Information Age, 2026-07-27
- [The Nightly: Origin Energy chief executive Frank Calabria confirms 900,000 accounts hacked](https://thenightly.com.au/business/origin-energy-chief-executive-frank-calabria-confirms-900000-accounts-hacked--c-22637842) — The Nightly, 2026-07-28
- [SecurityWeek: Origin Energy Data Breach Affects 900,000 Australians](https://www.securityweek.com/origin-energy-data-breach-affects-900000-australians/) — SecurityWeek, 2026-07-28
- [ABC News (Australia): Origin Energy hack traced to Accenture's Manila call centre](https://www.abc.net.au/news/2026-08-18/origin-energy-hack-traced-to-accenture-manila-office/107049188) — ABC News (Australia), 2026-08-18
- [ABC News (Australia): Dozens of Origin Energy customers' full bank details, ID numbers accessed in July breach](https://www.abc.net.au/news/2026-08-21/origin-energy-hack-update-60-customers-bank-account-access/107062636) — ABC News (Australia), 2026-08-21
- [Information Age: Origin Energy reveals full bank account numbers exposed](https://ia.acs.org.au/article/2026/origin-energy-reveals-full-bank-account-numbers-exposed.html) — Information Age, 2026-08-24
- [The Nightly: Origin Energy breach: No evidence customer data published on dark web by hackers, leadership says](https://thenightly.com.au/business/origin-energy-breach-no-evidence-customer-data-published-on-dark-web-by-hackers-leadership-says-c-23015831) — The Nightly, 2026-10-14
- [Origin Energy: 1Bill investigating cyber security incident](https://announcements.asx.com.au/asxpdf/20261214/pdf/077szg01ttlq1v.pdf) — Origin Energy, 2026-12-14
- [Origin Energy: Origin investigating cyber security incident](https://announcements.asx.com.au/asxpdf/20261216/pdf/077x5sg0mn48qj.pdf) — Origin Energy, 2026-12-16

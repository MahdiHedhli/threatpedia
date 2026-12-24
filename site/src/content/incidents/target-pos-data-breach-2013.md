---
eventId: TP-2013-0003
title: Target POS Data Breach
date: 2013-11-27
attackType: Payment Card Data Breach
severity: critical
sector: Retail
geography: United States
threatActor: Unknown
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs: []
tags:
  - target
  - retail
  - point-of-sale
  - payment-card-data
  - data-breach
  - vendor-credentials
  - third-party-access
  - network-segmentation
  - exfiltration
  - settlement
sources:
  - url: https://corporate.target.com/press/release/2013/12/target-confirms-unauthorized-access-to-payment-card-data-in-u-s-stores
    publisher: Target
    publisherType: vendor
    reliability: R1
    publicationDate: "2013-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.target.com/press/release/2014/01/target-provides-update-on-data-breach-and-financial-performance
    publisher: Target
    publisherType: vendor
    reliability: R1
    publicationDate: "2014-01-10"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2014-02-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2014/02/email-attack-on-vendor-set-up-breach-at-target/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2014-02-12"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883
    publisher: U.S. Senate Committee on Commerce, Science, and Transportation
    publisherType: government
    reliability: R1
    publicationDate: "2014-03-26"
    accessDate: "2026-12-24"
    archived: false
  - url: https://corporate.target.com/press/release/2014/08/target-provides-preliminary-update-on-second-quarter-expenses-related-to-the-data-breach-and-debt-re
    publisher: Target
    publisherType: vendor
    reliability: R1
    publicationDate: "2014-08-05"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2015/09/inside-target-corp-days-after-2013-breach/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2015-09-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sec.gov/Archives/edgar/data/27419/000002741917000008/tgt-20170128x10k.htm
    publisher: Target
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-03-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.texasattorneygeneral.gov/news/releases/ag-paxton-announces-185-million-settlement-target-resolve-2013-data-breach
    publisher: Texas Attorney General
    publisherType: government
    reliability: R1
    publicationDate: "2017-05-23"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/opa/pr/operator-counter-antivirus-service-scan4you-sentenced-14-years-prison
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-21"
    accessDate: "2026-12-24"
    archived: false
  - url: https://krebsonsecurity.com/2024/11/an-interview-with-the-target-home-depot-hacker/
    publisher: Krebs on Security
    publisherType: media
    reliability: R2
    publicationDate: "2024-11-14"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1078
    techniqueName: Valid Accounts
    tactic: Initial Access
    attackVersion: v19.0
    confidence: confirmed
    evidence: The multistate settlement announcement said attackers reached Target's gateway server with credentials stolen from a third-party vendor.
  - techniqueId: T1048
    techniqueName: Exfiltration Over Alternative Protocol
    tactic: Exfiltration
    attackVersion: v19.0
    confidence: probable
    evidence: The Senate Commerce Committee staff report, citing the security firm Seculert, said the malware sent stolen data to an external FTP server.
---

## Summary

Attackers stole payment card and customer data from Target, the U.S. retailer, during the 2013 holiday season. Target confirmed on December 19, 2013 that about 40 million credit and debit card accounts used in its U.S. stores between November 27 and December 15 may have been affected.

On January 10, 2014 the company added that separate information on up to 70 million people had been taken: names, mailing addresses, phone numbers, or email addresses. Much of that data was partial.

State attorneys general, who settled with Target for $18.5 million in 2017, said the intruders got in with credentials stolen from a vendor. No official source has named the intruders, although in 2024 a Russian man told Krebs on Security that his team had written the card-stealing malware.

## Technical Analysis

Two official documents describe the intrusion. The 2017 settlement announcement by the Texas Attorney General says that around November 12, 2013 attackers used a vendor's stolen credentials to reach a Target gateway server, exploited weaknesses in Target's systems, got into a customer service database, installed malware, and captured personal and payment data.

A March 2014 staff report for the U.S. Senate Commerce Committee adds detail, but it is built mostly on press and vendor reports rather than on its own forensic work. Following Krebs on Security, it named the vendor as Fazio Mechanical Services, a refrigeration and HVAC company in Sharpsburg, Pennsylvania. Fazio said it had been the victim of a cyberattack and that its data link with Target was used only for electronic billing, contract submission, and project management. It said it did not remotely monitor or control Target's heating or cooling systems.

Anonymous sources told Krebs that the credentials were stolen through a malicious email at least two months before the card theft began. Two of them named the malware as Citadel, a password stealer, which Krebs could not confirm.

The staff report also cited Bloomberg Businessweek reporting that Target's FireEye system raised urgent alerts when the attackers installed their data theft malware, and that its Symantec antivirus software flagged suspicious activity around November 28. Target told Congress that it was unaware of the breach until the Department of Justice contacted it on December 12. The company had been certified as compliant with the payment card industry's security standard in September 2013.

In September 2015 Krebs described a Verizon assessment carried out in the days after the breach. According to those documents, testers found nothing that limited access from the internal network to devices in stores, including cash registers, and cracked 86 percent of the passwords they examined within a week. Target would neither confirm nor deny that the documents were authentic.

## Attack Chain

### Stage 1: Vendor Credentials

Credentials issued to a vendor were stolen and used to enter Target's network.

### Stage 2: Movement Inside the Network

The attackers reached a customer service database and, later, store registers. The Senate staff report said this suggested that Target had not properly isolated its most sensitive systems.

### Stage 3: Malware on Registers

Card-stealing malware was tested on a small number of registers from November 15 to 28 and was on most of them by about November 30, according to Krebs.

### Stage 4: Data Theft

Seculert, cited by the Senate report, said data began to leave on December 2 through an external FTP server and that the attackers gathered 11 GB using a server in Russia. Krebs's sources described several drop servers, including compromised computers in Miami and Brazil.

## Impact Assessment

Target's figures were about 40 million card accounts and up to 70 million sets of contact details. The 2017 settlement used slightly different wording: more than 41 million card accounts and contact information for more than 60 million customers.

Target cut its forecast for fourth-quarter 2013 U.S. adjusted earnings to $1.20 to $1.30 per share, from $1.50 to $1.60, and expected comparable sales to fall by about 2.5 percent. In August 2014 it said it expected to record $148 million in gross breach-related expenses for the second quarter alone, partly offset by a $38 million insurance receivable. Its annual report for fiscal 2016 lists breach costs, net of insurance, of $145 million for 2014 and $39 million for 2015.

## Attribution

No official source names the people who broke into Target, and no charge for the intrusion itself was found in a search on 2026-12-24.

In November 2024 Krebs on Security published an interview with a man in Moscow who said he had used the name Rescator, an identity that sold cards stolen from Target. He said that he and his team had written the malware put on the registers, and he named another man as the leader of the thefts. These are his own claims. He said he no longer had the evidence for the second one, and the man he named could not be reached. Neither is named here because no official source found links them to the Target breach.

A separate case may be connected. In September 2018 the U.S. Department of Justice announced a 14-year prison sentence for the operator of Scan4you, a service that let criminals check whether antivirus products would detect their malware. It said one customer had used the service to test malware later used to steal about 40 million card numbers and about 70 million addresses, phone numbers, and other details from U.S. stores. The announcement did not name the customer or mention Target. It said only that one retailer had spent about $292 million as a result. The card and customer figures are the same as those Target published.

## Timeline

### 2013-11-12 — First Access

Attackers used a vendor's stolen credentials to reach a Target gateway server.

### 2013-11-15 — Malware Testing Begins

Card-stealing malware appeared on a small number of registers, according to Krebs.

### 2013-11-27 — Card Exposure Begins

This is the first day of the period Target gave for affected card purchases.

### 2013-12-02 — Data Leaves the Network

Seculert dated the first transfers to an outside server to this day.

### 2013-12-12 — Target Notified

The Department of Justice contacted Target about the breach.

### 2013-12-15 — Card Exposure Ends

This is the last day of the period Target gave.

### 2013-12-19 — Public Confirmation

Target announced the breach.

### 2014-01-10 — Customer Data Disclosed

Target said information on up to 70 million people had also been taken.

### 2014-03-26 — Senate Staff Report

The Commerce Committee's majority staff published its analysis.

### 2017-05-23 — State Settlement

Forty-seven states and the District of Columbia settled with Target for $18.5 million.

### 2024-11-14 — Claim of Involvement Published

Krebs on Security published the interview with the man who said he had been Rescator.

## Remediation & Mitigation

Target said it had resolved the unauthorized access, alerted authorities and banks, and hired an outside forensics firm. The 2017 settlement required a comprehensive security program with a responsible executive, an independent assessment, encryption policies, separation of the cardholder data environment from the rest of the network, password rotation, and two-step authentication for certain accounts.

The case supports several lasting measures for retailers and others that let suppliers into their networks:

- Require multi-factor authentication for vendor accounts and limit each one to the systems it needs.
- Keep registers and card data on a network segment that office and vendor systems cannot reach.
- Make sure that urgent alerts from detection tools reach someone who will act on them.
- Restrict outbound connections from internal servers.

## Sources & References

- [Target: Target Confirms Unauthorized Access to Payment Card Data in U.S. Stores](https://corporate.target.com/press/release/2013/12/target-confirms-unauthorized-access-to-payment-card-data-in-u-s-stores) — Target, 2013-12-19
- [Target: Target Provides Update on Data Breach and Financial Performance](https://corporate.target.com/press/release/2014/01/target-provides-update-on-data-breach-and-financial-performance) — Target, 2014-01-10
- [Krebs on Security: Target Hackers Broke in Via HVAC Company](https://krebsonsecurity.com/2014/02/target-hackers-broke-in-via-hvac-company/) — Krebs on Security, 2014-02-05
- [Krebs on Security: Email Attack on Vendor Set Up Breach at Target](https://krebsonsecurity.com/2014/02/email-attack-on-vendor-set-up-breach-at-target/) — Krebs on Security, 2014-02-12
- [U.S. Senate Committee on Commerce, Science, and Transportation: A "Kill Chain" Analysis of the 2013 Target Data Breach](https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883) — U.S. Senate Committee on Commerce, Science, and Transportation, 2014-03-26
- [Target: Target Provides Preliminary Update on Second-Quarter Expenses Related to the Data Breach and Debt Retirement](https://corporate.target.com/press/release/2014/08/target-provides-preliminary-update-on-second-quarter-expenses-related-to-the-data-breach-and-debt-re) — Target, 2014-08-05
- [Krebs on Security: Inside Target Corp., Days After 2013 Breach](https://krebsonsecurity.com/2015/09/inside-target-corp-days-after-2013-breach/) — Krebs on Security, 2015-09-21
- [Target: Form 10-K for the Fiscal Year Ended January 28, 2017](https://www.sec.gov/Archives/edgar/data/27419/000002741917000008/tgt-20170128x10k.htm) — Target, 2017-03-08
- [Texas Attorney General: AG Paxton Announces $18.5 Million Settlement with Target to Resolve 2013 Data Breach](https://www.texasattorneygeneral.gov/news/releases/ag-paxton-announces-185-million-settlement-target-resolve-2013-data-breach) — Texas Attorney General, 2017-05-23
- [U.S. Department of Justice: Operator of Counter Antivirus Service "Scan4you" Sentenced to 14 Years in Prison](https://www.justice.gov/opa/pr/operator-counter-antivirus-service-scan4you-sentenced-14-years-prison) — U.S. Department of Justice, 2018-09-21
- [Krebs on Security: An Interview With the Target & Home Depot Hacker](https://krebsonsecurity.com/2024/11/an-interview-with-the-target-home-depot-hacker/) — Krebs on Security, 2024-11-14

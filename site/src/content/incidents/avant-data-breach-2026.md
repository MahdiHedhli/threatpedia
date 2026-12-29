---
eventId: "TP-2026-0438"
title: "Avant Data Breach Affects Nearly 11 Million People After Vendor Credentials Are Misused"
date: 2026-12-07
attackType: "Data Breach"
severity: critical
sector: "Financial Services"
geography: "United States"
threatActor: "Unknown (claimed by n0n)"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "n0n"
tags:
  - "avant"
  - "online-lending"
  - "financial-services"
  - "data-breach"
  - "third-party-risk"
  - "vendor-credentials"
  - "n0n"
  - "social-security-numbers"
  - "extortion"
sources:
  - url: "https://www.prnewswire.com/news-releases/avant-notifies-individuals-of-data-security-incident-885302182.html"
    publisher: "Avant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.avant.com/consumer-notice/"
    publisher: "Avant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-634041"
    publisher: "California Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.mass.gov/doc/2026-2174-avant-llc/download"
    publisher: "Commonwealth of Massachusetts"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/avant-data-breach-impacts-close-to-11-million-people/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://cyberinsider.com/avant-data-breach-11-million-people-personal-financial-information/"
    publisher: "CyberInsider"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.esecurityplanet.com/threats/news-avant-data-breach-nearly-11-million/"
    publisher: "eSecurity Planet"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/vendor-data-breach-exposes-chase-visa-mastercard-customer-info/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-20"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.claimdepot.com/cases/avant-data-breach-class-action-claims-nearly-11-million-customers-data-exposed"
    publisher: "ClaimDepot"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Avant says an unauthorized party used the credentials of a third-party vendor to reach data the lender stores."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Avant says the access was made with a vendor's credentials, which it later removed and revoked."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "SecurityWeek reported that the n0n extortion group listed Avant on its leak site and claimed the company refused to pay; Avant has not confirmed the claim."
---

## Summary

Avant, a Chicago online lender, announced on December 7, 2026 that someone had used a third-party vendor's credentials to reach personal information it stores. A filing with the Oregon Department of Justice, as reported by SecurityWeek and CyberInsider, puts the number of affected people at 10,986,148.

The exposed data varies by person. It can include Social Security numbers, dates of birth, government ID details, and bank account and routing numbers. For a smaller group, information about Avant-branded credit cards was also involved.

Avant believes the access began as early as April 8, 2026. It found the first sign on October 27, more than six months later. The company has not named the vendor or explained how the credentials were obtained.

The extortion group n0n named Avant on its leak site on December 2. Avant's public notices do not mention the group, a ransom demand, or any contact with an attacker.

## Technical Analysis

Avant's public account is short. An unauthorized party used credentials that belonged to a vendor to access data held by Avant. The company received an alert on October 27, 2026 and later established that it was evidence of that access. On November 7 it determined that personal information was involved.

The notices do not say:

- which vendor held the credentials, or what the vendor needed them for
- whether the credentials were stolen from the vendor, guessed, reused, or misused by an insider
- whether multifactor authentication protected the account
- which database, storage service, or application was reached
- whether data was copied out, as opposed to viewed

CyberInsider noted the last point: Avant describes access to stored data and has not said whether anything was taken.

No software vulnerability has been linked to the breach. The absence of a named system also means there are no technical indicators for other companies to search for.

The length of the exposure is the clearest lesson in the public record. The Oregon filing, as reported, lists a breach window of April 8 to October 26, 2026. A login that belongs to a real supplier can look normal for months, especially where nobody compares what the supplier reads with what its contract requires.

## Attack Chain

### Stage 1: Use of vendor credentials

An unauthorized party used a third-party vendor's credentials to reach data stored by Avant. The earliest date Avant has identified is April 8, 2026.

### Stage 2: Access to consumer records

The party had access to files that held identity, contact, and banking information. Avant has not described what was opened or in what volume.

### Stage 3: Detection and removal

An alert on October 27, 2026 led Avant to the activity. The company says it contained the incident and removed and revoked the vendor's credentials.

### Stage 4: Extortion claim

CyberInsider reported that n0n added an unnamed entry to its site on November 18 and attached Avant's name to it on December 2. SecurityWeek reported that the group says Avant refused to pay and that it has published data it claims came from the company. Avant has not confirmed that the group was responsible or that the data is genuine.

## Impact Assessment

**People affected.** The national total of 10,986,148 comes from the Oregon filing. It counts people, not exposed Social Security numbers or bank accounts. State counts published so far include about 1.2 million Texas residents, reported by SecurityWeek from a state filing, and 36,302 Rhode Island residents, stated in Avant's own notice.

**Who they are.** Avant says it has served more than four million customers, according to CyberInsider. The breach total is much larger, and Avant has not said how many of those affected were borrowers and how many only applied or appear in its files for another reason. People who never took out a loan with Avant may therefore receive a letter.

**Type of data.** Avant lists names together with one or more of the following:

- Social Security number, date of birth, and government ID information
- phone number, address, email address, and internal customer ID
- bank account number, routing number, or both
- card information for Avant-branded cards, for a limited subset

n0n claims to hold more, including credit reports of applicants, payment records, customer communications, and debt collection records. That is the group's description. Avant's notice does not list those categories.

**Risk.** Social Security numbers and dates of birth cannot easily be changed, so the risk of new-account fraud lasts well beyond the monitoring period. Details of a loan or an application would also make a fake message from a lender or a debt collector more convincing.

**Legal action.** At least one proposed class action has been filed. A complaint lodged on December 10, 2026 in the federal court for the Northern District of Illinois (case 1:26-cv-15420) alleges that data was stored without encryption on an internet-accessible part of the network. Those are allegations, and no court has ruled on them.

## Attribution

Avant has not named anyone. It says it notified law enforcement, and no agency has announced a suspect or an arrest.

The only claim comes from n0n, a data extortion group that began listing victims in September 2026. Its listing appeared five days before Avant's announcement, so the group was not simply repeating a public notice. That supports the claim but does not prove it. In November, companies whose data the group posted said the intrusion was at an outside provider, so a listing does not always mean that the named company was the one entered.

n0n has also claimed an attack on the data platform Qubole, reported in connection with incidents at JPMorgan Chase and other firms. No source reviewed says that Qubole was Avant's vendor. The reported dates overlap only at the end: access to Avant's data began in April, while BleepingComputer dates the Qubole activity to October 14 to 26.

## Timeline

### 2026-04-08 — Earliest known access

Avant believes this is the first date on which its data was accessed without authorization.

### 2026-10-26 — End of the reported breach window

The Oregon filing gives this as the last date of the exposure, according to CyberInsider and eSecurity Planet.

### 2026-10-27 — Avant identifies an alert

The company later concludes that the alert was evidence of unauthorized access.

### 2026-11-07 — Personal information confirmed as involved

Avant determines that the incident affected personal data.

### 2026-11-18 — Unnamed leak-site entry

n0n posts a listing that does not yet name the victim, CyberInsider reports.

### 2026-12-02 — n0n names Avant

The group identifies Avant on its leak site.

### 2026-12-07 — Public disclosure

Avant issues a press release and files notices with states, including California and Oregon.

### 2026-12-10 — Proposed class action filed

A complaint is lodged in federal court in Illinois.

## Remediation & Mitigation

Avant says it activated its incident response process, brought in outside specialists, revoked the vendor's credentials, and took steps to reduce the chance of a repeat. It has not described those steps.

**For people who receive a letter:**

- Enroll in the free TransUnion monitoring. It runs for 24 months from enrollment, and the sample letter filed in Massachusetts gives 90 days from the date on the letter to sign up.
- Place a free credit freeze with Equifax, Experian, and TransUnion. A freeze prevents most new accounts, while monitoring only reports them afterward.
- Watch the bank account used for loan payments and ask the bank about replacing the account number if unfamiliar debits appear.
- Treat calls, texts, and emails about an Avant loan or debt as suspect. Contact the company through its website or the notice line, 1-844-601-9587.

**For organizations that give vendors access to customer data**, these general measures address the weakness described above:

- Require phishing-resistant multifactor authentication for every vendor account, and accept logins only from expected networks or managed devices.
- Give each vendor its own accounts, limited to the records its work requires, and set them to expire.
- Record what vendor accounts read, and alert on bulk queries, unusual hours, and new source addresses.
- Remove or mask Social Security numbers and bank details that a vendor does not need, and delete data on declined applicants when legal retention periods end.
- Require vendors by contract to report credential theft quickly, and rehearse cutting off a vendor without waiting for its approval.

## Sources & References

- [Avant: Avant Notifies Individuals of Data Security Incident](https://www.prnewswire.com/news-releases/avant-notifies-individuals-of-data-security-incident-885302182.html) — Avant, 2026-12-07
- [Avant: Consumer Notice](https://www.avant.com/consumer-notice/) — Avant, 2026-12-25
- [California Office of the Attorney General: Submitted Breach Notification Sample: Avant, LLC](https://oag.ca.gov/ecrime/databreach/reports/sb24-634041) — California Office of the Attorney General, 2026-12-07
- [Commonwealth of Massachusetts: Data Breach Notification Letter 2026-2174: Avant, LLC](https://www.mass.gov/doc/2026-2174-avant-llc/download) — Commonwealth of Massachusetts, 2026-12-25
- [SecurityWeek: Avant Data Breach Impacts Close to 11 Million People](https://www.securityweek.com/avant-data-breach-impacts-close-to-11-million-people/) — SecurityWeek, 2026-12-11
- [CyberInsider: Avant data breach exposed financial information of 11 million people](https://cyberinsider.com/avant-data-breach-11-million-people-personal-financial-information/) — CyberInsider, 2026-12-09
- [eSecurity Planet: Avant Data Breach Affects Nearly 11 Million: What to Check](https://www.esecurityplanet.com/threats/news-avant-data-breach-nearly-11-million/) — eSecurity Planet, 2026-12-10
- [BleepingComputer: Vendor data breach exposes Chase, Visa, Mastercard customer info](https://www.bleepingcomputer.com/news/security/vendor-data-breach-exposes-chase-visa-mastercard-customer-info/) — BleepingComputer, 2026-11-20
- [ClaimDepot: Avant class action claims data breach exposed nearly 11 million people's data](https://www.claimdepot.com/cases/avant-data-breach-class-action-claims-nearly-11-million-customers-data-exposed) — ClaimDepot, 2026-12-16

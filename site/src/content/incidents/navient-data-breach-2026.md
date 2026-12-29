---
eventId: TP-2026-0569
title: "Navient: Borrower Data Exposed at Outside Law Firm, and Disputed Redwire Claim of 1.1 Million Loan Records"
date: 2026-06-08
attackType: Third-Party Data Breach
severity: high
sector: Financial Services / Student Loans
geography: United States
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "navient"
  - "student-loans"
  - "data-breach"
  - "third-party-breach"
  - "law-firm"
  - "ransomware"
  - "redwire"
  - "extortion"
  - "social-security-numbers"
sources:
  - url: "https://www.sec.gov/Archives/edgar/data/1593538/000114036126027441/ef20077249_8k.htm"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.stocktitan.net/sec-filings/JSM/8-k-navient-corp-reports-material-event-40f1052fd741.html"
    publisher: "StockTitan"
    publisherType: media
    reliability: R3
    publicationDate: "2026-07-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.navient.com/investors/fixed-income-information/asset-backed-securities"
    publisher: "Navient"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://wtvbam.com/2026/12/24/us-student-loan-firm-navient-investigates-alleged-theft-of-1-1-million-records/"
    publisher: "Reuters via WTVB"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.ransomware.live/id/TmF2aWVudEBSZWR3aXJl"
    publisher: "Ransomware.live"
    publisherType: community
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://startupfortune.com/navient-says-data-in-redwires-11-million-loan-record-claim-was-already-public/"
    publisher: "Startup Fortune"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/redwire-extortion-gang-claims-more-data-theft-victims-a-33631"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://breachnews.com/breaches/redwire-claims-intermountain-health-navient-regence-premier-inc/"
    publisher: "BreachNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-29"
    archived: false
  - url: "https://ransomnews.com/redwire-navient-freedom-mortgage-christmas-claims-2026/"
    publisher: "RansomNews"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-25"
    accessDate: "2026-12-29"
    archived: false
mitreMappings:
  - techniqueId: "T1486"
    techniqueName: "Data Encrypted for Impact"
    tactic: "Impact"
    attack-version: "v19"
    confidence: possible
    evidence: "Navient's filing describes a ransomware attack on an outside law firm that held borrower data. It does not say whether files were encrypted."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "In a separate matter, the extortion group Redwire listed Navient on its leak site and set a deadline for publishing loan records unless the company made contact. Navient disputes that the data is confidential."
---

## Summary

Navient, a US student loan company, was the subject of two separate data security matters in 2026.

The first is confirmed. In a filing with the Securities and Exchange Commission on July 2, 2026, Navient said that a ransomware attack on an outside law firm had given an unauthorized party access to borrower data. The data included names, dates of birth, addresses, and Social Security numbers. Navient learned of the attack on June 8 and judged it material on June 29. It found no evidence of access to its own systems.

The second is a claim. On December 24, 2026, an extortion group called Redwire said it held about 1.1 million Navient loan records and threatened to publish them on December 26. Navient told Reuters that its first review found the information was already public. It said it had seen no evidence that the material contained consumers' personally identifiable information or confidential company data. The investigation was continuing, and Reuters could not verify the data. The deadline has passed, and no source reviewed as of 2026-12-29 confirms that the records were published.

No source reviewed links the two matters.

## Technical Analysis

### The law firm incident

Navient's filing places the intrusion entirely within the law firm's environment. The firm provides legal services to Navient and held borrower information for that work. Navient does not name the firm, the ransomware, or the method of entry, and does not say whether files were encrypted.

### The Redwire claim

Redwire's listing, as recorded by the tracking site Ransomware.live, describes about 1.1 million borrower-loan financial records. Startup Fortune, citing the same listing, reported that the group ties them to Navient's private education loan securitization trusts between 2014 and 2026. The claimed fields include credit scores, annual income at underwriting, debt-to-income ratios, unpaid principal, repayment status, and delinquency or forbearance history.

Reuters looked at a sample of 20 spreadsheets. The columns appeared to show loan balances, interest rates, and loan statuses, and there did not appear to be borrower names. Redwire did not describe how it obtained the files in any source reviewed.

Some information about such trusts is meant to be public. Navient's investor site says that offering documents and past performance data for its trusts may be posted there. Startup Fortune noted that Navient has not said which public source it means, or whether that source holds the same level of detail as the group describes.

## Attack Chain

### Stage 1: Compromise of the law firm

An unauthorized party gained access to the environment of a law firm that works for Navient. The date and method are not public.

### Stage 2: Access to borrower data

The intruder accessed Navient borrower data held by the firm. Navient calls the event a ransomware attack.

### Stage 3: Separate extortion claim

In December, Redwire listed Navient on its leak site, said that private contact had gone unanswered, and set a publication deadline of December 26, 2026, at 15:49 UTC. That time has passed. Pages last updated on December 27 (RansomNews) and December 28 (BreachNews) do not report a release, and Ransomware.live still showed the group's "pending" label on December 29. No source describes an intrusion at Navient.

## Impact Assessment

| Matter | Data | People or records | Status |
|---|---|---|---|
| Law firm incident | Names, dates of birth, addresses, Social Security numbers | Not stated by Navient | Confirmed by Navient on July 2 |
| Redwire claim | Loan-level financial fields; no borrower names seen in the sample | About 1.1 million records, according to the group | Under investigation; disputed by Navient as of December 24 |

For the law firm incident, Navient's filing gives no number of borrowers, and the sources reviewed contain no confirmed count.

A name, date of birth, address, and Social Security number are enough to attempt new-account fraud, and none of them can easily be changed. That makes the law firm incident the more serious of the two for borrowers on present information.

The 1.1 million figure in the Redwire claim counts loan records, not people. Records without names can still be sensitive if they can be matched to individuals, but no source has shown that this is possible here.

Navient said the law firm incident did not disrupt its operations or customer service. It did not expect a material effect on its financial condition or results.

## Attribution

Nobody has been publicly identified as responsible for the attack on the law firm. The filing refers only to an unauthorized party.

Redwire is a new name. BankInfoSecurity reported that it surfaced in early December 2026, that it threatens to publish data but does not claim to encrypt systems, and that it is unclear whether it is a new crew or an offshoot of another. Reuters, citing eCrime.ch, put its claimed targets at roughly two dozen companies in healthcare, insurance, technology, and financial services. Ransomware.live advises caution about its claims until they are independently verified. The group did not respond to Reuters.

## Timeline

### 2026-06-08 — Navient learns of the law firm attack

### 2026-06-29 — Incident judged material

Navient bases the decision on the volume and sensitivity of the information.

### 2026-07-02 — SEC filing

Navient reports the incident on Form 8-K under Item 1.05, which covers material cybersecurity incidents. It says that it has informed law enforcement and that affected people and regulators are being notified.

### 2026-12-24 — Redwire listing and Navient response

The listing appears in the afternoon, UTC. The same day, Navient tells Reuters that it is investigating, that the information appears to be public already, and that it has notified law enforcement.

### 2026-12-26 — Deadline set by the group

Redwire's listing gives 15:49 UTC as the time of publication. No source reviewed as of 2026-12-29 confirms that the group published the records, and no newer statement from Navient was found.

## Remediation & Mitigation

Navient said it was investigating the law firm incident with outside cybersecurity experts and notifying affected borrowers and regulators as the law requires.

For borrowers, as general guidance:

- Anyone who receives a notice about the law firm incident should place a free credit freeze with each of the three US credit bureaus and take up any monitoring that the notice offers.
- Check credit reports for accounts or inquiries that are not familiar.
- Treat unexpected calls or emails about student loans with caution, even if they quote correct balances or repayment details. Contact the loan servicer through its official website instead.
- Do not look for or download data published by an extortion group.

For companies that share customer data with law firms and other professional advisers, as general guidance:

- Send only the fields a matter needs, and mask Social Security numbers where possible.
- Set deadlines for deleting case files and check that they are met.
- Include law firms in third-party risk reviews, with requirements for multi-factor authentication, encryption of stored files, and prompt incident notice.
- Keep an inventory of data that has been published for investors or regulators. It speeds up the assessment of claims that the same data was stolen.

## Sources & References

- [U.S. Securities and Exchange Commission: Navient Corporation Form 8-K, Item 1.05](https://www.sec.gov/Archives/edgar/data/1593538/000114036126027441/ef20077249_8k.htm) — U.S. Securities and Exchange Commission, 2026-07-02
- [StockTitan: Navient discloses third-party data breach incident](https://www.stocktitan.net/sec-filings/JSM/8-k-navient-corp-reports-material-event-40f1052fd741.html) — StockTitan, 2026-07-02
- [Navient: Asset-Backed Securities](https://www.navient.com/investors/fixed-income-information/asset-backed-securities) — Navient, 2026-12-25
- [Reuters via WTVB: US student loan firm Navient investigates alleged theft of 1.1 million records](https://wtvbam.com/2026/12/24/us-student-loan-firm-navient-investigates-alleged-theft-of-1-1-million-records/) — Reuters via WTVB, 2026-12-24
- [Ransomware.live: Navient listing by Redwire](https://www.ransomware.live/id/TmF2aWVudEBSZWR3aXJl) — Ransomware.live, 2026-12-24
- [Startup Fortune: Navient says data in Redwire's 1.1 million loan record claim was already public](https://startupfortune.com/navient-says-data-in-redwires-11-million-loan-record-claim-was-already-public/) — Startup Fortune, 2026-12-25
- [BankInfoSecurity: Redwire Extortion Gang Claims More Data Theft Victims](https://www.bankinfosecurity.com/redwire-extortion-gang-claims-more-data-theft-victims-a-33631) — BankInfoSecurity, 2026-12-07
- [BreachNews: Redwire Extortion Group Claims Data Theft From Intermountain Health, Navient, Regence and Premier Inc](https://breachnews.com/breaches/redwire-claims-intermountain-health-navient-regence-premier-inc/) — BreachNews, 2026-12-24
- [RansomNews: Redwire lists Navient, Freedom Mortgage and 17 others](https://ransomnews.com/redwire-navient-freedom-mortgage-christmas-claims-2026/) — RansomNews, 2026-12-25

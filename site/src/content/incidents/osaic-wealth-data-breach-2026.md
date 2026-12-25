---
eventId: "TP-2026-0543"
title: "Osaic Wealth Breach Exposes Data on 3.3 Million People (November 2026)"
date: 2026-11-01
attackType: "Data Breach"
severity: high
sector: "Financial Services"
geography: "United States"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "drivewealth-data-breach-2026"
tags:
  - "osaic"
  - "osaic-wealth"
  - "advisor-group"
  - "broker-dealer"
  - "financial-services"
  - "data-breach"
  - "api-security"
  - "social-security-numbers"
sources:
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA44235.pdf"
    publisher: "Osaic Wealth"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.iowaattorneygeneral.gov/media/cms/11302026_Osaic_Wealth_Inc_29F7E2F5A626F.pdf"
    publisher: "Iowa Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://oag.ca.gov/system/files/Osaic%20-%20California%20Notification.pdf"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf"
    publisher: "Indiana Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/osaic-wealth-data-breach-impacts-personal-info-of-33-million-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.investmentnews.com/independent-broker-dealers/osaic-reports-another-data-breach-aimed-at-clients/269326"
    publisher: "InvestmentNews"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.foxnews.com/tech/major-financial-data-breach-hits-3-3m-people"
    publisher: "Fox News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.claimdepot.com/data-breach/osaic-wealth-2026-12"
    publisher: "Claim Depot"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://settlementinsight.com/osaic-wealth-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Osaic's letters to the Iowa and Washington attorneys general say an unknown actor exploited a vulnerability in API endpoints reachable from the internet and acquired data through them."
---

## Summary

Osaic Wealth, a US broker-dealer and investment adviser based in Scottsdale, Arizona, lost personal data on 3,336,120 people in November 2026. The data includes names, Social Security numbers, and financial account numbers.

An unknown actor emailed the company on November 9 and claimed to have taken data from its systems. Osaic's investigation found that the actor had used a vulnerability in API endpoints that could be reached from the internet. The access lasted from November 1 to November 9.

The cause appears in letters that Osaic's lawyers sent to state attorneys general. The letter mailed to clients does not mention the API flaw or the email. It says only that an unauthorized party accessed the systems involved.

No group is known to have claimed the breach, and no misuse of the data has been confirmed in the sources reviewed.

## Technical Analysis

An application programming interface (API) lets programs exchange data directly, for example between a client portal and the database behind it. Osaic's letters to the Iowa and Washington attorneys general say that:

- the vulnerability was in API endpoints accessible from the internet
- an unknown actor exploited it and acquired data through those systems

Osaic told Washington that it has since fixed the vulnerabilities and strengthened the security of its API endpoints. The company has not said which application the endpoints served, what kind of vulnerability it was, or whether a login was needed to use it. No CVE number or product name has been published.

Descriptions of the exposed data differ slightly by document:

| Document | Data listed |
| --- | --- |
| Letter to clients | Name, Social Security number, account number, phone number, email address, and potentially other information given to Osaic |
| Letters to Iowa and Washington | Name, Social Security number, financial account number, and other information given to Osaic |
| Texas listing, as reported by BleepingComputer | Also refers to account numbers and credit or debit card numbers |

Osaic's own letters do not mention payment cards. The Texas wording may reflect a broad reporting category that groups account and card numbers, but no source reviewed confirms this.

## Attack Chain

### Stage 1: Exploitation of exposed API endpoints

From November 1, the actor used a flaw in internet-facing API endpoints to reach client data.

### Stage 2: Data theft

The actor acquired data through those systems until November 9.

### Stage 3: Email to the company

On November 9, the actor wrote to Osaic and claimed to have its data. Neither state letter says whether the email asked for money.

## Impact Assessment

**Total.** The Indiana attorney general's breach register lists 3,336,120 people affected overall. SecurityWeek reports the same number from Oregon's listing, and BleepingComputer reports it from the Texas portal.

**State figures.** These count residents of each state and are part of the total:

| State | Residents | Source of the figure |
| --- | --- | --- |
| Texas | 193,976 | Claim Depot, citing the state |
| Massachusetts | 73,740 | Claim Depot, citing the state |
| Indiana | 71,333 | Indiana breach register |
| Iowa | 68,899 | Osaic's letter to Iowa |
| Washington | 55,131 | Osaic's letter to Washington |

Osaic declined to give InvestmentNews a number. Its website says it works with more than 10,000 financial advisors and more than 4 million clients, with $810 billion in assets. Those figures describe the size of the business, not of the breach.

**Risk to clients.** Social Security numbers and account numbers do not expire on their own, so they can support identity theft long after the event. Someone who also has a client's phone number and email address can pose as an advisor or as Osaic. Fox News noted that nothing disclosed so far shows that anyone entered individual investment accounts or withdrew money. Osaic told Washington that it had added controls to help prevent fraudulent transactions in client accounts.

**Legal action.** A proposed nationwide class action, *White v. Osaic Wealth, Inc.* (No. 2:26-cv-11221), is before the federal court in Arizona. Settlement Insight gives two filing dates: December 8 according to the plaintiff's lawyers, and December 10 on the docket. It lists at least eight later suits against Osaic Wealth in the same court without saying whether each concerns the breach. No class had been certified, and the claims have not been tested.

**Earlier incident.** InvestmentNews describes this as the second breach Osaic has reported since 2023. In May 2023, when the group was named Advisor Group, its brokerages told Massachusetts about a breach that also involved Social Security numbers. That intrusion took place in 2021 and was traced to a third-party vendor's systems. Nothing published connects the two.

## Attribution

Osaic's letters refer only to an unknown actor. SecurityWeek and BleepingComputer both reported on December 2 that no known group had claimed the attack, and a further search on December 25 found no claim.

Another US brokerage, [DriveWealth](/incidents/drivewealth-data-breach-2026/), reported a large theft of investor data two months earlier. DriveWealth blamed social engineering, whereas Osaic describes an API flaw. No source reviewed links them.

## Timeline

### 2026-11-01 — Unauthorized access begins

The actor starts to access Osaic systems, according to the company's investigation.

### 2026-11-09 — Email from the actor

Osaic receives the claim that its data has been taken. This is also the last day of unauthorized access.

### 2026-11-11 — Access to client data confirmed

The investigation finds evidence that client data was accessed.

### 2026-11-15 — Data review completed

Osaic determines whose information was involved.

### 2026-11-25 — Letters to clients

Osaic begins mailing notices.

### 2026-11-30 — Notices to states

Counsel for Osaic writes to the Iowa attorney general. California receives its filing the same day, according to Claim Depot.

### 2026-12-02 — Total reported

SecurityWeek and BleepingComputer report the figure of 3,336,120.

### 2026-12-08 — Lawsuit

The plaintiff's lawyers give this as the filing date of the White case.

## Remediation & Mitigation

Osaic says it fixed the vulnerabilities, improved API security, and set up a call center at 1-833-301-9916. It offers 12 months of free three-bureau credit monitoring through a TransUnion service. Clients must enroll within 90 days of the date on their letter. For letters dated November 25, that falls on February 23, 2027.

**For affected clients:**

- Use the activation code in the letter before the deadline.
- Consider a credit freeze with each of the three US credit bureaus. It is free and does not depend on the monitoring offer.
- Review brokerage statements, and report any change of address, bank details, or beneficiary that you did not make.
- If someone calls or writes about the breach, hang up and contact your advisor on a number you already have.

**For organizations that expose APIs**, these general measures address the type of weakness Osaic describes:

- Keep an inventory of every endpoint reachable from the internet, including old versions and those built for partners. Remove the ones nobody needs.
- Check on the server, for every request, that the caller is allowed to see the specific record requested.
- Return only the fields the application needs. Mask Social Security numbers by default.
- Set rate limits, and alert when one account, token, or address reads an unusual number of client records.
- Keep API logs long enough to show which records were read. Those logs determine who must be notified.
- Give outsiders a monitored address for security reports, and send claims of stolen data to incident response at once.

## Sources & References

- [Osaic Wealth: Notice of data security incident to the Washington Attorney General (PDF)](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachA44235.pdf) — Osaic Wealth, 2026-11-30
- [Iowa Attorney General: Osaic Wealth, Inc. security breach notification (PDF)](https://www.iowaattorneygeneral.gov/media/cms/11302026_Osaic_Wealth_Inc_29F7E2F5A626F.pdf) — Iowa Attorney General, 2026-11-30
- [California Department of Justice: Osaic Wealth Notice of Data Breach (PDF)](https://oag.ca.gov/system/files/Osaic%20-%20California%20Notification.pdf) — California Department of Justice, 2026-11-25
- [Indiana Attorney General: 2026 year-to-date data breach report (PDF)](https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf) — Indiana Attorney General, 2026-12-25
- [SecurityWeek: Osaic Wealth Data Breach Affects 3.3 Million Individuals](https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/) — SecurityWeek, 2026-12-02
- [BleepingComputer: Osaic Wealth data breach impacts personal info of 3.3 million people](https://www.bleepingcomputer.com/news/security/osaic-wealth-data-breach-impacts-personal-info-of-33-million-people/) — BleepingComputer, 2026-12-02
- [InvestmentNews: Osaic reports another data breach aimed at clients](https://www.investmentnews.com/independent-broker-dealers/osaic-reports-another-data-breach-aimed-at-clients/269326) — InvestmentNews, 2026-12-04
- [Fox News: Major financial data breach hits 3.3M people](https://www.foxnews.com/tech/major-financial-data-breach-hits-3-3m-people) — Fox News, 2026-12-07
- [Claim Depot: Osaic Wealth Data Breach Impacts 3.3 Million Individuals: SSNs Exposed](https://www.claimdepot.com/data-breach/osaic-wealth-2026-12) — Claim Depot, 2026-12-17
- [Settlement Insight: Osaic Wealth Data Breach: 3.3 Million People, No Settlement Yet](https://settlementinsight.com/osaic-wealth-data-breach-lawsuit) — Settlement Insight, 2026-12-17

---
eventId: "TP-2026-0529"
title: "DriveWealth Breach Exposes Data from Revolut, Stake, and Hatch Investors (September 2026)"
date: 2026-09-04
attackType: "Data Breach"
severity: high
sector: "Financial Services"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "revolut-fake-government-data-request-2026"
tags:
  - "drivewealth"
  - "brokerage"
  - "fintech"
  - "third-party-risk"
  - "data-breach"
  - "social-engineering"
  - "revolut"
  - "stake"
  - "hatch"
sources:
  - url: "https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachM25855.pdf"
    publisher: "DriveWealth"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.atg.wa.gov/drivewealth-llc"
    publisher: "Washington State Office of the Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-13"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf"
    publisher: "Indiana Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.in.gov/attorneygeneral/consumer-protection-division/id-theft-prevention/files/Indiana-Data-Breach-Notification-Form.pdf"
    publisher: "Indiana Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2020-08-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.iowaattorneygeneral.gov/media/cms/9292026_DriveWealth_LLC_98934830247D0.pdf"
    publisher: "Iowa Attorney General"
    publisherType: government
    reliability: R1
    publicationDate: "2026-09-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://hellostake.com/au/blog/stake-updates/drivewealth-data-security-incident"
    publisher: "Stake"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://help.hatchinvest.nz/en/articles/16968497-drivewealth-cybersecurity-incident"
    publisher: "Hatch"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-27"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thenextweb.com/news/drivewealth-breach-revolut-customers-us-stocks"
    publisher: "The Next Web"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.1news.co.nz/2026/09/22/hatch-investors-warned-personal-data-may-be-exposed-in-us-cyber-breach/"
    publisher: "1News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.govtech.com/security/texas-ag-drivewealth-data-breach-may-have-impacted-2-5m"
    publisher: "GovTech"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-07"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://settlementinsight.com/drivewealth-data-breach-lawsuit"
    publisher: "Settlement Insight"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-02"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1684"
    techniqueName: "Social Engineering"
    tactic: "Stealth"
    attack-version: "v19"
    confidence: probable
    evidence: "DriveWealth attributed the access to a social engineering campaign run by unknown third parties. It has not said who was deceived or how."
---

## Summary

DriveWealth is a US broker that most of its end customers never deal with directly. It opens and holds US brokerage accounts for people who invest through other companies' apps. On September 4 and 5, 2026, an unauthorized party entered its network and copied personal data belonging to those customers.

The company says it contained the intrusion on September 5 and found no unauthorized trades, transfers, or withdrawals. Revolut, the Australian platform Stake, and the New Zealand platform Hatch all warned customers. Each said its own systems were not breached.

Two kinds of numbers are in circulation:

- **State counts.** DriveWealth reported exact or near-exact resident numbers to individual US states, including about 2.5 million in Texas, 460,956 in Indiana, and 358,104 in Washington.
- **The overall total.** Indiana's official breach register lists 30,000,000 people affected, a figure that most likely came from DriveWealth's own report to the state. It has no published breakdown, and the company's notice letters reviewed here do not state a total.

No group is known to have claimed the attack.

## Technical Analysis

DriveWealth's letters to state regulators, dated September 29, say that data was exfiltrated from its network. They do not explain how the intruder got in. In messages to customers of partner platforms, reported by The Next Web, the company blamed a social engineering campaign run by unknown third parties. That is the only cause it has given.

It has not disclosed who was deceived, what access was gained, which systems held the data, or whether a ransom was demanded.

The exposed fields depend on what each platform had passed to DriveWealth:

| Source of the information | Data listed |
| --- | --- |
| DriveWealth letters to state regulators | Full names, with dates of birth, partial DriveWealth account numbers, or Social Security numbers for some people |
| Revolut customers, per The Next Web | Name, contact details, employment, citizenship, age, gender, and a partial DriveWealth account number |
| Stake | Name, contact details, tax form status, country of taxation, DriveWealth account number, total portfolio value, cash balance, and buying power |
| Hatch | Contact details, investor profile information, cash balances, and portfolio values |

**Social Security numbers.** The first customer messages, in September, did not mention them. DriveWealth's letters of September 29 say that only a very limited number of people had theirs exposed.

**Bank and card details.** Accounts differ. DriveWealth says no passwords, card numbers, or bank account numbers were taken. Washington's official summary nevertheless lists "Financial & Banking Information," and coverage of the Texas report mentions financial information. The letter to Washington names partial DriveWealth account numbers, which may explain the category, but neither state's entry says so.

## Attack Chain

### Stage 1: Social engineering

DriveWealth says unknown parties used deception to gain access. The target and method are not public.

### Stage 2: Access to the network

The intruder was inside the network between September 4 and September 5.

### Stage 3: Theft of personal data

Personal records were copied out. DriveWealth finished reviewing the affected documents on September 28.

### Stage 4: Containment

The company says it contained the compromise on September 5 and has seen no unauthorized activity since.

## Impact Assessment

**Listed in official records and filings:**

- Indiana: 460,956 residents, and 30,000,000 people in total
- Washington: 358,104 residents
- Iowa: about 143,173 residents
- Rhode Island: about 62,074 residents, a figure DriveWealth repeats in its notices

**Reported from an official filing:** more than 2.5 million Texans, according to the Houston Chronicle's coverage of the state attorney general's listing.

The 30 million total should be read with care. It appears in a state register that lists reported breaches, not in a finding by the state. Indiana's reporting form is completed by the affected organization or someone acting for it, and asks for a total that includes Indiana residents. The figure therefore most likely came from DriveWealth's own report, but that report has not been published. None of DriveWealth's notices reviewed here repeats it, and the state counts seen so far add up to only a small part of it. Customers outside the United States could account for some of the gap, but no source reviewed gives that breakdown.

Revolut, Stake, and Hatch have not published how many of their customers are involved.

**Former customers are included.** US rules require brokers to keep records, so Hatch says data from closed accounts remained at DriveWealth. Revolut stopped sending data on customers in the European Economic Area in December 2023, which limits exposure there to older records.

**Risk to investors.** Someone who knows an investor's platform, account number, and approximate balance can write a convincing message. Stake and Hatch customers face this risk most directly because portfolio values were included. DriveWealth said in its notice that it was not aware of identity fraud resulting from the incident.

**Legal action.** Settlement Insight listed 13 proposed class actions in federal court in Manhattan as of early December. A docket entry on December 1 referred to consolidating the cases, though the listing did not show whether a judge had ordered that. No class had been certified. The claims have not been tested.

## Attribution

DriveWealth refers to unknown third parties. No source reviewed names a group, reports a ransom demand, or shows the data being offered for sale.

Revolut disclosed a [separate incident](/incidents/revolut-fake-government-data-request-2026/) in the same month, in which it handed data on about 680 customers to someone posing as a government agency. The two reached the public within two weeks of each other and both involved deception, but nothing published connects them.

## Timeline

### 2026-09-04 — Unauthorized access begins

An intruder enters DriveWealth's network.

### 2026-09-05 — Access contained

DriveWealth says it contained the compromise.

### 2026-09-21 — Stake warns customers

Stake publishes its notice and says it has informed the Australian and New Zealand privacy regulators.

### 2026-09-22 — Hatch warning reported

1News reports that Hatch has emailed investors and notified New Zealand Police and the National Cyber Security Centre.

### 2026-09-24 — Revolut customers notified

Affected Revolut customers receive messages about the incident.

### 2026-09-28 — Document review ends

DriveWealth completes its review of the data involved.

### 2026-09-29 — State notifications begin

Letters go to US state attorneys general.

### 2026-10-02 — Texas listing posted

The Texas report puts the number of affected residents above 2.5 million.

### 2026-12-01 — Lawsuits move toward consolidation

A docket entry about consolidating the cases appears in the lowest-numbered one in New York, according to Settlement Insight.

## Remediation & Mitigation

DriveWealth's letters offer 12 months of free credit monitoring through Cyberscout, a TransUnion company. The offer had a 90-day enrollment window from the date of the letter, so people who were notified in late September should check whether it is still open.

**For affected investors:**

- Treat unexpected messages about your account as suspicious, even if they quote a correct balance or account number. Open the app directly.
- If your letter lists a Social Security number, consider a credit freeze with each of the three US credit bureaus.
- Check with your platform even if you closed the account years ago.

**For platforms that rely on a partner broker:**

- Send only the fields the partner needs, and record what it already holds, including data on former customers.
- Agree in advance who notifies customers and regulators, and how quickly affected records can be identified.

**For firms with help desks or staff who can grant access**, these general measures reduce the risk from social engineering:

- Verify identity through a separate known channel before resetting credentials or enrolling a device.
- Use phishing-resistant authentication for remote and administrative access.
- Alert on bulk reads or exports of customer records, especially soon after an account reset.

## Sources & References

- [DriveWealth: Notice of data breach to the Washington Attorney General (PDF)](https://agportal-s3bucket.s3.amazonaws.com/databreach/BreachM25855.pdf) — DriveWealth, 2026-09-29
- [Washington State Office of the Attorney General: DriveWealth, LLC](https://www.atg.wa.gov/drivewealth-llc) — Washington State Office of the Attorney General, 2026-10-13
- [Indiana Attorney General: 2026 year-to-date data breach report (PDF)](https://www.in.gov/attorneygeneral/resources/DB%20Report%20YTD%202026.12.pdf) — Indiana Attorney General, 2026-12-25
- [Indiana Attorney General: Indiana Data Breach Notification Form (PDF)](https://www.in.gov/attorneygeneral/consumer-protection-division/id-theft-prevention/files/Indiana-Data-Breach-Notification-Form.pdf) — Indiana Attorney General, 2020-08-01
- [Iowa Attorney General: DriveWealth security breach notification (PDF)](https://www.iowaattorneygeneral.gov/media/cms/9292026_DriveWealth_LLC_98934830247D0.pdf) — Iowa Attorney General, 2026-09-29
- [Stake: DriveWealth Data Security Incident](https://hellostake.com/au/blog/stake-updates/drivewealth-data-security-incident) — Stake, 2026-09-21
- [Hatch: DriveWealth cybersecurity incident](https://help.hatchinvest.nz/en/articles/16968497-drivewealth-cybersecurity-incident) — Hatch, 2026-09-27
- [The Next Web: DriveWealth breach exposes data of Revolut customers who traded US stocks](https://thenextweb.com/news/drivewealth-breach-revolut-customers-us-stocks) — The Next Web, 2026-09-24
- [1News: Hatch investors warned personal data may be exposed in US cyber breach](https://www.1news.co.nz/2026/09/22/hatch-investors-warned-personal-data-may-be-exposed-in-us-cyber-breach/) — 1News, 2026-09-22
- [GovTech: Texas AG: DriveWealth Data Breach May Have Impacted 2.5M](https://www.govtech.com/security/texas-ag-drivewealth-data-breach-may-have-impacted-2-5m) — GovTech, 2026-10-07
- [Settlement Insight: DriveWealth Data Breach: Lawsuits in Manhattan, No Settlement Yet](https://settlementinsight.com/drivewealth-data-breach-lawsuit) — Settlement Insight, 2026-12-02

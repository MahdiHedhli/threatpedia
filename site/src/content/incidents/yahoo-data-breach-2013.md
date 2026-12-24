---
eventId: TP-2013-0002
title: "Yahoo 2013 Data Breach"
date: 2013-08-01
attackType: Data Breach
severity: critical
sector: Technology
geography: United States
threatActor: Unknown
attributionConfidence: A6
attributionRationale: "Yahoo blamed an unauthorized third party and said it could not identify the intrusion behind the theft. Its former chief executive repeated that to the U.S. Senate in November 2017. One security firm, InfoArmor, blamed a criminal group it called Group E."
reviewStatus: "draft_ai"
confidenceGrade: A
generatedBy: dangermouse-bot
generatedDate: 2026-04-19
cves: []
relatedSlugs:
  - "yahoo-data-breach-2014"
tags:
  - data-breach
  - yahoo
  - email
  - technology
  - credentials
  - consumer
sources:
  - url: "https://www.oag.ca.gov/system/files/Yahoo%20Notification%20Materials_0.pdf"
    publisher: "Yahoo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://help.yahoo.com/kb/SLN27925.html"
    publisher: "Yahoo"
    publisherType: vendor
    reliability: R1
    publicationDate: "2016-12-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://threatpost.com/stolen-yahoo-data-sold-to-spammers-one-government-client/122595"
    publisher: "Threatpost"
    publisherType: media
    reliability: R2
    publicationDate: "2016-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm"
    publisher: "Oath"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-10-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.yahoo.com/news/yahoo-says-3-billion-accounts-205639389.html"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2017-10-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.govinfo.gov/content/pkg/CHRG-115shrg33395/html/CHRG-115shrg33395.htm"
    publisher: "U.S. Government Publishing Office"
    publisherType: government
    reliability: R1
    publicationDate: "2017-11-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sec.gov/news/press-release/2018-71"
    publisher: "U.S. Securities and Exchange Commission"
    publisherType: government
    reliability: R1
    publicationDate: "2018-04-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://natlawreview.com/article/court-approves-class-action-settlement-re-yahoo-inc-customer-data-security-breach"
    publisher: "The National Law Review"
    publisherType: media
    reliability: R2
    publicationDate: "2020-08-03"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "possible"
    evidence: "Yahoo says data tied to all of its user accounts was stolen in August 2013. It never identified the intrusion, so how the data was collected is not known."
---

## Summary

In August 2013, someone stole data tied to every Yahoo user account that existed at the time, about 3 billion in all. Yahoo learned of the theft in November 2016, when law enforcement gave it files that a third party said held Yahoo user data. It disclosed the breach on December 14, 2016, and put the number at more than 1 billion accounts. In October 2017, after Verizon had bought the company, the figure was raised to all 3 billion.

Yahoo said it could not identify the intrusion behind the theft. One security firm blamed a criminal group, but no official source cited here names anyone. The breach is separate from the [2014 theft](/incidents/yahoo-data-breach-2014/), which U.S. prosecutors tie to Russian intelligence officers.

## Technical Analysis

Little is known about how the data was taken. Yahoo and its outside forensic experts analyzed the files and concluded that they appeared to be real user data, most likely stolen in August 2013. They did not find the intrusion itself.

Yahoo said the stolen data may have included:

- names, email addresses, telephone numbers, and dates of birth
- passwords hashed with MD5
- for some accounts, security questions and answers, either encrypted or unencrypted

Yahoo said the data did not include passwords in clear text, payment card data, or bank account information.

MD5 is a fast hash, which makes weak passwords easier to guess from stolen hashes. Yahoo said it had begun moving to the slower, salted bcrypt function in summer 2013. The passwords stolen in August 2013 were still described as MD5 hashes.

The same December 2016 notice also covered forged login cookies used in 2015 and 2016. Yahoo connected some of that activity to the actor it blamed for the 2014 theft, not to the 2013 one.

## Attack Chain

### Stage 1: Unknown Intrusion

Yahoo has not said how the attacker got in, which systems were reached, or how long the access lasted. It said it had been unable to identify the intrusion.

### Stage 2: Data Theft

User account data left Yahoo in or around August 2013. The method is not known.

## Impact Assessment

The theft touched all 3 billion accounts. Reuters quoted a Yahoo official as saying that many of these had been opened but never used, or used only briefly, so the figure is not a count of people.

The disclosures came while Verizon was buying Yahoo. Verizon cut its price by $350 million after the 2013 and 2014 breaches became public.

In July 2020, a federal court in California approved a $117.5 million class action settlement. It covered about 194 million class members and several Yahoo breaches, not only this one.

The $35 million penalty that Altaba, formerly Yahoo, agreed to pay the U.S. Securities and Exchange Commission in April 2018 concerned the late disclosure of the December 2014 breach. The agency's announcement does not mention the 2013 theft.

## Attribution

The attacker is unknown. Yahoo's notice blamed an unauthorized third party. In November 2017, former chief executive Marissa Mayer told a U.S. Senate committee that the company and its experts had been unable to identify the intrusion.

The security firm InfoArmor gave a different account in December 2016. It said a criminal group it called Group E had broken in, probably in spring 2013, and had sold the database to at least three buyers. Yahoo has not confirmed this account in the sources cited here.

The charges that the U.S. Department of Justice announced in March 2017 against two Russian intelligence officers and two hackers concern the [2014 breach](/incidents/yahoo-data-breach-2014/).

## Timeline

### 2013-08 — User Data Stolen

Yahoo dates the theft to August 2013. No exact day has been given.

### 2016-11 — Yahoo Receives the Files

Law enforcement gives Yahoo data files that a third party claimed were Yahoo user data.

### 2016-12-14 — Breach Disclosed

Yahoo says more than 1 billion accounts were affected.

### 2017-10-03 — Figure Raised to 3 Billion

Yahoo, by then part of Verizon, says all accounts were affected. It cites new information and an investigation with outside forensic experts.

### 2017-11-08 — Senate Hearing

Mayer and Karen Zacharia of Verizon testify about the breach.

### 2020-07 — Settlement Approved

A federal court approves the $117.5 million class action settlement.

## Remediation & Mitigation

After the 2016 disclosure, Yahoo required potentially affected users to change their passwords and cancelled unencrypted security questions and answers. In October 2017 it began emailing the additional affected users.

Yahoo advised users to change passwords and security answers on any other account that shared them, to check accounts for suspicious activity, and to be wary of messages asking for personal information. Anyone who had a Yahoo account in 2013 and still uses the same password or answers elsewhere should replace them.

General steps for companies that store user accounts:

- Hash passwords with a slow, salted function, and finish the move from older hashes quickly instead of waiting for each user to sign in.
- Do not store security answers in readable form.
- Log and alert on bulk reads and copies of user data, and keep the logs long enough to investigate an old theft.

## Sources & References

- [Yahoo: Important Security Information for Yahoo Users](https://www.oag.ca.gov/system/files/Yahoo%20Notification%20Materials_0.pdf) — Yahoo, 2016-12-14
- [Yahoo: Yahoo Security Notice December 14, 2016](https://help.yahoo.com/kb/SLN27925.html) — Yahoo, 2016-12-14
- [Threatpost: Stolen Yahoo Data Sold to Spammers, One Government Client](https://threatpost.com/stolen-yahoo-data-sold-to-spammers-one-government-client/122595) — Threatpost, 2016-12-19
- [Oath: Yahoo Provides Notice to Additional Users Affected by Previously Disclosed 2013 Data Theft](https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm) — Oath, 2017-10-03
- [Reuters: Yahoo says all 3 billion accounts hacked in 2013 data theft](https://www.yahoo.com/news/yahoo-says-3-billion-accounts-205639389.html) — Reuters, 2017-10-03
- [U.S. Government Publishing Office: Protecting Consumers in the Era of Major Data Breaches (Senate Hearing 115-401)](https://www.govinfo.gov/content/pkg/CHRG-115shrg33395/html/CHRG-115shrg33395.htm) — U.S. Government Publishing Office, 2017-11-08
- [U.S. Securities and Exchange Commission: Altaba, Formerly Known as Yahoo!, Charged With Failing to Disclose Massive Cybersecurity Breach; Agrees To Pay $35 Million](https://www.sec.gov/news/press-release/2018-71) — U.S. Securities and Exchange Commission, 2018-04-24
- [The National Law Review: Court Approves Class Action Settlement in RE: YAHOO! Inc. Customer Data Security Breach Litigation](https://natlawreview.com/article/court-approves-class-action-settlement-re-yahoo-inc-customer-data-security-breach) — The National Law Review, 2020-08-03

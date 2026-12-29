---
eventId: TP-2026-0564
title: "Fidelity International UK Personal Investing Customer Data Breach"
date: 2026-12-23
attackType: Data Breach
severity: medium
sector: Financial Services
geography: United Kingdom
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "fidelity-international"
  - "data-breach"
  - "email-platform"
  - "investment-platform"
  - "financial-services"
  - "phishing-risk"
  - "united-kingdom"
sources:
  - url: "https://www.fidelity.co.uk/customer-communication/"
    publisher: "Fidelity International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fidelity.co.uk/services/why-fidelity/"
    publisher: "Fidelity International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://fidelity.com.au/about-fidelity/institutional-overview"
    publisher: "Fidelity International"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/fidelity-uk-investment-platform-data-breach"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://moneyweek.com/investments/fidelity-international-security-incident"
    publisher: "MoneyWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.yahoo.com/news/world/articles/fidelity-becomes-latest-uk-firm-162205063.html"
    publisher: "The Independent"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://finance.yahoo.com/technology/ai/articles/830-000-fidelity-customers-details-110510502.html"
    publisher: "The Telegraph"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-23"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.investing.com/news/stock-market-news/factboxglobal-finance-industry-grapples-with-surge-in-cyberattacks-5103720"
    publisher: "Reuters"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/fidelity-investments-says-data-breach-affects-over-77-000-people/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2024-10-10"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "Fidelity International says a third party obtained customer details through a platform it uses to send email. It has not said how the platform was entered or how the data was taken from it."
---

## Summary

Fidelity International said on December 23, 2026 that an unauthorized third party had obtained personal details of some customers of its Personal Investing business in the United Kingdom. The details are names, email addresses, dates of birth, and postcodes. They came from a platform the company uses to email customers, which it says is separate from the systems that manage investments.

The company has not said how many people are affected. The Telegraph reported, without naming a source, that details tied to about 830,000 accounts were potentially at risk, and that the firm declined to give a number. A figure of more than 1.7 million has also circulated. That is the company's own count of all its UK customers as of September 30, 2026, not a count of victims.

Fidelity International is a different company from Fidelity Investments, the Boston-based firm that serves US customers. It began in 1969 as the international arm of Fidelity Investments and says it has been independent since 1980. None of the sources reviewed connects US accounts to this breach.

The firm says client money and investments are safe. No attacker had been named or had claimed the breach in the sources reviewed as of December 24.

## Technical Analysis

The affected system is a customer email platform. Fidelity International has not said whether it runs the platform itself or buys it as a service, and has not named a supplier. It has not explained how the intruder got in, when the access began, or how long it lasted. It says only that the access was removed immediately.

The company has not described malware, a software flaw, or stolen credentials. Statements about the method would be guesswork at this stage.

Email platforms hold contact lists and the fields used to personalize or segment messages. That fits the set of details named here. It also explains how personal data can be taken without any contact with accounts, holdings, or payments.

## Attack Chain

### Stage 1: Access to the email platform

An unauthorized party gained access to a platform used to send email to customers. The method and date are not public.

### Stage 2: Collection of customer details

The party obtained names, email addresses, dates of birth, and postcodes of some Personal Investing customers.

### Stage 3: Removal of access

Fidelity International says it cut off the access and began contacting affected customers directly.

## Impact Assessment

### Who is affected

The notice refers only to Personal Investing customers. The Independent reported that this covers retail products such as individual savings accounts, self-invested personal pensions, and general investment accounts, and that adviser platform clients and workplace pension members are not affected. The notice does not address former customers.

### Numbers

| Figure | What it measures | Source |
|---|---|---|
| Not disclosed | Customers whose details were taken | Fidelity International had given no number as of December 24, 2026 |
| About 830,000 | Accounts potentially at risk, not confirmed victims | The Telegraph, unnamed source; not confirmed by the company |
| Over 1.7 million | All UK customers across the business | Fidelity International website, as of September 30, 2026 |

MoneyWeek describes the 1.7 million as spanning personal investing, workplace investing, and the adviser platform. Because only the first of these is involved, the number affected should be smaller than the total.

### Risk to customers

The company says customers do not need to change their passwords. It does not list passwords, bank details, or account balances among the data taken.

The main risk is targeted fraud. A name, birth date, and postcode are often used in identity checks, and they help a scammer sound like the real firm. A birth date cannot be changed, so the risk does not end when the incident closes.

### Wider pattern

The Record called this the third major UK investment platform to report a breach in December. Reuters lists Hargreaves Lansdown, which disclosed on December 9 that account details and National Insurance numbers had been reached, and AJ Bell, which on December 14 reported access to information on a small number of customers. No source reviewed says the three are connected.

## Attribution

Fidelity International refers only to an unauthorized third party. No government agency or security firm had attributed the breach, and no group's claim was reported, in the sources reviewed as of December 24, 2026.

## Timeline

### Date not disclosed — Access to the email platform

The company has not said when the access started or was found.

### 2026-12-23 — Public notice

Fidelity International publishes a customer communication and starts contacting those affected.

### 2026-12-24 — Included in a wider tally

Reuters lists the breach among a run of attacks on financial firms. No number of affected customers has been released.

## Remediation & Mitigation

For customers of Fidelity International in the UK:

- Treat unexpected calls, emails, or messages about your investments with caution, even when they quote correct personal details. The firm says it will never ask for online login credentials by phone, email, or messaging.
- To check a message, use contact details from the company's website, not those in the message.
- Use a unique password and two-step verification on the email account linked to your investments, as general practice.

The notice is not addressed to customers of the US firm Fidelity Investments. That company had a separate breach in August 2024, which affected 77,099 of its customers, BleepingComputer reported at the time.

For organizations that use email or marketing platforms, as general guidance:

- Keep only the fields a mailing needs. A full date of birth is rarely one of them.
- Require phishing-resistant sign-in for platform administrators and limit who can export contact lists.
- Alert on large exports, new API keys, and logins from unfamiliar locations.
- Include these platforms in incident plans and supplier reviews, since they hold customer data at scale.

## Sources & References

- [Fidelity International: Information about a security issue](https://www.fidelity.co.uk/customer-communication/) — Fidelity International, 2026-12-23
- [Fidelity International: Why Invest with Fidelity | Trusted Investing Platform in the UK](https://fidelity.co.uk/services/why-fidelity/) — Fidelity International, 2026-09-30
- [Fidelity International: Overview | Fidelity Australia](https://fidelity.com.au/about-fidelity/institutional-overview) — Fidelity International, 2026-12-25
- [The Record: Fidelity becomes latest UK investment platform to report data breach](https://therecord.media/fidelity-uk-investment-platform-data-breach) — The Record, 2026-12-23
- [MoneyWeek: Fidelity International latest provider to be hit by security incident – do you need to do anything?](https://moneyweek.com/investments/fidelity-international-security-incident) — MoneyWeek, 2026-12-23
- [The Independent: Fidelity becomes latest UK firm hit by data breach as customer warned of scam risk](https://www.yahoo.com/news/world/articles/fidelity-becomes-latest-uk-firm-162205063.html) — The Independent, 2026-12-23
- [The Telegraph: 830,000 Fidelity customers' details at risk after cyberattack](https://finance.yahoo.com/technology/ai/articles/830-000-fidelity-customers-details-110510502.html) — The Telegraph, 2026-12-23
- [Reuters: Factbox-Global finance industry grapples with surge in cyberattacks](https://www.investing.com/news/stock-market-news/factboxglobal-finance-industry-grapples-with-surge-in-cyberattacks-5103720) — Reuters, 2026-12-24
- [BleepingComputer: Fidelity Investments says data breach affects over 77,000 people](https://www.bleepingcomputer.com/news/security/fidelity-investments-says-data-breach-affects-over-77-000-people/) — BleepingComputer, 2024-10-10

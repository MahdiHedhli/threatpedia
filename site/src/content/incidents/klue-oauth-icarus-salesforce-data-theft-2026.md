---
eventId: "TP-2026-0442"
title: "Klue OAuth Token Theft and Icarus Salesforce Data Extortion (June 2026)"
date: 2026-06-11
attackType: "Supply Chain"
severity: "high"
sector: "Technology"
geography: "Global"
threatActor: "Icarus"
attributionConfidence: "A2"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "shinyhunters"
  - "unc6671-blackfile"
  - "ivanti-itsm-cloud-compromise-2026"
tags:
  - "klue"
  - "icarus"
  - "salesforce"
  - "oauth-tokens"
  - "supply-chain"
  - "third-party-risk"
  - "crm-data"
  - "extortion"
  - "github-token"
  - "huntress"
  - "lastpass"
sources:
  - url: "https://klue.com/blog/an-update-on-recent-klue-security-incident"
    publisher: "Klue"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://klue.com/blog/crowdstrike-investigation-summary-and-security-improvements"
    publisher: "Klue"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://klue.com/blog/what-a-security-incident-taught-us-about-securing-a-modern-saas-platform"
    publisher: "Klue"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.huntress.com/blog/klue-breach-investigation"
    publisher: "Huntress"
    publisherType: research
    reliability: R1
    publicationDate: "2026-06-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response"
    publisher: "LastPass"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.zerofox.com/intelligence/zerofox-intelligence-profile-icarus/"
    publisher: "ZeroFox"
    publisherType: research
    reliability: R2
    publicationDate: "2026-06-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://thehackernews.com/2026/06/salesforce-disables-klue-app.html"
    publisher: "The Hacker News"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/klue-oauth-breach-victim-list-grows-as-icarus-hackers-claim-attack"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/more-cybersecurity-firms-disclose-impact-from-klue-hack/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/beyondtrust-lastpass-impacted-by-klue-salesforce-incident/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-24"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/more-klue-breach-victims-identified-as-hackers-get-hacked/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://techcrunch.com/2026/06/25/hacked-klue-says-criminals-are-deleting-stolen-customer-data-but-now-other-hackers-are-making-threats/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-25"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1199"
    techniqueName: "Trusted Relationship"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Klue says the attacker used its integrations to reach connected customer environments."
  - techniqueId: "T1528"
    techniqueName: "Steal Application Access Token"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Klue says unauthorized code in its integration service collected OAuth access and refresh tokens for Salesforce."
  - techniqueId: "T1213.004"
    techniqueName: "Customer Relationship Management Software"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress and LastPass say data was taken from their Salesforce environments with tokens stolen from Klue."
  - techniqueId: "T1059.006"
    techniqueName: "Python"
    tactic: "Execution"
    attack-version: "v19"
    confidence: probable
    evidence: "ReliaQuest reported automated Python scripts querying the Salesforce API, and Huntress logged Python user agents."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Huntress received extortion emails on June 16, and Icarus listed Klue and Huntress on its leak site."
---

## Summary

An intruder broke into Klue, a maker of market intelligence software, on June 11, 2026, and stole the OAuth tokens that connect its product to customers' other services. An OAuth token lets one service act in another without a password. The attacker used the tokens to copy sales and contact data from customers' Salesforce environments. Many of the customers that disclosed a theft are security companies, among them Huntress, BeyondTrust, Recorded Future, Tanium, Snyk, and LastPass.

An extortion group called Icarus claimed the attack. Klue told customers on June 24 that Icarus said it was deleting the data. A second, unnamed group then claimed to hold the same data and demanded payment.

About two dozen customers had confirmed a theft by June 26, according to SecurityWeek. The larger figure of 195 comes from the second group, and Klue has published no count. No newer total was found in searches on December 25, 2026.

## Technical Analysis

**How the attacker got into Klue.** The intrusion began with a GitHub personal access token, a credential that gave access to Klue's code. Klue says it was created in 2022 for a pilot project with an outside vendor. Neither Klue nor CrowdStrike, which investigated, could establish how that token was first exposed. Klue's early statements called it a legacy credential associated with an integration service.

**How the tokens were taken.** Klue's technology chief says the attacker downloaded source code, obtained a second token, looked for other credentials, and then used a build and deployment path to put a tampered workload into production. That code sent out integration credentials, including access and refresh tokens for Salesforce.

**How customer data was taken.** The attacker queried customers' environments directly with the tokens. ReliaQuest, quoted by The Hacker News, saw Python scripts that listed the available objects and then paged through the results. It recorded nearly 1,000 queries in 15 minutes against one environment, and more than six hours of extraction from another.

Salesforce said the issue did not come from a flaw in its platform. Klue says it has no evidence that content stored in its own product was affected.

## Attack Chain

### Stage 1: A Forgotten Credential

The attacker used the GitHub token from 2022. When the attacker first had it is not known.

### Stage 2: Code in the Integration Service

On June 11 the attacker added unauthorized code to the service that manages Klue's integrations, and collected customers' tokens.

### Stage 3: Bulk Export from Customers

With valid tokens, the attacker read customer relationship records through the Salesforce programming interface. No customer password or login prompt was involved.

### Stage 4: Extortion

Huntress staff received extortion emails on June 16 that gave a 48-hour limit. The sender used the name "mr bean" and a contact ID that matched the one on the Icarus leak site. Icarus listed Klue on June 19 and Huntress on June 22.

## Impact Assessment

**What was taken.** Reports describe business contact details and sales records, not product or infrastructure access:

| Company | What it says was accessed |
|---|---|
| Huntress | Names, work emails, phone numbers, business addresses, subscription and pricing details, and sales communications of customers and partners |
| LastPass | Contact details, support case data, and sales data. Customer vaults were not affected |
| Gong | Names, job titles, and emails of internal licensed users. No direct impact on call recordings or transcripts |

Support cases deserve attention because customers sometimes paste sensitive details into them.

**Who was affected.** Companies reported to have confirmed a theft include:

- **By June 25:** 8x8, BeyondTrust, Gong, HackerOne, Huntress, Insurity, Jamf, LastPass, OneTrust, Pendo, Recorded Future, Snyk, Sprout Social, and Tanium
- **Added by June 26:** AlertMedia, Blackbaud, Camunda, Cresta, Deel, Lucanet, Link11, and Tines

**Services beyond Salesforce.** Klue disabled integrations with HubSpot, SharePoint, Zoom, Gong, Chorus, Clari, Google Drive, and Slack as well. That was a precaution and does not show that data was taken from each one.

**Follow-on risk.** Contact and deal data helps criminals write convincing phishing messages. The deletion that Icarus promised cannot be verified.

## Attribution

Icarus claimed the attack on its leak site. Huntress has high confidence in the link because the extortion emails carried the same contact ID as the site, and Klue has said it was in contact with the group.

Little is known about Icarus. The group says it has been active since April 28, 2026. ZeroFox describes it as financially motivated and operationally immature.

**Not established as ShinyHunters.** The method resembles earlier thefts of Salesforce data through connected applications, some of them claimed by [ShinyHunters](/threat-actors/shinyhunters/). Huntress researcher John Hammond said there was no sign that Icarus was connected to those incidents. ZeroFox noted that a Telegram channel with claimed ties to Scattered Lapsus$ Hunters reposted the Icarus leak post, and judged the link inconclusive.

**The second group.** Klue told customers that, according to Icarus, another party had obtained samples covering some customers. That party claimed to have all of the data and alleged that Klue had paid Icarus. TechCrunch found no independent confirmation of a payment, and Klue did not answer its question.

## Timeline

### 2026-06-11 — Tokens Stolen

The attacker adds code to Klue's integration service and collects credentials.

### 2026-06-12 — Detection and Containment

Klue disables the affected systems and rotates credentials. Its first statement says it identified the activity. Its July 1 summary says Salesforce alerted it. CrowdStrike found no attacker activity at Klue after this date.

### 2026-06-16 — Extortion Emails

Huntress employees receive the first messages.

### 2026-06-18 — Huntress Goes Public

Huntress publishes its investigation, and Klue publishes a statement from its chief executive. The Hacker News reports the next day that Salesforce has disabled the Klue app.

### 2026-06-19 — Icarus Claims the Attack

Klue appears on the group's leak site.

### 2026-06-22 — LastPass Discloses

LastPass says customer contact and support data was accessed. Huntress data is listed on the leak site the same day.

### 2026-06-24 — Deletion Promise and Second Group

Klue relays the Icarus promise to delete the data. The other group's claims become public. The Icarus site is offline by the next morning.

### 2026-07-01 — Investigation Summary

Klue publishes a summary of CrowdStrike's findings.

### 2026-07-31 — Root Cause Detailed

Klue's technology chief describes the 2022 token and the path to production.

## Remediation & Mitigation

Klue revoked the stolen tokens and removed the code. It says it has since blocked GitHub personal access tokens across the company, replaced them with short-lived credentials, and widened monitoring. It says it is adding refresh token rotation and IP allow-listing for customer connections.

**If your organization used Klue in June 2026:**

- Confirm that every token and connected-app authorization issued to Klue before June 12 has been revoked, and end active sessions of those services. Huntress says that revoking the integration may not be enough.
- Search Salesforce API logs from June 11 onward for the indicators below and for unusual query volumes by the Klue integration user.
- Identify which contacts and support cases were readable, and warn the people concerned about targeted phishing.
- Do not treat a promise of deletion as the end of the exposure.

Indicators published by Huntress, some of them supplied by Klue:

| Indicator | Type |
|---|---|
| 138.226.246[.]94, 212.86.125[.]24, 213.111.148[.]90, 94.154.32[.]160 | Source addresses |
| User agent `5238`, or a blank value | Nearly all malicious requests seen by Huntress |
| `/services/data/v59.0/query/` | Salesforce query path in nearly all malicious requests. Legitimate integrations can use it too |
| `Python-urllib/3.12` and `Python-urllib/3.14` | A small share of the requests |
| house[.]com[.]au, robinskitchen[.]com[.]au, baccarat[.]com[.]au | Domains that sent extortion emails, believed to come from a compromised mail server |

**For any connected application:**

- Give each integration only the objects it needs, and restrict its token to known addresses where the platform allows it.
- Alert on bulk reads by integration accounts.
- Review old pilots and prototypes, and remove their credentials when the project ends.

## Sources & References

- [Klue: An Update on the Recent Klue Security Incident](https://klue.com/blog/an-update-on-recent-klue-security-incident) — Klue, 2026-06-18
- [Klue: CrowdStrike Investigation Summary and Security Improvements](https://klue.com/blog/crowdstrike-investigation-summary-and-security-improvements) — Klue, 2026-07-01
- [Klue: What a Security Incident Taught Us About Securing a Modern SaaS Platform](https://klue.com/blog/what-a-security-incident-taught-us-about-securing-a-modern-saas-platform) — Klue, 2026-07-31
- [Huntress: Cybercrime Breaches Klue: Salesforce Data Impacted for Many Victims, including Huntress](https://www.huntress.com/blog/klue-breach-investigation) — Huntress, 2026-06-18
- [LastPass: Klue Supply Chain Incident & LastPass Response](https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response) — LastPass, 2026-06-22
- [ZeroFox: ZeroFox Intelligence Profile – ICARUS](https://www.zerofox.com/intelligence/zerofox-intelligence-profile-icarus/) — ZeroFox, 2026-06-26
- [The Hacker News: Salesforce Disables Klue App Integration After OAuth Token Abuse Exposes Customer Data](https://thehackernews.com/2026/06/salesforce-disables-klue-app.html) — The Hacker News, 2026-06-19
- [BleepingComputer: Klue OAuth breach victim list grows as Icarus hackers claim attack](https://bleepingcomputer.com/news/security/klue-oauth-breach-victim-list-grows-as-icarus-hackers-claim-attack) — BleepingComputer, 2026-06-19
- [SecurityWeek: More Cybersecurity Firms Disclose Impact From Klue Hack](https://www.securityweek.com/more-cybersecurity-firms-disclose-impact-from-klue-hack/) — SecurityWeek, 2026-06-22
- [SecurityWeek: BeyondTrust, LastPass Impacted by Klue-Salesforce Incident](https://www.securityweek.com/beyondtrust-lastpass-impacted-by-klue-salesforce-incident/) — SecurityWeek, 2026-06-24
- [SecurityWeek: More Klue Breach Victims Identified as Hackers Get Hacked](https://www.securityweek.com/more-klue-breach-victims-identified-as-hackers-get-hacked/) — SecurityWeek, 2026-06-26
- [TechCrunch: Hacked Klue says criminals are deleting stolen customer data, but now other hackers are making threats](https://techcrunch.com/2026/06/25/hacked-klue-says-criminals-are-deleting-stolen-customer-data-but-now-other-hackers-are-making-threats/) — TechCrunch, 2026-06-25

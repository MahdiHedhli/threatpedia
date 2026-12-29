---
eventId: "TP-2026-0525"
title: "TheHatman Offers Employee Directories from Nine Companies, August 2026"
date: 2026-08-01
attackType: "Data Theft Claim / Employee Directory Exposure"
severity: medium
sector: "Multiple / Food Service, IT Services, Telecommunications, Hospitality, and Retail"
geography: "Global"
threatActor: "TheHatman"
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "passkey-vishing-m365-extortion-campaign-2026"
  - "m365-oauth-device-code-phishing-2026"
tags:
  - "thehatman"
  - "microsoft-entra-id"
  - "azure"
  - "employee-data"
  - "directory-data"
  - "infostealer"
  - "data-sale"
  - "unverified-claim"
  - "mcdonalds"
  - "tata-consultancy-services"
  - "vodafone"
sources:
  - url: "https://www.infostealers.com/article/massive-azure-exfiltration-campaign-exposes-millions-of-enterprise-records-via-compromised-credentials-mcdonalds-vodafone-kyndryl-others/"
    publisher: "Hudson Rock"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-08-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.cyera.com/research/why-a-hackers-stolen-directory-data-claims-matter-more-than-you-think"
    publisher: "Cyera Research"
    publisherType: vendor
    reliability: R2
    publicationDate: "2026-09-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://ransomnews.com/mcdonalds-employee-data-leak-2026/"
    publisher: "Ransomnews"
    publisherType: research
    reliability: R3
    publicationDate: "2026-08-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/hacker-claims-36-million-azure-account-records-stolen-from-major-companies"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/fortune-500-companies-hit-in-azure-data-theft-campaign/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bankinfosecurity.com/azure-breach-campaign-claims-mcdonalds-vodafone-as-victims-a-32578"
    publisher: "BankInfoSecurity"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.itpro.com/security/data-breaches/hacker-claims-to-have-stolen-millions-of-azure-customer-records-from-mcdonalds-vodafone-kyndryl-and-others-heres-what-we-know-so-far"
    publisher: "IT Pro"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-18"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://securityaffairs.com/197322/cyber-crime/mcdonalds-employee-data-appears-in-leak-seller-claims-1-7m-records-stolen.html"
    publisher: "Security Affairs"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.outlookbusiness.com/corporate/tcs-faces-employee-data-exposure-claim-says-no-evidence-of-systems-breach"
    publisher: "Outlook Business"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.outlookbusiness.com/corporate/staff-data-exposure-reports-probe-found-no-systems-breach-nor-engagement-with-clients-hcl-tech-2"
    publisher: "Outlook Business"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-11"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.tradingview.com/news/cnbctv:4226c3c7e094b:0/"
    publisher: "CNBC-TV18"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1087.004"
    techniqueName: "Cloud Account"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: probable
    evidence: "Ransomnews found the McDonald's sample consistent with a genuine export of an Entra ID user directory. How the export was made is not known."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "The seller claims the data was downloaded from Azure tenants with compromised credentials. No public analysis has confirmed it."
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "The seller claimed this method for the Tata Consultancy Services data. The company found no credible evidence of a breach."
  - techniqueId: "T1621"
    techniqueName: "Multi-Factor Authentication Request Generation"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "The seller claimed that MFA fatigue was used against Tata Consultancy Services. The company found no credible evidence of a breach."
---

## Summary

During the first half of August 2026, a forum user called TheHatman offered employee directories said to come from the Microsoft cloud tenants of nine large companies. The listings claim about 3.64 million records in total. McDonald's accounts for almost half of them.

The records appear to describe real employees. Two research teams that examined samples judged the data genuine. How and when it was taken is unknown. The seller claims to have used stolen credentials to download it directly from each company's Azure tenant. Five of the companies said the data was old or outdated, and four of those also said they had found no evidence, or no credible or reliable evidence, that their systems were breached.

The data does not include passwords, according to an analysis of the McDonald's sample. Its value to criminals lies in what it reveals about a company: who works there, who reports to whom, and in some cases which accounts hold high privileges.

## Technical Analysis

### What was offered

Ransomnews recorded the date and claimed size of each listing. The counts are the seller's.

| Company | Listed | Records claimed |
| --- | --- | --- |
| Hexaware Technologies | August 1 | 20,000 |
| Kyndryl | August 1 | 170,000 |
| Wyndham Hotels | August 2 | 9,000 |
| InterContinental Hotels Group | August 2 | 185,000 |
| HCL Technologies | August 7 | 250,000 |
| Tata Consultancy Services (TCS) | August 10 | 800,000 |
| Vodafone | August 16 | 425,000 |
| McDonald's | August 16 | 1,700,000 |
| Gap Inc. | August 16 | 80,000 |

Cyera gives July 31 as the start of the series.

Most listings offered names, email addresses, job titles, phone numbers, and addresses. Hudson Rock also saw employee IDs, manager details, group memberships, service accounts, and records of highly privileged accounts, including Global Administrators.

### Is the data real?

Ransomnews studied a free sample of 8,000 McDonald's rows. All 50 email domains in it belong to the company, and three rows carry the tenant's built-in Microsoft address. Countries, phone codes, and locations matched in nearly every row. The team concluded that the sample fits a genuine export from Entra ID, Microsoft's cloud identity service.

The same team set out what it could not show. The sample is less than half a percent of the claimed total, so the figure of 1.7 million is unverified. The file has no dates. The team thinks the export was made in 2023 or later, because Russian and Kazakh records are absent.

Cyera also found the employee information genuine in its own sample analysis, but did not say which companies' data it had tested.

### How was it taken?

There is no confirmed answer. The proposed explanations are:

- **Compromised credentials.** This is the seller's claim. For TCS, the seller cited password spraying and MFA fatigue, which means sending repeated login prompts until someone approves one.
- **Infostealer malware.** Hudson Rock found Azure credentials from infected computers linked to most of the companies, and considers this route highly likely. It also says the evidence is not conclusive.
- **Old data being resold, or exposure through a shared supplier or application.** Cyera raises both. It says the evidence does not necessarily point to nine separate intrusions, and that no public analysis links a particular stolen credential to a particular export.

Nothing in the sources points to a flaw in Azure. Hudson Rock considers one unlikely. Cyera reports that Microsoft separately disclosed a critical Entra ID vulnerability, CVE-2026-69836, and said it was never exploited and has no connection to these listings.

Directory data does not require an administrator's account. John Fitzpatrick of the security firm Lab539 told BankInfoSecurity that the records seemed to have been collected with fairly low-privileged credentials.

## Attack Chain

No intrusion has been confirmed, so the first two stages rest on the seller's account and researchers' theories.

### Stage 1: Access

The seller claims to have logged in with compromised credentials.

### Stage 2: Directory export

User records were exported in a format consistent with Entra ID. All nine listings share the same 19-column layout, Security Affairs reported.

### Stage 3: Sale

TheHatman advertised the data in nine forum listings.

## Impact Assessment

**What the companies say**

| Company | Response |
| --- | --- |
| TCS | No credible evidence of a breach of its systems or customer environments, and no indication that customer data was affected. The information appears to be more than four years old and limited to basic employee details. |
| HCL Technologies | Its initial investigation found that the data may be limited and a few years old. No evidence of a breach of its systems. It was investigating further in August. |
| Vodafone | Its assessment at the time was that the data is old employee information that would appear on a business card and could be taken from an address list. It had found no effect on customers or their data. It did not say whether its systems were breached. |
| Gap Inc. | Its preliminary investigation indicated that the data was limited, not sensitive, and several years old. No evidence that corporate systems were compromised. |
| Hexaware Technologies | No reliable evidence of a breach of its systems or customer environments. The information appears outdated and not sensitive. It was still checking the claim. |

No statement from McDonald's, Kyndryl, InterContinental Hotels Group, or Wyndham was found as of December 25, 2026.

The researchers and the companies are not necessarily in conflict. A directory can be genuine and also several years old. TCS's estimate of more than four years does not sit easily with Ransomnews's estimate for McDonald's, but these are different companies and may be different exports.

**Risk to employees and employers.** Names, managers, and job titles help an attacker write a convincing message or impersonate a colleague on a call to the help desk. Lists of service accounts and administrators show which accounts are worth attacking. Even old records can be useful, because reporting lines and account names often outlast individual jobs.

No source reviewed reports an attack that used this data.

## Attribution

TheHatman is known only as a forum name. No source reviewed identifies the person or links the name to an established group. It is also not established that the seller carried out any intrusion. Cyera says its analysis does not show whether TheHatman personally compromised the environments.

## Timeline

### 2026-08-01 — First listings recorded

Hexaware and Kyndryl data is offered for sale. Cyera dates the start of the series to July 31.

### 2026-08-10 — TCS and HCL Technologies respond

TCS tells India's stock exchange that it has found no credible evidence of a breach. HCL Technologies says in its own filing that the data may be limited and a few years old, and that it has found no evidence of a systems breach.

### 2026-08-16 — McDonald's, Vodafone, and Gap listed

Hudson Rock publishes its analysis the same day and points to infostealer infections.

### 2026-08-18 — Vodafone and Gap statements reported

Both describe the data as old.

### 2026-08-19 — Hexaware statement reported

The company says it has no reliable evidence of a breach.

### 2026-09-22 — Cyera publishes its review

It questions whether nine separate intrusions took place.

## Remediation & Mitigation

Cyera recommends that organizations using Entra ID:

- Review how much of the directory ordinary accounts can read, and whether they need it.
- Audit applications that hold directory-read permissions in Microsoft Graph, especially permissions granted to the application itself.
- Reduce standing administrator rights and require phishing-resistant sign-in for privileged accounts.
- Watch for bulk user enumeration, unusual volumes of Graph requests, and unexpected application consent.
- Tell help desks not to accept an employee's title, manager, or phone number as proof of identity.

As general precautions, companies named in the listings can also:

- Check whether employee or contractor credentials appear in infostealer logs, then reset those passwords and revoke active sessions.
- Rename or rotate credentials for exposed service accounts.
- Warn staff to expect targeted phishing and calls.

## Sources & References

- [Hudson Rock: Massive Azure Exfiltration Campaign Exposes Millions of Enterprise Records via Compromised Credentials (Mcdonald's, Vodafone, Kyndryl & Others)](https://www.infostealers.com/article/massive-azure-exfiltration-campaign-exposes-millions-of-enterprise-records-via-compromised-credentials-mcdonalds-vodafone-kyndryl-others/) — Hudson Rock, 2026-08-16
- [Cyera Research: Why a Hacker's Stolen Directory Data Claims Matter More Than You Think](https://www.cyera.com/research/why-a-hackers-stolen-directory-data-claims-matter-more-than-you-think) — Cyera Research, 2026-09-22
- [Ransomnews: McDonald's employee data listed for sale in wider Entra campaign](https://ransomnews.com/mcdonalds-employee-data-leak-2026/) — Ransomnews, 2026-08-16
- [BleepingComputer: Hacker claims 3.6 million Azure account records stolen from major companies](https://bleepingcomputer.com/news/security/hacker-claims-36-million-azure-account-records-stolen-from-major-companies) — BleepingComputer, 2026-08-17
- [SecurityWeek: Fortune 500 Companies Hit in Azure Data Theft Campaign](https://www.securityweek.com/fortune-500-companies-hit-in-azure-data-theft-campaign/) — SecurityWeek, 2026-08-17
- [BankInfoSecurity: Azure Breach Campaign Claims McDonald's, Vodafone as Victims](https://www.bankinfosecurity.com/azure-breach-campaign-claims-mcdonalds-vodafone-as-victims-a-32578) — BankInfoSecurity, 2026-08-17
- [IT Pro: Hacker claims to have stolen millions of Azure customer records from McDonald's, Vodafone, Kyndryl, and others – here's what we know so far](https://www.itpro.com/security/data-breaches/hacker-claims-to-have-stolen-millions-of-azure-customer-records-from-mcdonalds-vodafone-kyndryl-and-others-heres-what-we-know-so-far) — IT Pro, 2026-08-18
- [Security Affairs: McDonald's Employee Data Appears in Leak, Seller Claims 1.7M Records Stolen](https://securityaffairs.com/197322/cyber-crime/mcdonalds-employee-data-appears-in-leak-seller-claims-1-7m-records-stolen.html) — Security Affairs, 2026-08-17
- [Outlook Business: TCS Faces Employee Data Exposure Claim; Says No Evidence Of Systems Breach](https://www.outlookbusiness.com/corporate/tcs-faces-employee-data-exposure-claim-says-no-evidence-of-systems-breach) — Outlook Business, 2026-08-10
- [Outlook Business: Staff Data Exposure Reports' Probe Found No Systems Breach, Nor Engagement With Clients: HCL Tech](https://www.outlookbusiness.com/corporate/staff-data-exposure-reports-probe-found-no-systems-breach-nor-engagement-with-clients-hcl-tech-2) — Outlook Business, 2026-08-11
- [CNBC-TV18: Hexaware Tech says no evidence of systems or customer data breach after leakage claim](https://www.tradingview.com/news/cnbctv:4226c3c7e094b:0/) — CNBC-TV18, 2026-08-19

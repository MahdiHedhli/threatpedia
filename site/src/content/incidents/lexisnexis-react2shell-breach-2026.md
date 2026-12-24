---
eventId: TP-2026-0026
title: "LexisNexis Legal & Professional Data Breach and FulcrumSec Leak"
date: 2026-02-24
attackType: data-breach
severity: high
sector: Legal / Information Services
geography: United States
threatActor: FulcrumSec
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: dangermouse-bot
generatedDate: 2026-04-21
cves: []
relatedSlugs:
  - "fulcrumsec"
tags:
  - "cloud"
  - "aws"
  - "react2shell"
  - "data-breach"
  - "legal"
  - "fulcrumsec"
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it entered through the React2Shell flaw in an unpatched React application. LexisNexis has not confirmed the entry point in the coverage cited."
  - techniqueId: "T1555.006"
    techniqueName: "Cloud Secrets Management Stores"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it obtained 53 secrets from AWS Secrets Manager in plaintext. The count is the group's own."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: possible
    evidence: "FulcrumSec claims it took data from Redshift and VPC database tables. LexisNexis confirmed access to a limited number of servers but not these systems."
sources:
  - url: "https://www.bleepingcomputer.com/news/security/lexisnexis-confirms-data-breach-as-hackers-leak-stolen-files/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/lexisnexis-says-hackers-accessed-legacy-data"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.lawnext.com/2026/03/lexisnexis-confirms-data-breach-reports-say-hackers-claim-access-to-government-and-law-firm-user-data.html"
    publisher: "LawSites"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/new-lexisnexis-data-breach-confirmed-after-hackers-leak-files/amp/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-03-04"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2025-55182"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-18"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components"
    publisher: "React"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-12-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3"
    publisher: "React"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-126187"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-11-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://bleepingcomputer.com/news/security/lexisnexis-shuts-down-services-after-suspicious-activity-on-servers"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://dysruptionhub.com/lexisnexis-three-services-offline/"
    publisher: "DysruptionHub"
    publisherType: media
    reliability: R3
    publicationDate: "2026-08-11"
    accessDate: "2026-12-24"
    archived: false
---

## Summary

LexisNexis Legal & Professional confirmed on March 3, 2026, that an intruder had accessed a limited number of its servers. The confirmation came after a group calling itself FulcrumSec posted about 2 GB of files on a cybercrime forum. The company said the leaked information was legitimate and related to a recent security incident.

According to LexisNexis, the servers held mostly legacy, deprecated data from before 2020. It listed customer names, user IDs, business contact information, products used, customer surveys with respondents' IP addresses, and support tickets. It said the data did not include Social Security numbers, driver's license numbers, financial information, active passwords, customer search queries, client or matter information, or customer contracts.

FulcrumSec describes a wider haul, including about 400,000 user profiles and secrets from the company's Amazon Web Services (AWS) environment. Those figures are the group's own. LexisNexis said it believes the matter is contained and that it has no evidence its products or services were compromised.

## Technical Analysis

The account of how the intrusion happened comes from FulcrumSec. The group says it gained access on February 24, 2026, by exploiting the React2Shell vulnerability in an unpatched React frontend application. It says the compromised React container could read database tables, AWS Secrets Manager entries, and other resources in the account. It also mocked the company's access policies and claimed that one weak password had been reused five times. LexisNexis has not confirmed the entry point or the permissions involved in the statements cited here.

React2Shell is the common name for CVE-2025-55182, a remote code execution flaw in React Server Components that needs no authentication and carries a CVSS score of 10.0. The React team disclosed it and released fixes on December 3, 2025. CISA added it to the Known Exploited Vulnerabilities catalog on December 5, 2025, with a remediation date of December 12 for federal agencies. If FulcrumSec's account is right, fixes had been available for more than two months when it got in.

## Attack Chain

These steps are FulcrumSec's claims, not findings published by LexisNexis or its forensic firm.

### Stage 1: Entry Through a React Application

The group says it exploited React2Shell in an unpatched frontend application on February 24, 2026.

### Stage 2: Access to Cloud Resources

The group says the container it reached had read access to Redshift and VPC database tables and to AWS Secrets Manager.

### Stage 3: Data Theft

The group says it took 2.04 GB of structured data.

### Stage 4: Contact and Leak

FulcrumSec says it contacted LexisNexis and that the company chose not to work with it. It then posted the files and a description of the intrusion on March 3. SecurityWeek described this as a failed extortion attempt. LexisNexis did not answer The Record's question about a ransom.

## Impact Assessment

**Confirmed by LexisNexis.** An unauthorized party accessed a limited number of servers holding the mostly pre-2020 customer and business information described above. The company said it notified affected current and former customers. It has not published a count of affected people or organizations in the coverage cited.

**Claimed by FulcrumSec.** BleepingComputer listed the group's figures:

- 536 Redshift tables and more than 430 VPC database tables, with 3.9 million database records in total
- 53 AWS Secrets Manager secrets in plaintext and 45 employee password hashes
- 21,042 customer accounts and 5,582 attorney survey respondents
- About 400,000 cloud user profiles with names, email addresses, phone numbers, and job functions, 118 of them with .gov addresses

The group says the .gov accounts include federal judges, law clerks, Department of Justice attorneys, and Securities and Exchange Commission staff. The coverage cited does not verify these figures independently.

The main risk to customers is phishing or impersonation that uses real names, contact details, and support history. LawSites reported that researchers gave the same warning about the exposed government and enterprise data.

## Attribution

FulcrumSec claimed the intrusion in its own post, and LexisNexis confirmed that the information leaked that day was genuine. In the statements cited here, the company does not name the group. Nothing in the coverage identifies the people behind the FulcrumSec name.

FulcrumSec said this intrusion is unrelated to an earlier one at LexisNexis Risk Solutions, a separate business. That unit disclosed in 2025 that data on more than 360,000 people had been taken from a third-party software development platform.

## Timeline

### 2025-12-03 — React2Shell Fixed

The React team discloses CVE-2025-55182 and releases patched versions.

### 2026-02-24 — Claimed Entry Date

FulcrumSec says it gained access to the LexisNexis AWS environment on this date. LexisNexis did not tell The Record when it discovered the intrusion.

### 2026-03-03 — Leak and Confirmation

FulcrumSec posts the files. LexisNexis confirms that the information is legitimate and says the matter is contained.

### 2026-08-10 — Separate Vendor Incident Reported

BleepingComputer reports that LexisNexis took Nexis Diligence, Nexis Metabase API, and Nexis Newsdesk offline after unusual activity on servers hosted and managed by a third-party vendor. No actor was named, and neither the company nor the coverage linked it to the March breach. DysruptionHub found no public confirmation by August 11 that the services had returned.

## Remediation & Mitigation

LexisNexis said it hired an outside forensic firm, reported the breach to law enforcement, and carried out containment and remediation steps, which it did not detail. Customers who receive unexpected messages that cite a LexisNexis account, survey, or support ticket should verify them through a known contact.

Organizations running React Server Components should check their versions of the `react-server-dom-webpack`, `react-server-dom-parcel`, and `react-server-dom-turbopack` packages:

- CVE-2025-55182 affects versions 19.0.0, 19.1.0, 19.1.1, and 19.2.0. It was fixed in 19.0.1, 19.1.2, and 19.2.1.
- Those releases are no longer enough. On October 14, 2026, the React team disclosed a second unauthenticated remote code execution flaw in the same packages, later assigned CVE-2026-126187. It affects 19.0.0 to 19.0.8, 19.1.0 to 19.1.9, 19.2.0 to 19.2.8, and 19.3.0, and is fixed in 19.0.9, 19.1.10, 19.2.9, and 19.3.1. The team says it can be triggered only in extremely rare cases. It has not been linked to this breach.
- The React team says not to rely on temporary mitigations from hosting providers. Applications whose React code does not use a server are not affected.

As general cloud practice, limit each application role to the secrets and databases it needs, rotate any secret that a compromised workload could read, and delete old customer data that is no longer required.

On December 24, 2026, statements that LexisNexis had rotated its credentials and patched React2Shell were removed because the sources reviewed do not carry them. A staged intrusion timeline running to March 2 was also removed, and FulcrumSec's figures and its account of the React2Shell entry point are now labeled as claims.

## Sources & References

- [BleepingComputer: LexisNexis confirms data breach as hackers leak stolen files](https://www.bleepingcomputer.com/news/security/lexisnexis-confirms-data-breach-as-hackers-leak-stolen-files/) — BleepingComputer, 2026-03-03
- [The Record: LexisNexis says hackers accessed legacy data in contained breach](https://therecord.media/lexisnexis-says-hackers-accessed-legacy-data) — The Record, 2026-03-03
- [LawSites: LexisNexis Says Data Breach Has Been Cointained; Hackers Claim Access to Government and Law Firm User Data](https://www.lawnext.com/2026/03/lexisnexis-confirms-data-breach-reports-say-hackers-claim-access-to-government-and-law-firm-user-data.html) — LawSites, 2026-03-04
- [SecurityWeek: New LexisNexis Data Breach Confirmed After Hackers Leak Files](https://www.securityweek.com/new-lexisnexis-data-breach-confirmed-after-hackers-leak-files/amp/) — SecurityWeek, 2026-03-04
- [National Vulnerability Database: CVE-2025-55182 Detail](https://nvd.nist.gov/vuln/detail/CVE-2025-55182) — National Vulnerability Database, 2026-10-18
- [React: Critical Security Vulnerability in React Server Components](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components) — React, 2025-12-03
- [React: Unauthenticated Remote Code Execution in React Server Components](https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3) — React, 2026-10-14
- [National Vulnerability Database: CVE-2026-126187 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-126187) — National Vulnerability Database, 2026-11-13
- [BleepingComputer: LexisNexis shuts down services after suspicious activity on servers](https://bleepingcomputer.com/news/security/lexisnexis-shuts-down-services-after-suspicious-activity-on-servers) — BleepingComputer, 2026-08-10
- [DysruptionHub: Three LexisNexis services remain offline during vendor-server probe](https://dysruptionhub.com/lexisnexis-three-services-offline/) — DysruptionHub, 2026-08-11

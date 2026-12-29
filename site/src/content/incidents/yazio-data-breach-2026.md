---
eventId: TP-2026-0435
title: "Yazio Nutrition App Data Breach Affecting 26.5 Million Users"
date: 2026-11-15
attackType: Data Breach
severity: high
sector: Technology / Health & Fitness Apps
geography: Global
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-24
cves: []
relatedSlugs: []
tags:
  - "yazio"
  - "data-breach"
  - "nutrition-app"
  - "fitness-data"
  - "health-data"
  - "stolen-credentials"
  - "polar"
  - "extortion"
  - "germany"
sources:
  - url: "https://help.yazio.com/hc/en-us/articles/54372061906577-Notice-of-Data-Breach"
    publisher: "Yazio"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://help.yazio.com/hc/en-us/articles/53342829722129-Important-Security-Update-from-Yazio"
    publisher: "Yazio"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://oag.ca.gov/ecrime/databreach/reports/sb24-634656"
    publisher: "California Department of Justice"
    publisherType: government
    reliability: R1
    publicationDate: "2026-12-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/hackers-accessed-data-of-26-5-million-yazio-users/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-22"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/yazio-data-breach-exposes-personal-data-of-265-million-users/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.notebookcheck.net/Yazio-data-breach-What-26-5-million-affected-users-should-do-now.1486927.0.html"
    publisher: "Notebookcheck"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://ppc.land/yazio-knew-users-target-weight-now-a-stranger-may-know-it-too/"
    publisher: "PPC Land"
    publisherType: media
    reliability: R3
    publicationDate: "2026-12-24"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Yazio's notice of data breach says an unauthorized person used compromised login credentials to copy user information from its internal systems."
  - techniqueId: "T1657"
    techniqueName: "Financial Theft"
    tactic: "Impact"
    attack-version: "v19"
    confidence: probable
    evidence: "Notebookcheck, citing Thuringia's data protection authority, and SecurityWeek, citing Business Insider's German edition, report a demand for 25,000 euros that Yazio did not pay. Yazio's own notices do not mention a demand."
---

## Summary

Yazio, a German maker of a calorie-tracking and fasting app, says that an unauthorized person used compromised login credentials to copy user information from its internal systems on November 15 and 16, 2026. The company confirmed the breach on November 18 and first told users about it on December 2.

The information includes email addresses, names, dates of birth, body weight, height, and dietary goals, as well as some subscription and invoice details. Not every category applies to every account. Yazio says that passwords, full card numbers, and bank account numbers were not taken.

Filings with regulators put the number of users at 26.5 million. Yazio told SecurityWeek that this is the number of people it notified as a precaution and "not a count of confirmed data misuse." The company's December 2 update said there was no sign that the data had been published or misused. Its sample letter to California says the same but does not rule out fraud or phishing, PPC Land reported. The longer notice of December 23 does not address the point. No attacker has been named.

## Technical Analysis

Yazio's notice says the intruder used compromised login credentials. A sample letter filed in California adds that these were technical credentials and that they opened an internal data analytics environment where user data was stored, SecurityWeek reported. Yazio has not said how the credentials were obtained, what kind of account they belonged to, or whether any extra sign-in check was in place.

The company has not described malware or a software vulnerability. It says that no account data was altered or deleted.

Some users had linked Yazio to outside services such as Polar, which makes fitness watches. Yazio revoked the tokens for Polar connections as a precaution. Users who want to keep that link need to set it up again.

## Attack Chain

### Stage 1: Compromised credentials

The intruder held working credentials for Yazio's internal systems. Their source is not public.

### Stage 2: Access to analytics data

The credentials gave access to an internal analytics environment on November 15 and 16.

### Stage 3: Copying of user information

Yazio's notice says that user information was copied. In early December, Thuringia's data protection authority had said it did not yet know whether data had been downloaded, according to Notebookcheck.

### Stage 4: Reported ransom demand

The attackers asked for 25,000 euros and Yazio did not pay. Notebookcheck attributes this to the Thuringian authority, and SecurityWeek attributes it to Business Insider's German edition. The company's notices do not mention a demand.

## Impact Assessment

### Number of people

| Figure | What it measures | Source |
|---|---|---|
| 26.5 million | Users worldwide in regulatory filings | Notification letters, reported by BleepingComputer; Thuringian authority, reported by SecurityWeek |
| About 23% | Share of Yazio's global user base | Yazio to Business Insider, reported by SecurityWeek |
| 4,266 | People in Texas | Texas breach register, reported by PPC Land |

Yazio's public notices give no total. BleepingComputer quotes the letters as saying "at least" 26.5 million, so the number could rise.

### Types of data

Yazio's notice lists these categories:

- Email address, name, and date of birth
- Current and target weight, height, and dietary goals
- Certain subscription and invoice information
- For a small number of users: city or postal code, IP addresses, device identifiers, messages with customer support, and data from connected services such as Polar

Two further categories come from elsewhere and are not in Yazio's notices. Notebookcheck says the Thuringian authority listed photos and videos of meals that users had uploaded. SecurityWeek says Business Insider's German edition reported that employee data was involved.

### Risk to users

Weight, dietary goals, and age can be sensitive when tied to a name and email address. They also give a scammer material for a convincing message about diet products, health, or an unpaid subscription. Yazio warns that a suspicious message may quote correct account details.

People without a registered account, and those who deleted their account, may not be reachable by email even if their data was involved, BleepingComputer reported.

## Attribution

Yazio describes the intruder only as an unauthorized person or third party. No group had been named in the sources reviewed as of December 24, 2026. The reported demand for money suggests a financial motive, but no public evidence links the breach to a known group.

## Timeline

### 2026-11-15 — Unauthorized access begins

The access continues into November 16, according to Yazio and its filing in California.

### 2026-11-17 — Yazio receives a warning

The notice does not say who sent it.

### 2026-11-18 — Breach confirmed

### 2026-12-02 — First public notice

Yazio publishes a security update and begins to email users. It gives no number of people affected. In the same period, the Thuringian authority cites about 26.5 million accounts.

### 2026-12-17 — Filing in California

The state's Department of Justice publishes the company's sample letter. PPC Land reports that an entry in the Texas register followed on December 18.

### 2026-12-21 — Scale widely reported

BleepingComputer reports the figure of 26.5 million from the letters.

### 2026-12-23 — Fuller notice

Yazio publishes a longer notice, dated by PPC Land. It mentions the warning on November 17 and says that data was copied. SecurityWeek adds the company's explanation of the 26.5 million figure on the same day.

## Remediation & Mitigation

Yazio says that it blocked the access, replaced the compromised credentials and keys, disconnected Polar accounts, strengthened monitoring, hired outside specialists, and notified the data protection authority.

For users:

- Do not click links or open attachments in unexpected messages about Yazio, even when they quote correct details. Open the app to check an account or a bill.
- Yazio says it will never ask for a password or payment details by email. Suspicious messages can be forwarded to the company.
- The company does not recommend a password reset. People who used the same password elsewhere should still change it as a general precaution.
- Reconnect a Polar account only from inside the app.

For companies that hold health or fitness data, as general guidance:

- Treat analytics systems as production systems. They often gather the most complete copy of user data with fewer controls.
- Remove or mask names, email addresses, and exact birth dates before data reaches analytics.
- Give technical accounts short-lived credentials, limit where they can be used, and rotate them.
- Set alerts for unusually large queries and exports, including at weekends. November 15, 2026 was a Sunday.
- Delete profile data soon after an account is closed.

## Sources & References

- [Yazio: Notice of Data Breach](https://help.yazio.com/hc/en-us/articles/54372061906577-Notice-of-Data-Breach) — Yazio, 2026-12-23
- [Yazio: Important Security Update from Yazio](https://help.yazio.com/hc/en-us/articles/53342829722129-Important-Security-Update-from-Yazio) — Yazio, 2026-12-02
- [California Department of Justice: Submitted Breach Notification Sample](https://oag.ca.gov/ecrime/databreach/reports/sb24-634656) — California Department of Justice, 2026-12-17
- [SecurityWeek: Hackers Accessed Data of 26.5 Million Yazio Users](https://www.securityweek.com/hackers-accessed-data-of-26-5-million-yazio-users/) — SecurityWeek, 2026-12-22
- [BleepingComputer: Yazio data breach exposes personal data of 26.5 million users](https://www.bleepingcomputer.com/news/security/yazio-data-breach-exposes-personal-data-of-265-million-users/) — BleepingComputer, 2026-12-21
- [Notebookcheck: Yazio data breach: What 26.5 million affected users should do now](https://www.notebookcheck.net/Yazio-data-breach-What-26-5-million-affected-users-should-do-now.1486927.0.html) — Notebookcheck, 2026-12-23
- [PPC Land: Yazio knew users' target weight. Now a stranger may know it too](https://ppc.land/yazio-knew-users-target-weight-now-a-stranger-may-know-it-too/) — PPC Land, 2026-12-24

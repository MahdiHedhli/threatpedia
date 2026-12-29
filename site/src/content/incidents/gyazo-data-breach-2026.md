---
eventId: "TP-2026-0469"
title: "Gyazo Data Breach Exposing 23.62 Million User Records"
date: 2026-09-11
attackType: "Data Breach"
severity: high
sector: "Technology / Image Sharing"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: new-threat-intel
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "gyazo"
  - "helpfeel"
  - "data-breach"
  - "image-sharing"
  - "screenshots"
  - "metadata"
  - "command-injection"
  - "password-hashes"
  - "japan"
sources:
  - url: "https://corp.helpfeel.com/en/news/news-20261021-2"
    publisher: "Helpfeel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://corp.helpfeel.com/news/news-20261021"
    publisher: "Helpfeel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://corp.helpfeel.com/en/news/news-20260925"
    publisher: "Helpfeel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-25"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://corp.helpfeel.com/en/news/news-20260916"
    publisher: "Helpfeel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://corp.helpfeel.com/en/news/news-20260927-02"
    publisher: "Helpfeel"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-26"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://piyolog.hatenadiary.jp/entry/2026/09/17/032044"
    publisher: "piyolog"
    publisherType: research
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/09/21/helpfeel-gyazo-data-breach/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-21"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/23-million-user-records-compromised-in-gyazo-data-breach/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-18"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Helpfeel says a third party exploited a vulnerability in Gyazo's image upload server on September 11, 2026."
  - techniqueId: "T1059"
    techniqueName: "Command and Scripting Interpreter"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Helpfeel's final report says external input to a file conversion process was interpreted as a command on the server, which let the attacker run arbitrary commands."
  - techniqueId: "T1213.006"
    techniqueName: "Databases"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The final report says the attacker connected from the upload server to a database it could reach and read large volumes of data."
---

## Summary

Helpfeel, the Japanese company behind the screenshot and image sharing service Gyazo, says an attacker broke into the service on September 11, 2026, through a flaw in its image upload server. The attacker ran commands on that server, reached a database, and read large volumes of data that were then likely sent to an outside server.

Helpfeel counts about 23.62 million user records. Most belong to anonymous accounts: about 5.62 million had a registered email address. The company also counts about 490 million metadata records for older images, about 2.4 million records selected with specific filters, and about 174 million records for deleted images.

The final report of October 21 adds that some image files were taken or viewed: 432 files belonging to 133 users. Payment card data was not disclosed, the company says. It had found no misuse of the data as of October 20.

## Technical Analysis

**Cause.** Part of the process that converts uploaded videos and other files did not handle outside input safely, so the input could be interpreted as a command on the server. Helpfeel says the flaw was in software it developed and ran itself, not in a supplier's product. No CVE identifier has been published.

**Data access.** The upload server could reach a database. The investigation found that the attacker read large amounts of data there. During the same period, the server made large transfers to a specific external server.

**Limits of the evidence.** Logs did not record the content of those transfers. The investigators could not establish exactly which fields and how many records left the network, and they rated the likelihood of theft as reasonably high. Helpfeel treats the data as disclosed.

**Spread.** Within the scope they examined, investigators found no sign of movement to other systems or of malware left behind. Helpfeel says its Helpfeel and Cosense products run on separate systems with no connection to the route used.

## Attack Chain

### Stage 1: Exploitation of the upload server

The attacker used the flaw in the file conversion process on September 11.

### Stage 2: Command execution

The flaw let the attacker run arbitrary commands on the upload server.

### Stage 3: Database access

From the server, the attacker connected to Gyazo's database and read user records and image metadata.

### Stage 4: Transfer to an external server

Large transfers to one external server took place in the same window. Access ended in the early hours of September 12, when Helpfeel blocked the route.

## Impact Assessment

### Counts

All figures are Helpfeel's, as corrected on November 5, 2026. The user figure counts accounts, not people.

| Data | Count | Notes |
|---|---|---|
| User records | About 23.62 million | About 18.01 million anonymous and 5.62 million with an email address |
| Image metadata | About 490 million | Mainly images uploaded in or before January 2019; about 14.4% of images |
| Metadata selected with filters | About 2.4 million | Mainly images from two-day windows starting January 1, 2016, and January 1, 2020 |
| Metadata for deleted images | About 174 million | Images deleted, or owned by accounts deleted, in or before February 2023; linked to about 1.12 million accounts |
| Image files | 432 | Belonging to 133 users, who were told individually |

### User records

The fields vary by account. Helpfeel's first notice lists names or nicknames, email addresses, password hashes, user and device IDs, login session IDs, linked Google sign-in addresses, tokens for connected X accounts, profile and usage details, subscription plans, and billing status. The notices reviewed do not name the password hashing method.

### Image metadata

The metadata includes image IDs, uploader IP addresses, browser details, titles, source addresses, text recognized inside images, and location data where an image contained it. Hashed passphrases for private images are also listed.

Two of these fields carry particular risk. An image ID can be used to build the address of an image, and recognized text can reveal what a screenshot showed without the image itself. The attacker also obtained a list that identified private images.

Helpfeel found no record of large-scale theft of image files. It says it cannot fully rule out that some images were viewed through addresses built from the metadata.

### People who had left the service

Accounts and images deleted in or before February 2023 were affected because their metadata had been kept. About 57,000 of the 1.12 million accounts linked to deleted-image metadata had been closed or canceled.

## Attribution

Helpfeel refers only to a third party. No group or person is named in the sources reviewed, and none of them reports a claim of responsibility or a ransom demand. Helpfeel says it has consulted the Kyoto Prefectural Police.

## Timeline

### 2026-09-11 — Unauthorized access

Suspicious activity is detected the same evening.

### 2026-09-12 — Access blocked and flaw fixed

The attacker's connections are cut in the early hours, and the vulnerability is fixed later that day.

### 2026-09-14 — Disclosure of data confirmed

Helpfeel stops delivery of all images as a precaution.

### 2026-09-15 — Regulator informed

A preliminary report goes to Japan's Personal Information Protection Commission. Compromised authentication data is invalidated.

### 2026-09-16 — First public notice

Helpfeel publishes the figures of 23.62 million user records and 490 million metadata records.

### 2026-09-18 — Service taken offline

The final report gives this date for the suspension of Gyazo. An update to the first notice mentions a suspension on September 24.

### 2026-09-25 — Second notice

Helpfeel adds the 174 million records for deleted images.

### 2026-09-27 — Service resumes

Images uploaded before the breach are visible only to their owners at first.

### 2026-10-21 — Final report

The report covers the cause, the external forensic findings, and the 133 users whose images were viewed or obtained.

### 2026-11-05 — Corrections

Helpfeel adds details of the filtered metadata and corrects a figure for the number of accounts linked to deleted images.

## Remediation & Mitigation

**Company response.** Helpfeel says it fixed the flaw, invalidated exposed authentication and integration credentials, reviewed all Gyazo source code, tightened access controls, and encrypted internal traffic. It says metadata for a deleted image will be removed automatically after 60 days. It plans longer log retention, better monitoring of database access and outgoing transfers, and a security operations center. It has reported to authorities in about 30 countries and regions, and it says it will keep watching dark web markets for the data for at least one year.

**For Gyazo users:**

- Change the Gyazo password, and change it anywhere else it was reused.
- Review older images before turning sharing back on. Resuming all images at once restores each one's earlier visibility.
- Free accounts can review images uploaded before September 13, 2026, until January 14, 2027. After that, only the 10 most recent are visible.
- If an old screenshot showed a password, key, or personal document, replace the credential. This is a general precaution, since recognized text was among the exposed fields.
- Be wary of messages about the breach. Helpfeel says its emails will not ask people to visit links or to give passwords or card numbers.

**For operators of upload services, as general guidance:**

- Run file conversion in an isolated environment with no route to production databases.
- Pass file names and options to conversion tools as fixed arguments, never through a command shell.
- Alert on unusual outgoing volume from upload and conversion servers, and log enough to establish what was sent.
- Delete metadata together with the content it describes.

## Sources & References

- [Helpfeel: Notice Regarding Unauthorized Access to Gyazo: Investigation Results (Update 3)](https://corp.helpfeel.com/en/news/news-20261021-2) — Helpfeel, 2026-10-21
- [Helpfeel: 「Gyazo」への不正アクセスによる情報漏えいに関する調査結果のご報告とお詫び（第三報）](https://corp.helpfeel.com/news/news-20261021) — Helpfeel, 2026-10-21
- [Helpfeel: Notice and Apology Regarding a Data Breach Resulting from Unauthorized Access to Gyazo (Update 2)](https://corp.helpfeel.com/en/news/news-20260925) — Helpfeel, 2026-09-25
- [Helpfeel: Notice and Apology Regarding a Data Breach Resulting from Unauthorized Access to Gyazo](https://corp.helpfeel.com/en/news/news-20260916) — Helpfeel, 2026-09-16
- [Helpfeel: Notice Regarding the Resumption of Gyazo Services](https://corp.helpfeel.com/en/news/news-20260927-02) — Helpfeel, 2026-09-26
- [piyolog: Gyazoへの不正アクセスについてまとめてみた](https://piyolog.hatenadiary.jp/entry/2026/09/17/032044) — piyolog, 2026-09-17
- [Help Net Security: Hackers exploit Gyazo server flaw to steal 23.6 million user records](https://www.helpnetsecurity.com/2026/09/21/helpfeel-gyazo-data-breach/) — Help Net Security, 2026-09-21
- [SecurityWeek: 23 Million User Records Compromised in Gyazo Data Breach](https://www.securityweek.com/23-million-user-records-compromised-in-gyazo-data-breach/) — SecurityWeek, 2026-09-18

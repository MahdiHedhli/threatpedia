---
eventId: "TP-2026-0511"
title: "Suno Data Breach Exposes 55.3 Million Email Addresses (November 2025, Disclosed July 2026)"
date: 2025-11-25
attackType: "Data Breach"
severity: medium
sector: "Technology / AI music generation"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs: []
tags:
  - "suno"
  - "data-breach"
  - "music"
  - "email-addresses"
  - "stripe"
  - "source-code"
  - "shai-hulud"
  - "delayed-disclosure"
sources:
  - url: "https://haveibeenpwned.com/Breach/Suno"
    publisher: "Have I Been Pwned"
    publisherType: community
    reliability: R1
    publicationDate: "2026-07-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://suno.com/privacy"
    publisher: "Suno"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-23"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.404media.co/hack-reveals-suno-ai-music-generator-scraped-youtube-deezer-and-genius/"
    publisher: "404 Media"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-15"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://techcrunch.com/2026/07/21/ai-music-generator-suno-breach-affects-55m-users-per-have-i-been-pwned/"
    publisher: "TechCrunch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-10"
    archived: false
  - url: "https://theregister.com/security/2026/07/21/breach-of-ai-music-platform-suno-affected-55m-user-accounts/5275514"
    publisher: "The Register"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-21"
    accessDate: "2026-12-07"
    archived: false
  - url: "https://www.musicbusinessworldwide.com/suno-admits-data-breach-that-reportedly-leaked-55-3-million-users-data/"
    publisher: "Music Business Worldwide"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-22"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.musicbusinessworldwide.com/suno-hit-with-class-action-lawsuit-over-data-breach-reportedly-affecting-55m-users/"
    publisher: "Music Business Worldwide"
    publisherType: media
    reliability: R2
    publicationDate: "2026-07-28"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.musicbusinessworldwide.com/five-things-to-know-about-sunos-data-breach-and-the-hack-that-exposed-how-the-ai-music-company-trains-its-models/"
    publisher: "Music Business Worldwide"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-05"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.musicbusinessworldwide.com/suno-hit-with-another-proposed-class-action-over-data-breach-that-leaked-information-of-55m-users/"
    publisher: "Music Business Worldwide"
    publisherType: media
    reliability: R2
    publicationDate: "2026-09-17"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213.003"
    techniqueName: "Code Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "Suno says the incident mainly involved outdated source code, and Music Business Worldwide, citing 404 Media, says the worm used against an employee steals GitHub credentials."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: possible
    evidence: "Music Business Worldwide, citing 404 Media, says the hacker got in by infecting an employee with the Shai-Hulud supply-chain worm. Suno has not confirmed this."
---

## Summary

Suno is a service that generates music with artificial intelligence. Someone broke into its systems in November 2025 and took source code and customer data. The public learned of it eight months later, on July 15, 2026, when 404 Media published a report based on material from the hacker.

Suno says the incident was contained quickly and mainly involved old source code, plus limited information about some users. It says no sensitive personal information was compromised.

Have I Been Pwned, a service that tracks breaches, obtained a copy of the data. It counted 55,282,226 unique email addresses and added them to its database on July 20, 2026. Suno did not dispute that number when TechCrunch asked.

The data also includes some phone numbers and tens of thousands of purchase records with names, addresses, and partial card details. Suno did not notify users one by one, because it concluded that privacy laws did not require it. Several customers have sued.

## Technical Analysis

**How the hacker got in.** Suno has not said. Music Business Worldwide, citing 404 Media, reports that the hacker infected an employee with Shai-Hulud. This is a worm that spreads through software packages and steals credentials for GitHub and cloud services. The account comes from the hacker and has not been confirmed by Suno.

**What was taken.** Have I Been Pwned lists:

- about 55.3 million unique email addresses
- phone numbers, where people had used one to sign up
- tens of thousands of purchase records from Stripe, Suno's payment provider, with names, physical addresses, amounts, and partial card details

Music Business Worldwide says the card details were the type, expiry date, and last four digits. Suno says it cannot see full card numbers. Its privacy notice says payment details are handled by outside processors.

**Source code.** The hacker also took source code, which 404 Media says appears to date from 2023 and 2024. 404 Media used it to report on how Suno collected music for training, a question at issue in separate copyright lawsuits.

Passwords are not on Have I Been Pwned's list of exposed data.

## Attack Chain

### Stage 1: Employee infected, by the hacker's account

The hacker reportedly used the Shai-Hulud worm to reach an employee's credentials. Suno has not confirmed this step.

### Stage 2: Access to code and customer data

The hacker reached Suno's source code, account data, and Stripe purchase records. No source reviewed explains which systems held them or how long the access lasted.

### Stage 3: Data shared

The hacker gave material to 404 Media. A copy of the customer data later reached Have I Been Pwned.

No ransom demand was reported in the sources reviewed.

## Impact Assessment

**Number of people.** The figures come from different owners:

- **Suno:** no total. It describes "a limited amount of information" about certain users.
- **Have I Been Pwned, July 20, 2026:** 55,282,226 unique email addresses. One person can have more than one address.
- **404 Media, July 15, 2026:** user information for hundreds of thousands of customers, along with Stripe payment information.

**Risk to users.** Most records hold little more than an email address, so convincing fake messages about a Suno account or payment are the main concern. People in the purchase records face more risk, because a caller could quote a real address, purchase, or last four card digits.

**Legal action.** At least three proposed class actions were filed in federal court in Massachusetts. The first came on July 24, 2026. On August 24, a judge combined two of them under the name Pilavian v. Suno, Inc. Another customer sued on September 3. The complaints accuse Suno of weak security and of failing to tell users. These are allegations, and no ruling on them was found as of December 25, 2026.

## Attribution

The hacker used an online alias when speaking to 404 Media and has not been publicly identified. The use of Shai-Hulud, if accurate, does not point to a particular group.

No arrest was reported in the sources reviewed. It is also not publicly known whether anyone else has the data.

## Timeline

### 2025-11-25 — Breach Date

Have I Been Pwned gives this date in its breach record. Suno says only that the incident happened in November 2025. It says it investigated and hired an outside security expert to check its findings.

### 2026-07-15 — First Public Report

404 Media publishes its article based on data from the hacker.

### 2026-07-20 — Email Addresses Indexed

Have I Been Pwned adds the addresses, so people can check whether theirs is included.

### 2026-07-21 — Suno Confirms the Incident

The company confirms to TechCrunch that a security incident took place in November 2025.

### 2026-07-24 — First Lawsuit

A customer files a proposed class action in Massachusetts.

### 2026-08-24 — Cases Combined

The court merges the first two lawsuits.

### 2026-09-03 — Further Lawsuit

A customer from South Dakota files another proposed class action.

## Remediation & Mitigation

**For Suno users:**

- Check your email address on Have I Been Pwned.
- Be suspicious of messages about your Suno account, refunds, or payments, even if they include correct details. Go to the website directly and do not use links in the message.
- If you paid for Suno, watch your card statements. A full card number was not exposed, so a new card is not needed for this reason alone.
- Turn on two-factor authentication for the email account you use with Suno.
- If you no longer use the service, ask Suno to delete your data through its Privacy Center.

**For companies that develop software:**

- Use short-lived credentials for code and cloud services, and replace them at once when an employee's computer is infected.
- Keep customer data and payment exports out of code repositories.
- Delete old source code and data that are no longer needed.
- Delay installing newly published software packages, and restrict install scripts.
- Tell users about a breach even where the law may not require it. Late discovery through the press leaves them less time to protect themselves.

## Sources & References

- [Have I Been Pwned: Suno Data Breach](https://haveibeenpwned.com/Breach/Suno) — Have I Been Pwned, 2026-07-20
- [Suno: Privacy Notice](https://suno.com/privacy) — Suno, 2026-06-23
- [404 Media: Hack Reveals Suno AI Music Generator Scraped YouTube, Deezer, and Genius](https://www.404media.co/hack-reveals-suno-ai-music-generator-scraped-youtube-deezer-and-genius/) — 404 Media, 2026-07-15
- [TechCrunch: AI music generator Suno breach affects 55M users, per Have I Been Pwned](https://techcrunch.com/2026/07/21/ai-music-generator-suno-breach-affects-55m-users-per-have-i-been-pwned/) — TechCrunch, 2026-07-21
- [The Register: AI music platform Suno hits bum note as 55M users exposed in data breach, claims infosec expert](https://theregister.com/security/2026/07/21/breach-of-ai-music-platform-suno-affected-55m-user-accounts/5275514) — The Register, 2026-07-21
- [Music Business Worldwide: Suno admits data breach that reportedly leaked 55.3 million users' data](https://www.musicbusinessworldwide.com/suno-admits-data-breach-that-reportedly-leaked-55-3-million-users-data/) — Music Business Worldwide, 2026-07-22
- [Music Business Worldwide: Suno faces proposed class action lawsuit over data breach](https://www.musicbusinessworldwide.com/suno-hit-with-class-action-lawsuit-over-data-breach-reportedly-affecting-55m-users/) — Music Business Worldwide, 2026-07-28
- [Music Business Worldwide: Five things to know about Suno's data breach – and the hack that exposed how the AI music company trains its models](https://www.musicbusinessworldwide.com/five-things-to-know-about-sunos-data-breach-and-the-hack-that-exposed-how-the-ai-music-company-trains-its-models/) — Music Business Worldwide, 2026-08-05
- [Music Business Worldwide: Suno hit with another proposed class action over data breach that leaked information of 55M users](https://www.musicbusinessworldwide.com/suno-hit-with-another-proposed-class-action-over-data-breach-that-leaked-information-of-55m-users/) — Music Business Worldwide, 2026-09-17

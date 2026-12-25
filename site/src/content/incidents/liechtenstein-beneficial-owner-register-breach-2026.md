---
eventId: "TP-2026-0454"
title: "Liechtenstein Beneficial Owner Register Data Breach (2026)"
date: 2026-07-30
attackType: "Data Breach"
severity: "high"
sector: "Government"
geography: "Liechtenstein"
threatActor: "Unknown"
attributionConfidence: "A6"
reviewStatus: "draft_ai"
confidenceGrade: "B"
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "denmark-cpr-population-register-breach-2026"
tags:
  - "liechtenstein"
  - "vwbp"
  - "beneficial-ownership"
  - "government"
  - "public-register"
  - "api-abuse"
  - "broken-access-control"
  - "data-breach"
  - "financial-privacy"
  - "gdpr"
sources:
  - url: "https://www.regierung.li/medienportal-medium/16182/234653/medienmitteilung"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.regierung.li/medienportal-medium/16182/234671/medienmitteilung"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-04"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.presseportal.ch/de/pm/100000148/100941542"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.presseportal.ch/de/pm/100000148/100941692"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-19"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.regierung.li/medienportal-medium/16444/234821/0/medienmitteilung"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-08-31"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.regierung.li/medienportal-medium/16182/234947/0/medienmitteilung"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://regierung.li/text/16188/topics"
    publisher: "Government of Liechtenstein"
    publisherType: government
    reliability: R1
    publicationDate: "2026-10-02"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.inside-it.ch/liechtenstein-will-nach-cyberangriff-luecken-geschlossen-haben-20261006"
    publisher: "Inside IT"
    publisherType: media
    reliability: R2
    publicationDate: "2026-10-06"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.nau.ch/politik/international/liechtenstein-lasst-cyberangriff-durch-prufgesellschaft-untersuchen-67200225"
    publisher: "Nau.ch"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-10"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/hackers-steal-records-liechtenstein-companies-foundations"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-08-03"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.deloitte.com/at/de/services/tax/blogs/2026/breaking-news-cyberattack-in-liechtenstein.html"
    publisher: "Deloitte Austria"
    publisherType: research
    reliability: R2
    publicationDate: "2026-08-06"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1190"
    techniqueName: "Exploit Public-Facing Application"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "The government says faulty permission checks in the register's online application allowed unauthorized access. It has withheld the technical details."
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: confirmed
    evidence: "The government says the attackers copied data on about 31,000 legal entities from the register through repeated single requests to its API."
---

## Summary

Attackers copied data on about 31,000 companies, foundations, and trusts from Liechtenstein's register of beneficial owners on the night of July 29 to 30, 2026. The register, known by its German initials VwbP, names the people who stand behind each of these legal entities. That is sensitive in a country known for private wealth and foundations.

The copied data includes each beneficial owner's name, date of birth, nationality, and country of residence. The government says the register holds no addresses, phone numbers, or financial details. It has not said how many people are affected.

**The cause was a flaw in the register's own permission checks,** according to the government. The attackers sent many single requests to the application's programming interface (API) and received data they should not have seen.

**Current status.** No attacker had been identified and no sign of the data being published had been found, according to the latest official statements, from October 2026. The register reopened in a limited form on October 5. An outside review is due in the first half of 2027.

## Technical Analysis

**What the register is.** Liechtenstein created the VwbP to follow European Union rules against money laundering. A first law took effect in 2019 and the current one in 2021. The Office of Justice runs it.

**What went wrong.** The government published the main result of its analysis on August 19:

- The logic that checks whether a user is allowed to see data was faulty.
- The API could be misused by repeating individual requests in a way it was not designed for.
- The weak point was in the registration area, where user accounts and identities are checked.

Officials said this was "not a classic software vulnerability". In plain terms, the problem was in how the system decided who may see what, not in an unpatched product. The government is withholding further details because of the criminal investigation. No CVE number applies.

**What was not affected.** The government describes the attack as targeted and limited to this register. It found no unauthorized access attempts on other state systems. A comparison with backups showed that no data in the register was changed.

**Systems taken offline.** As a precaution, the government also shut down and checked other systems. They included the central register of accounts, the land register software, tax and VAT systems, and a reporting portal of the financial intelligence unit. All had passed their checks and were back online by early October. Some now require login with the national electronic identity, or eID.

## Attack Chain

### Stage 1: Reaching the Register

The attackers used the register's online application. How they first gained the ability to send requests has not been explained.

### Stage 2: Getting Past the Permission Check

Faulty logic let them see data without the right permission.

### Stage 3: Copying the Data

Repeated single requests returned records on about 31,000 legal entities, including some that had already been deleted from the register. For each, the attackers obtained the latest completed entry or one still being edited.

### Stage 4: Discovery

The Office of Justice noticed irregularities during the day on July 30 and called in the Office of Information Technology, which secured the data and took the system offline.

## Impact Assessment

| Question | Answer |
|---|---|
| Legal entities affected | About 31,000 |
| People affected | Number not released, for legal and investigative reasons |
| Data on each beneficial owner | Name, role, date of birth, nationality, country of residence |
| Not in the register | Addresses, phone numbers, assets, turnover, dividends |
| Data changed or deleted | No |
| Data published | No sign, as of October 2, 2026 |
| Ransom demand | None mentioned in the official statements opened |

**Why this data matters.** It links named people to companies, foundations, and trusts. That could help criminals choose wealthy targets for fraud or extortion, or expose arrangements that the people involved consider private. This is a general risk. The government says it has no evidence of misuse so far.

**Effects abroad.** People outside the country may be affected too. Deloitte Austria told clients that Austrian residents recorded in the register may be affected. It said lawful structures that were set up with proper advice generally give no cause for concern.

**Effects at home.** Outside users could not reach the register for about two months. Legal deadlines that depend on it were suspended. The outside review has a cost limit of 1.65 million Swiss francs.

## Attribution

Unknown. The government says it has no information about the attackers or their motives and will not speculate.

The Office of Justice filed a criminal complaint against unknown persons. On August 6, the government said prosecutors had asked the court to open a preliminary investigation into unlawful access to a computer system and data theft. Requests for legal help have gone to several other countries, and the government expects the answers to take considerable time. Searches on December 25, 2026, found no arrest and no claim of responsibility.

## Timeline

### 2026-07-30 — Attack and Discovery

Attackers copy data overnight. The Office of Justice notices irregularities the same day. The Record describes the access as lasting two days from July 29; the government speaks of a single night.

### 2026-07-31 — Government Informed

The government is told that an attack has probably succeeded.

### 2026-08-01 — First Findings

First confirmed results reach the government, and a crisis team meets that evening.

### 2026-08-02 — Public Announcement

The government gives the figure of about 31,000 legal entities.

### 2026-08-04 — Notices Begin

The government says it has found a possible entry point, and opens a telephone line. Letters start going to legal entities.

### 2026-08-06 — Criminal Case

The government announces the prosecutors' request for a preliminary investigation.

### 2026-08-19 — Cause Published

The government says faulty permission checks allowed the access.

### 2026-08-31 — Outside Review Announced

The government begins collecting bids from large audit firms.

### 2026-10-05 — Limited Reopening

The register reopens after the flaws are fixed. Users must identify themselves in person in Vaduz to get access.

### 2026-11-10 — Review Award Reported

Nau.ch reports the prime minister's answer to parliament: the government chose an international audit firm in early November. Its name is not yet public.

## Remediation & Mitigation

**What the government did.** It fixed the flaws, tightened account and identity checks, expanded monitoring, and placed eID login in front of some applications.

**For people who may be affected.** The register holds no home addresses, so the government wrote to the legal entities and asked them to inform their beneficial owners. If you are a founder, beneficiary, or board member of a Liechtenstein entity, ask its administrator whether its entry was copied. Be careful with calls, letters, or emails that quote your role or date of birth, especially if they ask for money or documents.

General lessons for anyone who runs a register or client portal:

- Check permission on the server for every record requested, not only when a user logs in.
- Set limits on how many records one account can request, and raise an alarm when requests follow a pattern. Data on about 8.8 million people was taken from [Denmark's population register](/incidents/denmark-cpr-population-register-breach-2026/) through repeated lookups in September 2026.
- Test the API directly for ways to see other people's records. Ordinary scans for missing patches do not find this kind of flaw.
- Verify identity before an account gains any access.
- Remove or separate deleted entries, so that they cannot be read through the live system.

## Sources & References

- [Government of Liechtenstein: Unberechtigter Zugriff von Dritten auf Verzeichnisdaten](https://www.regierung.li/medienportal-medium/16182/234653/medienmitteilung) — Government of Liechtenstein, 2026-08-02
- [Government of Liechtenstein: Krimineller Angriff auf das VwbP: Potenzielles Einfallstor identifiziert](https://www.regierung.li/medienportal-medium/16182/234671/medienmitteilung) — Government of Liechtenstein, 2026-08-04
- [Government of Liechtenstein: Liechtensteinische Staatsanwaltschaft beantragt gerichtliche Vorerhebungen](https://www.presseportal.ch/de/pm/100000148/100941542) — Government of Liechtenstein, 2026-08-06
- [Government of Liechtenstein: Following the cyberattack: security analyses completed](https://www.presseportal.ch/de/pm/100000148/100941692) — Government of Liechtenstein, 2026-08-19
- [Government of Liechtenstein: Following the cyberattack: additional external IT review](https://www.regierung.li/medienportal-medium/16444/234821/0/medienmitteilung) — Government of Liechtenstein, 2026-08-31
- [Government of Liechtenstein: Nach Cyberangriff: Eingeschränkte Wiederaufnahme des Betriebs des VwbP](https://www.regierung.li/medienportal-medium/16182/234947/0/medienmitteilung) — Government of Liechtenstein, 2026-10-02
- [Government of Liechtenstein: Cyberattack on the VwbP: latest information](https://regierung.li/text/16188/topics) — Government of Liechtenstein, 2026-10-02
- [Inside IT: Liechtenstein will nach Cyberangriff Lücken geschlossen haben](https://www.inside-it.ch/liechtenstein-will-nach-cyberangriff-luecken-geschlossen-haben-20261006) — Inside IT, 2026-10-06
- [Nau.ch: Liechtenstein lässt Cyberangriff durch Prüfgesellschaft untersuchen](https://www.nau.ch/politik/international/liechtenstein-lasst-cyberangriff-durch-prufgesellschaft-untersuchen-67200225) — Nau.ch, 2026-11-10
- [The Record: Hackers steal 31,000 records identifying people behind Liechtenstein companies, foundations](https://therecord.media/hackers-steal-records-liechtenstein-companies-foundations) — The Record, 2026-08-03
- [Deloitte Austria: Breaking News: Cyberattack in Liechtenstein: Austria Also Affected](https://www.deloitte.com/at/de/services/tax/blogs/2026/breaking-news-cyberattack-in-liechtenstein.html) — Deloitte Austria, 2026-08-06

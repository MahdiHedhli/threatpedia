---
eventId: "TP-2026-0549"
title: "JERA Confirms Two Data Breaches in Ten Days, Power Supply Unaffected"
date: 2026-11-28
attackType: "Data Breach"
severity: medium
sector: "Energy"
geography: "Japan"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: "new-threat-intel"
generatedDate: 2026-12-25
cves: []
relatedSlugs:
  - "kepco-data-breach-2026"
tags:
  - "jera"
  - "japan"
  - "energy"
  - "electricity"
  - "data-breach"
  - "critical-infrastructure"
  - "business-partner-data"
  - "phishing"
sources:
  - url: "https://www.jera.co.jp/news/notice/20261129_2615"
    publisher: "JERA"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-29"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jera.co.jp/news/notice/20261130_2616"
    publisher: "JERA"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jera.co.jp/news/notice/20261209_2629"
    publisher: "JERA"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.jera.co.jp/news/notice/20261216_2634"
    publisher: "JERA"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-12-16"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://news.web.nhk/newsweb/na/nd-20261209de89031"
    publisher: "NHK"
    publisherType: media
    reliability: R1
    publicationDate: "2026-12-09"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://therecord.media/japan-jera-cyberattack-energy"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-11-30"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.securityweek.com/hackers-exfiltrate-data-from-japanese-power-giant-jera/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/japans-largest-power-company-jera-confirms-breach-operations-unaffected/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-12-01"
    accessDate: "2026-12-25"
    archived: false
mitreMappings:
  - techniqueId: "T1213"
    techniqueName: "Data from Information Repositories"
    tactic: "Collection"
    attack-version: "v19"
    confidence: probable
    evidence: "JERA says 428 files left the company through unauthorized access, and NHK identifies the affected system as an internal document management system."
---

## Summary

JERA, Japan's largest power generation company, confirmed two separate cases of data theft within ten days. The company says neither affected power plants or the supply of electricity.

- **First case:** On November 28, 2026 JERA confirmed that 428 files had been taken through unauthorized access to a system it uses. They contained names and email addresses of business contacts and employees, along with information about power plant equipment and plans for inspection shutdowns.
- **Second case:** On December 7 it confirmed that names and email addresses had been taken from a task management app used by power plant staff.

JERA says the first set of files held nothing that could seriously affect stable supply or plant operation. It has not explained how either intrusion happened or said whether the two are connected. No one had claimed responsibility for the first case in reports published by December 1.

JERA is a joint venture of Tokyo Electric Power and Chubu Electric Power. SecurityWeek says it produces roughly 30 percent of Japan's electricity; BleepingComputer puts the share at about one third.

## Technical Analysis

JERA has published very little about method. Its four notices do not name a vulnerability, a stolen account, malware, or a supplier. They do not mention ransomware or an extortion demand.

**First system.** JERA's notices speak only of a system that the company uses. NHK, Japan's public broadcaster, reported that it was an internal document management system. That matches the type of loss, which JERA counted in files.

**Second system.** JERA describes this as a task management app for power plant staff. It has not said whether it runs the app itself or uses an outside service.

None of the notices describes access to plant control systems. JERA's statements on operations cover the effect on power supply, and none of its notices says how the affected systems are separated from plant networks.

## Attack Chain

### Stage 1: Unauthorized access to a document system

An unknown party gained access to a system that held JERA's files. The method and the date of first access have not been disclosed.

### Stage 2: Removal of files

The intruder copied 428 files. JERA confirmed the loss at about 11 p.m. on November 28.

### Stage 3: Unauthorized access to the staff app

JERA confirmed on December 7 that data had also left the task management app. The company has not said when that access began. The order of these stages follows the dates of discovery, and the same party may not be behind both.

## Impact Assessment

All counts below are JERA's own.

| Case | Data | Count |
|---|---|---|
| Document system | Files taken | 428 |
| Document system | Names and email addresses of business contacts | 120 |
| Document system | Names and email addresses of JERA group employees | 386 |
| Task management app | Names and email addresses of business contacts | 14 |
| Task management app | Names and email addresses of JERA employees | 381 |

The figure of 428 counts files, while the others count personal records inside them or in the app. JERA has not said whether the same people appear in both cases, so the numbers should not be added to estimate the number of people affected.

**Plant information.** The files from the first case included information on power plant equipment and shutdown plans linked to inspections. JERA said it had checked that nothing in them could seriously affect supply or operation. It did not say which plants were concerned or how detailed the material was.

**Financial data.** JERA found no loss of credit card details or other information about personal financial transactions in either case.

**Practical risk.** Someone who holds real names, email addresses, and shutdown plans can write convincing messages to plant staff and contractors. JERA warned recipients about suspicious email in both its December notices. None of the sources reviewed reports such misuse.

## Attribution

The attacker is unknown. The Record reported on November 30 that no group had claimed responsibility, and SecurityWeek had seen no claim by December 1. JERA has not described a suspect or a motive.

South Korea's KEPCO disclosed [a much larger breach](/incidents/kepco-data-breach-2026/) about a week before JERA. SecurityWeek and BleepingComputer mention it as background only, and no source reviewed links the two.

## Timeline

### 2026-11-28 — First Loss Confirmed

At about 11 p.m. JERA confirmed that 428 files had been taken. It says it acted quickly to limit the damage.

### 2026-11-29 — First Notice

JERA disclosed the incident and said there was no system failure and no effect on generation or supply.

### 2026-11-30 — Second Notice

The company said the files might include email addresses and information about business partners.

### 2026-12-07 — Second Loss Confirmed

JERA confirmed unauthorized access to the task management app for plant staff.

### 2026-12-09 — Final Report on the First Case

JERA published the breakdown of personal data and disclosed that plant information was included. It said it had consulted the police, briefed the supervising authority, and notified the business partners concerned. The notice does not mention the second loss, which JERA had confirmed two days earlier.

### 2026-12-16 — Second Case Disclosed

JERA published the counts for the app. The notice does not refer to the November case.

## Remediation & Mitigation

**What JERA did.** It says it took steps to contain each intrusion after finding it and contacted affected business partners individually. It plans further preventive measures in cooperation with relevant organizations but has not described them.

**For JERA's partners and staff:**

- Follow JERA's advice on suspicious email: do not open links or attachments, enter personal details or passwords, or reply.
- Confirm unexpected requests about inspections, shutdown dates, site access, or payments by calling a number already on file.
- Report messages that quote real maintenance schedules, since they may draw on the stolen files.

**For energy companies (general advice):**

- Treat equipment documents and shutdown plans as sensitive even when they sit in ordinary office systems.
- Include staff apps and small cloud tools in access reviews, logging, and multi-factor sign-in.
- Alert on bulk downloads from document systems, and delete files that are no longer needed.
- After one intrusion, check other systems that share accounts, suppliers, or sign-in services before closing the case.

## Sources & References

- [JERA: 当社システムへの不正アクセスによる情報の流出（第一報） (first notice, in Japanese)](https://www.jera.co.jp/news/notice/20261129_2615) — JERA, 2026-11-29
- [JERA: 当社システムへの不正アクセスによる情報の流出（第二報） (second notice, in Japanese)](https://www.jera.co.jp/news/notice/20261130_2616) — JERA, 2026-11-30
- [JERA: 当社システムへの不正アクセスによる情報の流出（終報） (final notice, in Japanese)](https://www.jera.co.jp/news/notice/20261209_2629) — JERA, 2026-12-09
- [JERA: 発電所員向けタスク管理アプリへの不正アクセスによる情報流出 (in Japanese)](https://www.jera.co.jp/news/notice/20261216_2634) — JERA, 2026-12-16
- [NHK: 火力発電大手JERA 不正アクセスで発電所設備の情報など漏えい (in Japanese)](https://news.web.nhk/newsweb/na/nd-20261209de89031) — NHK, 2026-12-09
- [The Record: Japan's JERA power company says it was hacked](https://therecord.media/japan-jera-cyberattack-energy) — The Record, 2026-11-30
- [SecurityWeek: Hackers Exfiltrate Data From Japanese Power Giant JERA](https://www.securityweek.com/hackers-exfiltrate-data-from-japanese-power-giant-jera/) — SecurityWeek, 2026-12-01
- [BleepingComputer: Japan's largest power company JERA hacked, operations unaffected](https://www.bleepingcomputer.com/news/security/japans-largest-power-company-jera-confirms-breach-operations-unaffected/) — BleepingComputer, 2026-12-01

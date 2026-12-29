---
eventId: TP-2014-0002
title: Sony Pictures Destructive Attack
date: 2014-11-24
attackType: Destructive Malware and Data Theft
severity: critical
sector: Entertainment
geography: United States
threatActor: Lazarus Group
attributionConfidence: A1
reviewStatus: draft_ai
confidenceGrade: A
generatedBy: kernel-k
generatedDate: 2026-04-30
cves: []
relatedSlugs:
  - lazarus-group
  - bangladesh-bank-swift-heist-2016
  - wannacry-ransomware-2017
tags:
  - sony-pictures
  - destructive-malware
  - data-theft
  - guardians-of-peace
  - north-korea
  - lazarus-group
  - destover
  - employee-data
  - confidential-communications
  - the-interview
sources:
  - url: https://www.justice.gov/archives/opa/pr/update-sony-investigation
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2014-12-19"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/press-release/file/1092091/dl
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-06-08"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2018-09-06"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and
    publisher: U.S. Department of Justice
    publisherType: government
    reliability: R1
    publicationDate: "2021-02-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.computerworld.com/article/1629560/hack-to-cost-sony-35-million-in-it-repairs-2.html
    publisher: Computerworld
    publisherType: media
    reliability: R2
    publicationDate: "2015-02-04"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1566.002
    techniqueName: Spearphishing Link
    tactic: Initial Access
    attackVersion: v19.0
    confidence: probable
    evidence: The 2018 criminal complaint says a September 25, 2014 email with a link to a malicious file appears to be how the intruders got into Sony Pictures.
  - techniqueId: T1561.002
    techniqueName: Disk Structure Wipe
    tactic: Impact
    attackVersion: v19.0
    confidence: confirmed
    evidence: The complaint says the harmful component overwrote the master file table and the master boot record.
  - techniqueId: T1485
    techniqueName: Data Destruction
    tactic: Impact
    attackVersion: v19.0
    confidence: confirmed
    evidence: The FBI said the attack used data deletion malware and made thousands of Sony Pictures computers inoperable.
---

## Summary

On November 24, 2014 workstations at Sony Pictures Entertainment showed a message from a group calling itself Guardians of Peace. Malware then wiped thousands of the company's computers. The attackers had already stolen films, employee records, and private correspondence, and they released them over the following weeks.

The group also threatened Sony Pictures, its employees, and theaters showing its films. U.S. prosecutors say the motive was "The Interview," a comedy about the assassination of North Korea's leader.

The FBI blamed the North Korean government on December 19, 2014. The Justice Department charged one North Korean programmer in 2018 and two more in 2021. The charges are allegations, and all three are presumed innocent.

## Technical Analysis

The 2018 criminal complaint against Park Jin Hyok is the most detailed public account. It says that targeting of Sony Pictures began in September 2014. Several emails were sent to employees, with lures that included a film festival invitation and a copied Facebook security alert.

One message, sent on September 25, 2014, linked to a file made to look like an Adobe Flash item. According to the complaint this appears to be how the intruders got in. Malware tied to it contacted an address in China between September 26 and October 6.

The complaint also describes the wiper, known as Destover. One sample had the names of about 10,000 Sony Pictures computers written into its code. The destructive part overwrote the master file table and the master boot record. Investigators could therefore not fully reconstruct the intrusion from the machines themselves, although connection logs showed when data had left.

The FBI listed three technical reasons for blaming North Korea in 2014: links between the wiper and earlier malware known to be North Korean, overlap in the infrastructure used, and similarities to the March 2013 attack on South Korean banks and broadcasters.

## Attack Chain

### Stage 1: Spearphishing

Targeted emails went to employees from September 2014. A September 25 message is the likely entry point.

### Stage 2: Data Theft

Company data, employees' personal information, and internal messages were copied out before the destructive phase.

### Stage 3: Demand

On November 21 a sender using the name "Frank David" wrote to the company under the heading "Notice to Sony Pictures Entertainment Inc."

### Stage 4: Destruction

On November 24 the Guardians of Peace message appeared on workstations, and the wiper damaged thousands of computers.

### Stage 5: Leaks and Threats

Stolen films and files were released through social media pages and public links into December. Threats were made against employees and theaters. The complaint says the same group also targeted a theater company that was due to show the film.

## Impact Assessment

Sony Pictures took its whole network offline. The complaint says that between 7,500 and 8,000 workstations were disconnected from the Internet.

In February 2015 Sony said the attack had cost $15 million in investigation and repair costs in the quarter to December 31, 2014. It expected $35 million for the full financial year to March 31, 2015, mainly for restoring financial and IT systems.

The stolen material included films, internal files and correspondence, and the personal information of employees.

## Attribution

The U.S. government has attributed the attack to North Korea in three steps:

- **December 19, 2014:** the FBI said it had enough information to conclude that the North Korean government was responsible.
- **September 6, 2018:** the Justice Department unsealed a complaint against Park Jin Hyok, who it said worked for Chosun Expo Joint Venture, a North Korean government front company, and belonged to the team known to security firms as Lazarus Group. The same complaint covers the 2016 theft from Bangladesh Bank and the WannaCry ransomware.
- **February 17, 2021:** an indictment added Jon Chang Hyok and Kim Il, and described all three as members of units of the Reconnaissance General Bureau, North Korea's military intelligence agency.

## Timeline

### 2014-09 — Targeting Begins

The complaint says that reconnaissance and spearphishing aimed at the company began in September 2014.

### 2014-09-25 — Likely Entry Point

An employee received an email linking to a malicious file.

### 2014-10-15 — Further Spearphishing

An email with the subject "Getting Recruited By Sony Pictures Entertainment" was sent.

### 2014-11-21 — First Message to the Company

The email from "Frank David" arrived.

### 2014-11-24 — Wiper Attack

The Guardians of Peace message appeared and systems were destroyed.

### 2014-12-05 — Further Email

Employees received a message from someone claiming to lead the group.

### 2014-12-17 — More Data Released

New sets of stolen data were distributed.

### 2014-12-19 — FBI Statement

The FBI named North Korea.

### 2018-06-08 — Complaint Filed

The complaint against Park was filed in federal court in Los Angeles.

### 2018-09-06 — Complaint Unsealed

The Justice Department announced the charges.

### 2021-02-17 — Expanded Indictment

Charges against three men were announced.

## Remediation & Mitigation

Sony Pictures disconnected its network and brought in the FBI. The Justice Department said in 2018 that it had given victims specific information on how they were targeted, so that they could clean up and prevent further intrusions.

General measures that fit this kind of attack:

- Keep backups offline and rehearse rebuilding many machines at once.
- Block or closely inspect links in email that lead to executable files.
- Limit administrative accounts that can reach every workstation, since a wiper needs that reach.
- Send logs to a separate system. Here, connection logs survived when the disks did not.
- Prepare for data theft, extortion, and destruction happening together.

An earlier version presented the October 15 email as the way in. This was corrected on 2026-12-24, because the complaint points to the September 25 message.

## Sources & References

- [U.S. Department of Justice: Update in Sony Investigation](https://www.justice.gov/archives/opa/pr/update-sony-investigation) — U.S. Department of Justice, 2014-12-19
- [U.S. Department of Justice: Criminal Complaint Against Park Jin Hyok](https://www.justice.gov/archives/opa/press-release/file/1092091/dl) — U.S. Department of Justice, 2018-06-08
- [U.S. Department of Justice: North Korean Regime-Backed Programmer Charged With Conspiracy to Conduct Multiple Cyber Attacks and Intrusions](https://www.justice.gov/archives/opa/pr/north-korean-regime-backed-programmer-charged-conspiracy-conduct-multiple-cyber-attacks-and) — U.S. Department of Justice, 2018-09-06
- [U.S. Department of Justice: Three North Korean Military Hackers Indicted in Wide-Ranging Scheme to Commit Cyberattacks and Financial Crimes Across the Globe](https://www.justice.gov/opa/pr/three-north-korean-military-hackers-indicted-wide-ranging-scheme-commit-cyberattacks-and) — U.S. Department of Justice, 2021-02-17
- [Computerworld: Hack to cost Sony $35 million in IT repairs](https://www.computerworld.com/article/1629560/hack-to-cost-sony-35-million-in-it-repairs-2.html) — Computerworld, 2015-02-04

---
eventId: "TP-2026-0036"
title: "BlueHammer: Microsoft Defender Privilege Escalation Disclosure and Early Exploitation"
date: 2026-04-03
attackType: "privilege-escalation"
severity: high
sector: "Multi-Sector"
geography: "Global"
threatActor: "Unknown"
attributionConfidence: A6
reviewStatus: "draft_ai"
confidenceGrade: C
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-18
cves:
  - "CVE-2026-33825"
relatedSlugs:
  - "bluehammer-windows-defender-lpe-2026"
  - "microsoft-defender-cve-2026-41091"
  - "microsoft-defender-cve-2026-45498"
tags:
  - "zero-day"
  - "windows-defender"
  - "local-privilege-escalation"
  - "bluehammer"
  - "public-poc"
  - "microsoft-defender"
  - "toctou"
  - "path-confusion"
  - "cisa-kev"
  - "ransomware"
sources:
  - url: "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825"
    publisher: "Microsoft Security Response Center"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-33825"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-07-24"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.huntress.com/blog/nightmare-eclipse-intrusion"
    publisher: "Huntress"
    publisherType: research
    reliability: R1
    publicationDate: "2026-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/disgruntled-researcher-leaks-bluehammer-windows-zero-day-exploit/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/microsoft-warns-of-new-defender-zero-days-exploited-in-attacks/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-05-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/cisa-windows-bluehammer-flaw-now-exploited-by-ransomware-gangs/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/bluehammer-vulnerability-exploited-in-ransomware-attacks/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2026-06-30"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft describes a local elevation of privilege in Defender, and Huntress saw the BlueHammer exploit used in an intrusion."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: probable
    evidence: "Huntress says the intrusion it investigated likely began with compromised FortiGate SSL VPN credentials."
---

## Summary

BlueHammer is an exploit for a flaw in Microsoft Defender, tracked as CVE-2026-33825. A researcher who uses the names Nightmare Eclipse and Chaotic Eclipse published it in early April 2026, before a fix existed, in protest at how Microsoft had handled the report. It lets someone who can already run code on a Windows computer raise their privileges to SYSTEM.

Microsoft fixed the flaw on April 14, 2026. Security company Huntress traced use of the exploit to April 10, four days earlier. CISA added the flaw to its Known Exploited Vulnerabilities (KEV) catalog on April 22 and set a federal deadline of May 6. At the end of June it updated the entry to say that ransomware attackers use the flaw.

No attacker or ransomware group has been named. Technical details, indicators, and version checks are on the [CVE-2026-33825 page](/zero-days/bluehammer-windows-defender-lpe-2026/).

## Technical Analysis

Microsoft's description is brief: access control in Defender is not detailed enough (CWE-1220), so an authorized local attacker can gain higher privileges. It scores the flaw 7.8 (High) under CVSS 3.1. The flaw is in the Defender Antimalware Platform, in versions before 4.18.26030.3011.

The rest comes from outside researchers. Analyst Will Dormann confirmed to BleepingComputer that the exploit works. He said it combines a timing flaw with confusion over file paths, and gives access to the Security Account Manager (SAM) database, where Windows keeps the password hashes of local accounts. He also said it is not easy to use. The researcher warned that the published code has bugs, and some testers could not make it work on Windows Server.

## Attack Chain

This is the one intrusion that Huntress has described publicly.

### Stage 1: Access Through a VPN

Huntress says the attacker likely got in with stolen FortiGate SSL VPN credentials. It saw sessions for the same account from addresses in Russia, Singapore, and Switzerland. The VPN session it describes first dates from April 15, five days after the BlueHammer file was blocked, and Huntress does not explain the gap.

### Stage 2: Attempts to Gain Higher Privileges

The attacker tried to run BlueHammer from a user's Pictures folder and later tried two more tools by the same researcher, RedSun and UnDefend. Defender blocked and quarantined the BlueHammer file on April 10. Huntress says none of the three appears to have succeeded.

### Stage 3: Reconnaissance and Tunneling

The attacker typed commands to list privileges, saved credentials, and domain groups, and ran a tunneling tool that Huntress calls BeigeBurrow.

## Impact Assessment

BlueHammer does not let anyone into a computer. It makes an existing intrusion worse, because an attacker with SYSTEM privileges has full control of the machine.

The number of victims is not public. CISA has not said which ransomware attacks used the flaw, and SecurityWeek noted that the agency does not notify users when it adds a ransomware link to an entry. Microsoft's own advisory, last updated on April 30, did not confirm attacks as of June 30.

## Attribution

Who published the exploit is known by alias only. Who used it is not known at all. Huntress did not link the intrusion to a group, and neither CISA nor the press has named a ransomware operation. Nothing cited here ties the researcher to any attack.

## Timeline

### 2026-04-03 — Exploit Published

The researcher releases the BlueHammer code. This is BleepingComputer's date. Huntress gives April 2.

### 2026-04-10 — First Known Use

Defender blocks the exploit on a computer that Huntress later investigates.

### 2026-04-14 — Fix Released

Microsoft publishes CVE-2026-33825 and fixes it in Defender Antimalware Platform 4.18.26030.3011.

### 2026-04-17 — Attacks Reported

BleepingComputer reports that Huntress has seen all three exploits in use. RedSun and UnDefend have no fix at this point.

### 2026-04-22 — Added to the KEV Catalog

CISA sets a deadline of May 6, 2026, according to the National Vulnerability Database. BleepingComputer gives May 7.

### 2026-05-19 — RedSun and UnDefend Fixes

Microsoft publishes advisories and fixes for [CVE-2026-41091](/zero-days/microsoft-defender-cve-2026-41091/) and [CVE-2026-45498](/zero-days/microsoft-defender-cve-2026-45498/). BleepingComputer identifies them as RedSun and UnDefend.

### 2026-06-30 — Ransomware Use Reported

BleepingComputer and SecurityWeek report that CISA has marked the BlueHammer flaw as used in ransomware attacks.

## Remediation & Mitigation

- Check that every computer runs Defender Antimalware Platform 4.18.26040.7 or later and Malware Protection Engine 1.1.26080.3 or later. Older engines are open to later flaws listed on the [CVE-2026-41091 page](/zero-days/microsoft-defender-cve-2026-41091/). The platform version that fixed BlueHammer, 4.18.26030.3011, is still open to CVE-2026-45498, which is also under attack. This page named only the older version until 2026-12-24.
- To check, open Windows Security, then Virus & threat protection, Settings, and About.
- Find out why any computer is behind. Defender updates itself by default, so an old version can mean that updates are failing or blocked.
- Treat any BlueHammer alert as a sign that an intruder is already inside, even if Defender blocked the file.
- Review VPN logs for one account that signs in from several countries within a short time.

## Sources & References

- [Microsoft Security Response Center: Microsoft Defender Elevation of Privilege Vulnerability](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-33825) — Microsoft Security Response Center, 2026-04-30
- [National Vulnerability Database: CVE-2026-33825 Detail](https://nvd.nist.gov/vuln/detail/CVE-2026-33825) — National Vulnerability Database, 2026-07-24
- [Huntress: Nightmare-Eclipse Tooling Seen in Real-World Intrusion](https://www.huntress.com/blog/nightmare-eclipse-intrusion) — Huntress, 2026-04-20
- [BleepingComputer: Disgruntled researcher leaks "BlueHammer" Windows zero-day exploit](https://www.bleepingcomputer.com/news/security/disgruntled-researcher-leaks-bluehammer-windows-zero-day-exploit/) — BleepingComputer, 2026-04-06
- [BleepingComputer: Recently leaked Windows zero-days now exploited in attacks](https://www.bleepingcomputer.com/news/security/recently-leaked-windows-zero-days-now-exploited-in-attacks/) — BleepingComputer, 2026-04-17
- [BleepingComputer: Microsoft warns of new Defender zero-days exploited in attacks](https://www.bleepingcomputer.com/news/security/microsoft-warns-of-new-defender-zero-days-exploited-in-attacks/) — BleepingComputer, 2026-05-21
- [BleepingComputer: CISA: Windows BlueHammer flaw now exploited by ransomware gangs](https://www.bleepingcomputer.com/news/security/cisa-windows-bluehammer-flaw-now-exploited-by-ransomware-gangs/) — BleepingComputer, 2026-06-30
- [SecurityWeek: BlueHammer Vulnerability Exploited in Ransomware Attacks](https://www.securityweek.com/bluehammer-vulnerability-exploited-in-ransomware-attacks/) — SecurityWeek, 2026-06-30

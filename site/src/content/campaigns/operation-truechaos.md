---
campaignId: "TP-CAMP-2026-0005"
title: "Operation TrueChaos: TrueConf Supply Chain Pivot"
startDate: 2026-01-01
endDate: 2026-03-31
ongoing: false
attackType: "Zero-Day Supply Chain / Espionage"
severity: critical
sector: "Government"
geography: "Southeast Asia"
threatActor: "Chinese-nexus (unattributed)"
attributionConfidence: A4
cves:
  - "CVE-2026-3502"
relatedIncidents:
  - "operation-truechaos-trueconf-zero-day-2026"
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-04-21
tags:
  - "truechaos"
  - "trueconf"
  - "zero-day"
  - "supply-chain"
  - "espionage"
  - "southeast-asia"
  - "havoc-c2"
  - "dll-sideloading"
  - "cisa-kev"
sources:
  - url: "https://research.checkpoint.com/2026/operation-truechaos-0-day-exploitation-against-southeast-asian-government-targets/"
    publisher: "Check Point Research"
    publisherType: research
    reliability: R1
    publicationDate: "2026-03-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2026-3502"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.helpnetsecurity.com/2026/04/02/trueconf-zero-day-vulnerability-cyber-espionage/"
    publisher: "Help Net Security"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-02"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.bleepingcomputer.com/news/security/hackers-exploit-trueconf-zero-day-to-push-malicious-software-updates/"
    publisher: "BleepingComputer"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-01"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports that the attacker replaced the client update package on a government-run TrueConf server, which then offered it to connected clients."
  - techniqueId: "T1574.001"
    techniqueName: "DLL"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports that a benign PowerISO program dropped by the update loaded the malicious 7z-x64.dll."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports that the attacker fetched an archive of further tools from an FTP server."
  - techniqueId: "T1548.002"
    techniqueName: "Bypass User Account Control"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports that the attacker used the auto-elevated iscsicpl.exe to load a malicious iscsiexe.dll."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point lists a Run key value named UpdateCheck that points to the PowerISO program."
---

## Executive Summary

Operation TrueChaos is Check Point Research's name for a series of targeted attacks on government entities in Southeast Asia in early 2026. The attackers took control of a TrueConf video conferencing server run by a government IT department. They then used it to offer a malicious client update to dozens of government entities in one country, which Check Point did not name.

The attacks used CVE-2026-3502, a flaw in the TrueConf client for Windows that had no fix at the time. The client installed updates from its server without checking that they were genuine. Version 8.5.3, released in March 2026, fixes the flaw.

Check Point says the choice of victims suggests an espionage motive. With moderate confidence, it links the activity to a Chinese-nexus actor. It names no specific group.

## Technical Analysis

Many organizations run TrueConf on their own server, and the Windows client gets new versions from that server. Client versions 8.1.0 through 8.5.2 ran the update without verifying it. Anyone who could change the package on the server could therefore run code on the clients that installed it. The attack abused trust within one deployment. TrueConf's own build process was not reported as compromised.

The malicious package did what users expected and upgraded the client from 8.5.1 to 8.5.2, the current version at the time. It also dropped a benign PowerISO program and a malicious `7z-x64.dll`, which the program loaded.

Check Point did not recover the final payload. It assesses with high confidence that it was an implant for Havoc, an open-source command-and-control framework. That view rests on traffic to a Havoc server and a related sample.

The attribution to a Chinese-nexus actor rests on DLL sideloading, command servers hosted on Alibaba Cloud and Tencent, and a choice of victims that fits Chinese strategic interests. The same victim was also hit with ShadowPad malware in the same period. Check Point says this could mean shared tools or access, or several China-aligned actors working against one target.

## Attack Chain

### Stage 1: Control of the TrueConf Server

The attacker gained control of an on-premises server operated by a government IT department. Check Point does not say how.

### Stage 2: Replaced Update Package

The attacker swapped the client update on the server for a malicious one.

### Stage 3: Update Installed by Users

The infection probably began with a link sent to the target. It opened the installed client, which showed an update prompt and then installed the package without an integrity check.

### Stage 4: Sideloading

The PowerISO program loaded the malicious DLL, which gave the attacker a foothold on the computer.

### Stage 5: Follow-On Activity

The attacker listed running processes, traced the network route to the internet, and fetched more tools from an FTP server. They abused the auto-elevated `iscsicpl.exe` to load `iscsiexe.dll`, which bypassed User Account Control and kept the implant running.

Check Point's report does not describe movement to other computers, theft of credentials, or data taken from the victims.

## MITRE ATT&CK Mapping

T1195.002 - Compromise Software Supply Chain: The attacker replaced the client update on a TrueConf server that its clients trusted.

T1574.001 - DLL: A benign PowerISO program loaded the malicious `7z-x64.dll`.

T1105 - Ingress Tool Transfer: The attacker fetched an archive of further tools from an FTP server.

T1548.002 - Bypass User Account Control: The attacker used `iscsicpl.exe` to load a malicious DLL with higher privileges.

T1547.001 - Registry Run Keys / Startup Folder: A Run key value named `UpdateCheck` pointed to the PowerISO program.

## Timeline

### 2026 (Early) — Attacks Observed

Check Point sees attacks on government entities at the beginning of 2026. It gives no day or month, so the January 1 start date on this page is approximate. The March 31 end date is when the research was published, not a known end of the activity.

### 2026-03 — Fix Released

TrueConf releases client version 8.5.3 after Check Point's report.

### 2026-03-30 — CVE Record Published

CVE-2026-3502 is published and appears in the National Vulnerability Database (NVD).

### 2026-03-31 — Research Published

Check Point Research describes Operation TrueChaos.

### 2026-04-02 — CISA KEV Addition

CISA adds the flaw to its Known Exploited Vulnerabilities catalog, with a deadline of April 16, 2026, for federal agencies.

## Remediation & Mitigation

1. Update every TrueConf client for Windows to 8.5.3 or later. NVD gives the exact fixed build as 8.5.3.884. Get the installer from TrueConf directly, not from a server that may be compromised.
2. Compare the client installers stored on each on-premises TrueConf server with copies from the vendor, and look for unexpected changes.
3. Look for `poweriso.exe`, `7z-x64.dll`, or `iscsiexe.dll` on computers where they are not expected, and for `update.7z` in the user's Adobe folder under `AppData`.
4. If any are found, treat both the server and its clients as compromised. Updating the client does not remove an implant.

File hashes, addresses, and hunting guidance are on the [CVE-2026-3502](/zero-days/trueconf-cve-2026-3502/) page. It also covers separate TrueConf Server flaws that attackers have used since.

Correction, 2026-12-24: until this date the page said that the campaign began on January 15, 2026, and that the attackers moved between agencies over RDP, harvested credentials, and used HTTP or HTTPS for command and control. It also advised monitoring RDP for that reason. These statements were removed because no source reviewed supports them.

## Sources & References

- [Check Point Research: Operation TrueChaos: 0-Day Exploitation Against Southeast Asian Government Targets](https://research.checkpoint.com/2026/operation-truechaos-0-day-exploitation-against-southeast-asian-government-targets/) — Check Point Research, 2026-03-31
- [National Vulnerability Database: CVE-2026-3502](https://nvd.nist.gov/vuln/detail/CVE-2026-3502) — National Vulnerability Database, 2026-06-17
- [Help Net Security: TrueConf zero-day vulnerability exploited to target government networks](https://www.helpnetsecurity.com/2026/04/02/trueconf-zero-day-vulnerability-cyber-espionage/) — Help Net Security, 2026-04-02
- [BleepingComputer: Hackers exploit TrueConf zero-day to push malicious software updates](https://www.bleepingcomputer.com/news/security/hackers-exploit-trueconf-zero-day-to-push-malicious-software-updates/) — BleepingComputer, 2026-04-01

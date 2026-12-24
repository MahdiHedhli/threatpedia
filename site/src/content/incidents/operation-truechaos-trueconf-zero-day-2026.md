---
eventId: TP-2026-0045
title: "Operation TrueChaos: TrueConf Update Hijack Against Southeast Asian Government Networks"
date: 2026-03-31
attackType: supply-chain
severity: critical
sector: Government / International
geography: Southeast Asia
threatActor: Chinese-nexus (unattributed)
attributionConfidence: A4
reviewStatus: draft_ai
confidenceGrade: C
generatedBy: kernel-k
generatedDate: 2026-04-29
cves:
  - "CVE-2026-3502"
relatedSlugs:
  - "trueconf-cve-2026-3502"
  - "operation-truechaos"
tags:
  - "zero-day"
  - "supply-chain"
  - "trueconf"
  - "government"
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
  - url: "https://trueconf.com/blog/update/trueconf-8-5-3"
    publisher: "TrueConf"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-04-01"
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
  - techniqueId: "T1548.002"
    techniqueName: "Bypass User Account Control"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point reports that the attacker used the auto-elevated iscsicpl.exe to load a malicious iscsiexe.dll without a UAC prompt."
  - techniqueId: "T1547.001"
    techniqueName: "Registry Run Keys / Startup Folder"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Check Point lists a Run key value named UpdateCheck that points to the PowerISO program."
---

## Summary

Operation TrueChaos is Check Point Research's name for attacks on government entities in Southeast Asia that it saw at the beginning of 2026. The attackers took control of a TrueConf video conferencing server run by a government IT department and used it to send a malicious client update to dozens of government entities in one country. Check Point did not name the country.

The attack relied on CVE-2026-3502, a flaw in the TrueConf client for Windows that was unpatched at the time. The client installed updates from its server without checking that they were genuine. TrueConf fixed the flaw in client version 8.5.3, released in March 2026.

Check Point attributes the activity to a Chinese-nexus actor with moderate confidence. TrueConf's own software build process was not reported as compromised.

## Technical Analysis

The TrueConf client gets new versions from the organization's own on-premises server. Client versions 8.1.0 through 8.5.2 downloaded and applied that code without verifying it, so anyone able to change the package on the server could run code on connected clients. The National Vulnerability Database (NVD) lists a CVSS 3.1 score of 7.8. The vector requires adjacent access, high privileges, and user interaction, which fits an attacker who already controls the server.

The malicious package really did upgrade the client, from 8.5.1 to 8.5.2, the current version at the time. It also dropped a benign PowerISO program and a malicious `7z-x64.dll` that the program loaded.

Check Point did not recover the final payload. It assesses with high confidence that it was an implant for the open-source Havoc framework, based on traffic to a Havoc command server and a related sample tied to the same infrastructure. File hashes, addresses, and hunting guidance are on the [CVE-2026-3502](/zero-days/trueconf-cve-2026-3502/) page.

## Attack Chain

### Stage 1: Control of the TrueConf Server

The attacker gained control of an on-premises server operated by a government IT department. Check Point does not say how.

### Stage 2: Replaced Update Package

The attacker swapped the client update on that server for a malicious one.

### Stage 3: Update Installed by Users

The infection probably began with a link sent to the target. It opened the installed TrueConf client, which showed a prompt saying a newer version was available. The client then installed the package without an integrity check.

### Stage 4: Sideloading and Follow-On Activity

The PowerISO program loaded the malicious DLL. The attacker ran basic system and network checks and fetched more tools. They then abused the auto-elevated `iscsicpl.exe` to load `iscsiexe.dll`, which bypassed User Account Control and kept the implant running.

## Impact Assessment

One compromised server gave the attacker a path into dozens of government entities, because all of them took updates from it. Check Point did not publish the number of infected computers or say what data, if any, was taken.

The abused trust was local to that deployment. Other TrueConf customers were exposed to the same flaw only if an attacker could control their server or the path that delivers updates.

## Attribution

Check Point's assessment of a Chinese-nexus actor, made with moderate confidence, rests on three points: tactics such as DLL sideloading, command servers hosted on Alibaba Cloud and Tencent, and a choice of victims that fits Chinese strategic interests. It names no specific group.

Check Point also saw ShadowPad malware used against the same victim in the same period. It said this could mean shared tools or access, or several China-aligned actors working against one target. BleepingComputer noted that the Chinese cluster Amaranth Dragon has used Havoc in similar attacks, which is not evidence that it was involved here.

## Timeline

### 2026 (Early) — Attacks Observed

Check Point sees the flaw used against government entities in Southeast Asia and reports it to TrueConf.

### 2026-03 — Fix Released

TrueConf releases client version 8.5.3. Check Point gives the month but not the day.

### 2026-03-30 — CVE Record Published

CVE-2026-3502 is published and appears in the NVD.

### 2026-03-31 — Research Published

Check Point Research describes Operation TrueChaos.

### 2026-04-01 — Release Post

TrueConf publishes its blog post on 8.5.3, which mentions security updates for March 2026.

### 2026-04-02 — CISA KEV Addition

CISA adds the flaw to its Known Exploited Vulnerabilities catalog, with a deadline of April 16, 2026, for federal agencies.

## Remediation & Mitigation

1. Update every TrueConf client for Windows to 8.5.3 or later. NVD gives the exact fixed build as 8.5.3.884. Get the installer from TrueConf directly, not from a server that may be compromised.
2. Compare the client installers stored on each on-premises TrueConf server with copies from the vendor, and look for unexpected changes.
3. Look for `poweriso.exe`, `7z-x64.dll`, or `iscsiexe.dll` on computers where they are not expected.
4. If any are found, treat both the server and its clients as compromised. Preserve evidence and change credentials used on those systems. Updating the client does not remove an implant.
5. Keep the TrueConf server itself current. Attackers have since exploited separate flaws in it, described on the [CVE-2026-3502](/zero-days/trueconf-cve-2026-3502/) page.

Correction, 2026-12-24: this page previously dated the release of version 8.5.3 to April 1, 2026. That is the date of TrueConf's blog post; Check Point and BleepingComputer say the fix came out in March.

## Sources & References

- [Check Point Research: Operation TrueChaos: 0-Day Exploitation Against Southeast Asian Government Targets](https://research.checkpoint.com/2026/operation-truechaos-0-day-exploitation-against-southeast-asian-government-targets/) — Check Point Research, 2026-03-31
- [National Vulnerability Database: CVE-2026-3502](https://nvd.nist.gov/vuln/detail/CVE-2026-3502) — National Vulnerability Database, 2026-06-17
- [TrueConf: TrueConf 8.5.3: Useful Changes and Improvements](https://trueconf.com/blog/update/trueconf-8-5-3) — TrueConf, 2026-04-01
- [BleepingComputer: Hackers exploit TrueConf zero-day to push malicious software updates](https://www.bleepingcomputer.com/news/security/hackers-exploit-trueconf-zero-day-to-push-malicious-software-updates/) — BleepingComputer, 2026-04-01

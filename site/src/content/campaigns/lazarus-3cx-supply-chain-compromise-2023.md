---
campaignId: "TP-CAMP-2023-0002"
title: "Lazarus Group Operation SmoothOperator — 3CX Software Supply Chain Compromise"
startDate: 2022-11-01
endDate: 2023-03-31
ongoing: false
attackType: "Software Supply Chain Attack"
severity: critical
sector: "Technology / Financial Services"
geography: "Global"
threatActor: "Lazarus Group"
attributionConfidence: A2
reviewStatus: "draft_ai"
confidenceGrade: B
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-12
cves:
  - "CVE-2023-29059"
relatedIncidents:
  - "3cx-desktopapp-software-supply-chain-compromise-2023"
tags:
  - "lazarus-group"
  - "unc4736"
  - "applejeus"
  - "dprk"
  - "supply-chain"
  - "3cx"
  - "smoothoperator"
  - "voip"
  - "x-trader"
  - "veiledsignal"
  - "iconicstealer"
  - "gopuram"
  - "poolrat"
  - "north-korea"
sources:
  - url: "https://nvd.nist.gov/vuln/detail/CVE-2023-29059"
    publisher: "National Vulnerability Database"
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.3cx.com/blog/news/desktopapp-security-alert-updates/"
    publisher: "3CX"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/3cx-software-supply-chain-compromise/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.3cx.com/blog/news/mandiant-security-update2/"
    publisher: "3CX"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.sentinelone.com/blog/smoothoperator-ongoing-campaign-trojanizes-3cx-software-in-software-supply-chain-attack/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.crowdstrike.com/en-us/blog/crowdstrike-detects-and-prevents-active-intrusion-campaign-targeting-3cxdesktopapp-customers/"
    publisher: "CrowdStrike"
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/gopuram-backdoor-deployed-through-3cx-supply-chain-attack/109344/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-03"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/campaigns/C0057"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/symantec-north-korean-3cx-hackers-also-hit-critical-infrastructure-orgs/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2023-04-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://therecord.media/drift-crypto-theft-post-mortem-north-korea"
    publisher: "The Record"
    publisherType: media
    reliability: R2
    publicationDate: "2026-04-10"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://attack.mitre.org/groups/G1049/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Mandiant describes a tampered X_TRADER installer that led into 3CX, whose own Windows and macOS build environments were then compromised to ship malicious DesktopApp builds."
  - techniqueId: "T1078"
    techniqueName: "Valid Accounts"
    tactic: "Initial Access"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "3CX says the attacker entered its network through the VPN with an employee's stolen corporate credentials."
  - techniqueId: "T1543.004"
    techniqueName: "Launch Daemon"
    tactic: "Persistence"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Mandiant says the POOLRAT backdoor on the 3CX macOS build server used Launch Daemons to persist."
  - techniqueId: "T1027"
    techniqueName: "Obfuscated Files or Information"
    tactic: "Stealth"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "SentinelOne describes encoded and encrypted command server addresses appended to icon files."
  - techniqueId: "T1217"
    techniqueName: "Browser Information Discovery"
    tactic: "Discovery"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Mandiant says ICONICSTEALER collects browser history along with application configuration data."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "CrowdStrike observed HTTPS beaconing from the DesktopApp to servers run by the attacker."
  - techniqueId: "T1102.001"
    techniqueName: "Dead Drop Resolver"
    tactic: "Command and Control"
    attackVersion: "v19"
    confidence: confirmed
    evidence: "Mandiant says the SUDDENICON downloader read further command servers from encrypted icon files hosted on GitHub."
---

## Executive Summary

In March 2023, customers of the business phone software company 3CX received signed desktop app builds that contained malicious code. SentinelOne named the activity SmoothOperator. The malicious builds are tracked as CVE-2023-29059.

The attack was one supply chain compromise leading to another. In 2022 a 3CX employee installed a tampered copy of X_TRADER, a trading program from Trading Technologies, on a personal computer. The attacker used credentials stolen from that computer to enter 3CX and reach the systems that build its Windows and macOS apps.

Several security companies link the attack to North Korea. Mandiant tracks the attacker as UNC4736 and connects it, with moderate confidence, to the AppleJeus activity against cryptocurrency firms. Kaspersky attributed the campaign to Lazarus Group with medium to high confidence. The names overlap: MITRE ATT&CK lists UNC4736 as another name for the AppleJeus group and places that group under the broader Lazarus umbrella. The affected versions and the investigation are covered in more detail under the [3CX DesktopApp compromise](/incidents/3cx-desktopapp-software-supply-chain-compromise-2023/).

## Technical Analysis

**The way in.** X_TRADER was reportedly discontinued in 2020, but the installer could still be downloaded from the Trading Technologies website in 2022. It carried a valid Trading Technologies signature and installed a backdoor called VEILEDSIGNAL.

**Inside 3CX.** The first sign of the attacker in 3CX's network was a VPN connection two days after the employee's computer was infected. The attacker collected more credentials and moved between systems with a version of the public Fast Reverse Proxy tool. On the Windows build environment, Mandiant found the TAXHAUL launcher and the COLDCAT downloader. On the macOS build server, it found the POOLRAT backdoor.

**On customers' computers.** The Windows app loaded a compromised `ffmpeg.dll`. Its downloader, SUDDENICON, fetched icon files from a GitHub repository. Encrypted data in those files gave the address of the next server. That server delivered ICONICSTEALER, which collected computer details, 3CX settings, and browsing history from Chrome, Edge, Brave, and Firefox. The macOS app carried a modified `libffmpeg.dylib`, which contacted a server and fetched a second file called UpdateAgent.

**Selected victims.** CrowdStrike saw second-stage tools, and a small number of cases in which a person operated the attack by hand. Kaspersky found a modular backdoor called Gopuram on fewer than ten computers and said the attacker had specifically chosen cryptocurrency companies.

## Attack Chain

### Stage 1: Tampered Trading Software

A 3CX employee installed the X_TRADER package on a personal computer in 2022. VEILEDSIGNAL gave the attacker control of that computer.

### Stage 2: Entry to 3CX

The attacker signed in to the 3CX VPN with the employee's corporate credentials, then harvested more credentials and moved through the network.

### Stage 3: Build Systems

The attacker compromised the Windows and macOS build environments.

### Stage 4: Signed Malicious Builds

3CX shipped DesktopApp versions that contained the attacker's code.

### Stage 5: Data Collection

On Windows, the app fetched server addresses hidden in icon files and then downloaded ICONICSTEALER.

### Stage 6: Follow-On Access

A small number of victims received further tools, including Gopuram at cryptocurrency companies.

## MITRE ATT&CK Mapping

### Initial Access

T1195.002 - Compromise Software Supply Chain: Mandiant describes a tampered X_TRADER installer that led into 3CX, whose own Windows and macOS build environments were then compromised to ship malicious DesktopApp builds.

T1078 - Valid Accounts: 3CX says the attacker entered its network through the VPN with an employee's stolen corporate credentials.

### Persistence

T1543.004 - Launch Daemon: Mandiant says the POOLRAT backdoor on the 3CX macOS build server used Launch Daemons to persist.

### Stealth

T1027 - Obfuscated Files or Information: SentinelOne describes encoded and encrypted command server addresses appended to icon files.

### Discovery

T1217 - Browser Information Discovery: Mandiant says ICONICSTEALER collects browser history along with application configuration data.

### Command and Control

T1071.001 - Web Protocols: CrowdStrike observed HTTPS beaconing from the DesktopApp to servers run by the attacker.

T1102.001 - Dead Drop Resolver: Mandiant says the SUDDENICON downloader read further command servers from encrypted icon files hosted on GitHub.

## Timeline

### 2022 — X_TRADER Infects a 3CX Employee

Mandiant traces the start of the 3CX intrusion to 2022. MITRE ATT&CK dates the campaign from November 2022 to March 2023.

### 2023-03-22 — Detections Rise

SentinelOne saw a spike in alerts on the 3CX desktop app.

### 2023-03-29 — Public Warnings

CrowdStrike and SentinelOne published their findings. CrowdStrike suspected the actor it calls Labyrinth Chollima.

### 2023-03-30 — 3CX Confirms the Affected Versions

3CX told customers to uninstall the app and appointed Mandiant to investigate. CVE-2023-29059 was published the same day.

### 2023-04-03 — Kaspersky Reports Gopuram

Kaspersky described the backdoor found at cryptocurrency companies.

### 2023-04-20 — The Earlier Compromise Is Revealed

Mandiant and 3CX reported that tampered X_TRADER software was the way in. Mandiant said it was the first time it had seen one software supply chain attack lead to another.

### 2023-04-21 — More X_TRADER Victims

SecurityWeek reported Symantec's finding that X_TRADER had also affected four other organizations: two in energy and two in financial trading.

### 2026-04 — The Same Cluster Is Linked to Later Thefts

The Record reported that a trading company involved in the [Drift Protocol theft](/incidents/drift-protocol-dprk-exploit-2026/) was linked to UNC4736, and that investigators tied that theft to the October 2024 theft from Radiant Capital.

## Remediation & Mitigation

The affected versions are:

- **Windows:** 18.12.407 and 18.12.416
- **macOS:** 18.11.1213, 18.12.402, 18.12.407, and 18.12.416

3CX told customers to uninstall these versions and recommended its browser-based web app instead. Remove any stored installers of these versions too.

Treat a computer that ran an affected version as possibly compromised. Check it against the indicators published by CrowdStrike, SentinelOne, Mandiant, and Kaspersky. Also look for X_TRADER, which should no longer be in use anywhere. Removing the app does not remove tools that were installed later, such as Gopuram.

For software makers, the case shows the risk of corporate credentials on personal computers. Separate build systems from the office network, limit who can reach them, and monitor them.

Correction, 2026-12-24: until this date the page said that POOLRAT was installed on selected customers' Macs and advised looking for it there. Mandiant found POOLRAT on 3CX's own build server; the backdoor reported on selected customers' computers was Gopuram. The page also said that the U.S. government had confirmed North Korean responsibility, which no source reviewed supports.

## Sources & References

- [National Vulnerability Database: CVE-2023-29059](https://nvd.nist.gov/vuln/detail/CVE-2023-29059) — National Vulnerability Database, 2026-06-17
- [3CX: 3CX DesktopApp Security Alert - Mandiant Appointed to Investigate](https://www.3cx.com/blog/news/desktopapp-security-alert-updates/) — 3CX, 2023-03-30
- [Mandiant: 3CX Software Supply Chain Compromise Initiated by a Prior Software Supply Chain Compromise; Suspected North Korean Actor Responsible](https://cloud.google.com/blog/topics/threat-intelligence/3cx-software-supply-chain-compromise/) — Mandiant, 2023-04-20
- [3CX: Security Update Thursday 20 April 2023 – Initial Intrusion Vector Found](https://www.3cx.com/blog/news/mandiant-security-update2/) — 3CX, 2023-04-20
- [SentinelOne: 3CX SmoothOperator | 3CXDesktopApp in Supply Chain Attack](https://www.sentinelone.com/blog/smoothoperator-ongoing-campaign-trojanizes-3cx-software-in-software-supply-chain-attack/) — SentinelOne, 2023-03-29
- [CrowdStrike: CrowdStrike Falcon Platform Detects and Prevents Active Intrusion Campaign Targeting 3CXDesktopApp Customers](https://www.crowdstrike.com/en-us/blog/crowdstrike-detects-and-prevents-active-intrusion-campaign-targeting-3cxdesktopapp-customers/) — CrowdStrike, 2023-03-29
- [Kaspersky: Not just an infostealer: Gopuram backdoor deployed through 3CX supply chain attack](https://securelist.com/gopuram-backdoor-deployed-through-3cx-supply-chain-attack/109344/) — Kaspersky, 2023-04-03
- [MITRE ATT&CK: 3CX Supply Chain Attack, Campaign C0057](https://attack.mitre.org/campaigns/C0057) — MITRE ATT&CK, 2026-07-31
- [SecurityWeek: North Korean 3CX Hackers Also Hit Critical Infrastructure Orgs: Symantec](https://www.securityweek.com/symantec-north-korean-3cx-hackers-also-hit-critical-infrastructure-orgs/) — SecurityWeek, 2023-04-21
- [The Record: 'It reads like a spy novel': $280 million theft from Drift involved North Korean fake companies, cutouts](https://therecord.media/drift-crypto-theft-post-mortem-north-korea) — The Record, 2026-04-10
- [MITRE ATT&CK: AppleJeus (G1049)](https://attack.mitre.org/groups/G1049/) — MITRE ATT&CK, 2026-07-31

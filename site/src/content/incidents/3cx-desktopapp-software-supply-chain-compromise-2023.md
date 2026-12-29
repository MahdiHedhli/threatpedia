---
eventId: TP-2023-0002
title: 3CX DesktopApp Software Supply Chain Compromise
date: 2023-03-22
attackType: Software Supply Chain
severity: critical
sector: Technology / Communications
geography: Global
threatActor: UNC4736 (North Korea nexus)
attributionConfidence: A2
reviewStatus: draft_ai
confidenceGrade: B
generatedBy: kernel-k
generatedDate: 2026-05-17
cves:
  - CVE-2023-29059
relatedSlugs:
  - lazarus-3cx-supply-chain-compromise-2023
  - lazarus-group
tags:
  - 3cx
  - 3cxdesktopapp
  - supply-chain
  - software-supply-chain
  - dprk
  - north-korea
  - unc4736
  - iconicstealer
  - poolrat
  - veiledsignal
  - x-trader
sources:
  - url: https://nvd.nist.gov/vuln/detail/CVE-2023-29059
    publisher: National Vulnerability Database
    publisherType: government
    reliability: R1
    publicationDate: "2026-06-17"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.3cx.com/blog/news/desktopapp-security-alert-updates/
    publisher: 3CX
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-03-30"
    accessDate: "2026-12-24"
    archived: false
  - url: https://cloud.google.com/blog/topics/threat-intelligence/3cx-software-supply-chain-compromise/
    publisher: Mandiant
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.3cx.com/blog/news/mandiant-security-update2/
    publisher: 3CX
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-04-20"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.sentinelone.com/blog/smoothoperator-ongoing-campaign-trojanizes-3cx-software-in-software-supply-chain-attack/
    publisher: SentinelOne
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.crowdstrike.com/en-us/blog/crowdstrike-detects-and-prevents-active-intrusion-campaign-targeting-3cxdesktopapp-customers/
    publisher: CrowdStrike
    publisherType: vendor
    reliability: R2
    publicationDate: "2023-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: https://attack.mitre.org/campaigns/C0057
    publisher: MITRE ATT&CK
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: https://www.securityweek.com/symantec-north-korean-3cx-hackers-also-hit-critical-infrastructure-orgs/
    publisher: SecurityWeek
    publisherType: media
    reliability: R2
    publicationDate: "2023-04-21"
    accessDate: "2026-12-24"
    archived: false
mitreMappings:
  - techniqueId: T1195.002
    techniqueName: Compromise Software Supply Chain
    tactic: Initial Access
    attackVersion: "v19"
    confidence: confirmed
    evidence: 3CX and Mandiant reported that malicious code was introduced into the 3CX DesktopApp software build and then distributed to downstream users through legitimate 3CX software channels.
  - techniqueId: T1204.002
    techniqueName: Malicious File
    tactic: Execution
    attackVersion: "v19"
    confidence: confirmed
    evidence: 3CX directed users to uninstall affected Windows and macOS DesktopApp builds after those signed application packages executed malicious code on customer endpoints.
  - techniqueId: T1071.001
    techniqueName: Web Protocols
    tactic: Command and Control
    attackVersion: "v19"
    confidence: confirmed
    evidence: SentinelOne described the Windows malware retrieving encoded icon files from GitHub and communicating with decoded C2 URLs over web protocols, while CrowdStrike observed HTTPS beaconing to actor-controlled infrastructure.
  - techniqueId: T1027
    techniqueName: Obfuscated Files or Information
    tactic: Stealth
    attackVersion: "v19"
    confidence: confirmed
    evidence: SentinelOne reported that the malware extracted base64 data appended to ICO files and decrypted it to obtain command-and-control information.
  - techniqueId: T1005
    techniqueName: Data from Local System
    tactic: Collection
    attackVersion: "v19"
    confidence: confirmed
    evidence: Mandiant described ICONICSTEALER as collecting browser information, and SentinelOne documented collection of local browser history and application configuration data.
  - techniqueId: T1082
    techniqueName: System Information Discovery
    tactic: Discovery
    attackVersion: "v19"
    confidence: confirmed
    evidence: SentinelOne reported that the Windows infostealer obtained host, domain, operating system, and application configuration details before preparing exfiltration data.
---

## Summary

The 3CX DesktopApp software supply chain compromise was a March 2023 incident in which trojanized Windows and macOS builds of 3CX's desktop communications client reached downstream customer environments. SentinelOne reported a spike in behavioral detections beginning on 2023-03-22, and CrowdStrike publicly warned on 2023-03-29 about malicious activity from legitimate signed 3CXDesktopApp binaries. The embedded malicious code was assigned CVE-2023-29059 on 2023-03-30.

3CX identified affected Electron Windows App versions 18.12.407 and 18.12.416 and affected macOS versions 18.11.1213, 18.12.402, 18.12.407, and 18.12.416. 3CX appointed Mandiant to investigate and directed customers to uninstall the affected desktop application while clean builds and server-side updates were prepared.

Mandiant later determined that the 3CX compromise began with a prior software supply chain intrusion: a 3CX employee installed a trojanized Trading Technologies X_TRADER package in 2022, leading to VEILEDSIGNAL malware on the employee's personal computer and subsequent access to the 3CX corporate network and build infrastructure. Mandiant tracks the activity as UNC4736, a suspected North Korean cluster; 3CX says Mandiant holds that link with high confidence.

## Technical Analysis

The customer-facing incident centered on signed 3CX DesktopApp builds that contained malicious components. On Windows, SentinelOne described the application as a shellcode loader whose shellcode reflectively loaded a DLL. On macOS, it found the malicious code in a modified `libffmpeg.dylib`; Apple revoked that build's signature and notarization on 2023-03-30. The packages were signed and came through 3CX's own distribution.

SentinelOne described the Windows attack chain as a multi-stage loader. After the DLL loaded, the malware retrieved ICO files from a GitHub repository. The malware extracted base64 data appended to the icon files, decoded and decrypted that data, and used it to obtain a command-and-control address.

The observed Windows payload chain led to an infostealer later identified by Mandiant as ICONICSTEALER. SentinelOne documented collection of host, domain, operating system, 3CX configuration, and browser-history data from local profiles for Chrome, Edge, Brave, and Firefox. Mandiant characterized ICONICSTEALER as a C/C++ data miner that collects application configuration and browser information.

The broader 3CX environment compromise was a cascading supply chain event. 3CX and Mandiant reported that the initial intrusion vector was a trojanized X_TRADER installer downloaded from Trading Technologies' website in 2022. The malicious package deployed VEILEDSIGNAL, the actor entered the 3CX network through its VPN with the employee's stolen credentials, and Mandiant later reconstructed credential theft and lateral movement into 3CX's Windows and macOS build environments. 3CX reported that the Windows build environment involved TAXHAUL and COLDCAT malware, while the macOS build server was compromised with POOLRAT. X_TRADER had reportedly been discontinued in 2020 but was still on the vendor's site in 2022, signed with a Trading Technologies certificate.

## Attack Chain

### Stage 1: X_TRADER Compromise Reaches 3CX

Mandiant identified the initial 3CX intrusion vector as an employee's installation of Trading Technologies X_TRADER software from the legitimate Trading Technologies website in 2022. The installer contained VEILEDSIGNAL malware that ran on the employee's personal computer.

### Stage 2: Corporate Access and Credential Theft

3CX said Mandiant assessed that the actor stole the employee's corporate credentials from that computer. The earliest evidence of compromise inside the corporate environment was a VPN connection made with those credentials two days after the computer was infected. Mandiant reported that the actor went on to harvest more credentials as it moved through the network.

### Stage 3: Build Environment Compromise

After entering the corporate environment, the actor used tooling including Fast Reverse Proxy and moved laterally. Mandiant and 3CX reported that the attacker eventually compromised both Windows and macOS build environments, including TAXHAUL and COLDCAT on the Windows build side and POOLRAT on the macOS build server.

### Stage 4: Trojanized DesktopApp Distribution

The compromised build path produced 3CX DesktopApp packages for Windows and macOS that contained malicious code. 3CX identified the affected versions and instructed customers to uninstall the affected Electron desktop app.

### Stage 5: Customer Endpoint Execution and Payload Retrieval

When affected software ran on customer endpoints, the Windows malware used staged web infrastructure to retrieve encoded icon files from GitHub, decode command-and-control information, and continue execution. CrowdStrike observed beaconing to actor-controlled infrastructure and, in a small number of cases, second-stage payloads and hands-on-keyboard activity.

## Impact Assessment

The incident affected the integrity of 3CX DesktopApp distribution rather than a single victim network. 3CX is a business communications software provider, and SentinelOne cited 3CX's public customer scale as approximately 600,000 customer companies and 12 million daily users. That scale made the compromised desktop client a high-consequence distribution point even though public reporting did not establish that all customers installed affected builds or experienced follow-on intrusion.

Public reporting indicates selective follow-on activity. CrowdStrike reported deployment of second-stage payloads and a small number of hands-on-keyboard cases. SentinelOne documented Windows information-stealer behavior and macOS second-stage activity. MITRE ATT&CK says later targeting focused on victims in the defense and cryptocurrency sectors. Mandiant linked the 3CX environment compromise to POOLRAT on the macOS build server and ICONICSTEALER in the customer-facing payload chain.

The X_TRADER compromise reached beyond 3CX. Symantec said it affected four other organizations: two in the energy sector, in the United States and Europe, and two in financial trading. It did not name them.

Mandiant stated that the 3CX incident was the first software supply chain attack it had observed that was initiated by a prior software supply chain attack.

## Attribution

Several vendors tie the activity to North Korea, under different names. Mandiant tracks it as UNC4736, which its report calls a suspected North Korean nexus cluster; 3CX's own update of the same day says Mandiant assesses that nexus with high confidence. CrowdStrike first described suspected involvement by LABYRINTH CHOLLIMA, its name for a DPRK-nexus actor. On March 31 it added that the malware's beacon structure and encryption key matched a March 7, 2023, campaign it had attributed to that actor with high confidence. MITRE ATT&CK associates it with the AppleJeus group.

Mandiant assesses with moderate confidence that UNC4736 is related to financially motivated AppleJeus activity, and it noted weak infrastructure overlap with suspected APT43 clusters.

## Timeline

### 2022 - X_TRADER Installer Compromises 3CX Employee System

Mandiant identified the first step in the chain as a 3CX employee installing a trojanized Trading Technologies X_TRADER package in 2022. The package deployed VEILEDSIGNAL on the employee's personal computer.

### 2023-03-22 - SentinelOne Behavioral Detections Increase

SentinelOne reported that it began seeing a spike in behavioral detections of 3CXDesktopApp on 2023-03-22.

### 2023-03-29 - Vendor Warnings Become Public

CrowdStrike reported unexpected malicious activity from legitimate signed 3CXDesktopApp binaries. SentinelOne published its SmoothOperator analysis describing trojanized installers, GitHub-hosted icon staging, and information-stealer behavior.

### 2023-03-30 - 3CX Confirms Affected DesktopApp Builds

3CX disclosed affected Windows and macOS DesktopApp versions, appointed Mandiant to investigate, and instructed customers to uninstall the Electron desktop app.

### 2023-03-31 - CrowdStrike Adds Attribution Evidence

CrowdStrike updated its post to report technical matches with an earlier LABYRINTH CHOLLIMA campaign.

### 2023-04-20 - 3CX and Mandiant Identify Initial Intrusion Vector

3CX and Mandiant reported that the source of the internal network compromise was the earlier X_TRADER supply chain compromise, establishing the 3CX incident as a cascading software supply chain attack.

## Remediation & Mitigation

3CX directed customers to uninstall the affected Electron desktop app from Windows and macOS systems. It recommended its browser-based Progressive Web App client in place of the Electron app, and said it would update Hosted and StartUP servers itself.

Organizations that ran affected builds should treat those endpoints as potentially compromised. Defensive steps include uninstalling affected DesktopApp versions, validating that no copy of the versions above remains in software repositories or images, and reviewing historical telemetry for the indicators published by Mandiant, SentinelOne, and CrowdStrike.

Because the infostealer collected browser history and application configuration data, organizations should rotate credentials and revoke sessions that may have been exposed from affected endpoints, particularly for users with administrative, financial, communications, or source-code access.

For software vendors, the case argues for isolating and monitoring build systems and for restricting corporate credentials on personal computers. 3CX announced a seven-step security plan on 2023-04-20.

## Sources & References

- [National Vulnerability Database: CVE-2023-29059](https://nvd.nist.gov/vuln/detail/CVE-2023-29059) — National Vulnerability Database, 2026-06-17
- [3CX: 3CX DesktopApp Security Alert - Mandiant Appointed to Investigate](https://www.3cx.com/blog/news/desktopapp-security-alert-updates/) — 3CX, 2023-03-30
- [Mandiant: 3CX Software Supply Chain Compromise Initiated by a Prior Software Supply Chain Compromise; Suspected North Korean Actor Responsible](https://cloud.google.com/blog/topics/threat-intelligence/3cx-software-supply-chain-compromise/) — Mandiant, 2023-04-20
- [3CX: Security Update Thursday 20 April 2023 – Initial Intrusion Vector Found](https://www.3cx.com/blog/news/mandiant-security-update2/) — 3CX, 2023-04-20
- [SentinelOne: 3CX SmoothOperator | 3CXDesktopApp in Supply Chain Attack](https://www.sentinelone.com/blog/smoothoperator-ongoing-campaign-trojanizes-3cx-software-in-software-supply-chain-attack/) — SentinelOne, 2023-03-29
- [CrowdStrike: CrowdStrike Falcon Platform Detects and Prevents Active Intrusion Campaign Targeting 3CXDesktopApp Customers](https://www.crowdstrike.com/en-us/blog/crowdstrike-detects-and-prevents-active-intrusion-campaign-targeting-3cxdesktopapp-customers/) — CrowdStrike, 2023-03-29
- [MITRE ATT&CK: 3CX Supply Chain Attack, Campaign C0057](https://attack.mitre.org/campaigns/C0057) — MITRE ATT&CK, 2026-07-31
- [SecurityWeek: North Korean 3CX Hackers Also Hit Critical Infrastructure Orgs: Symantec](https://www.securityweek.com/symantec-north-korean-3cx-hackers-also-hit-critical-infrastructure-orgs/) — SecurityWeek, 2023-04-21

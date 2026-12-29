---
name: "APT37 / Reaper"
aliases:
  - "APT37"
  - "Reaper"
  - "ScarCruft"
  - "InkySquid"
  - "Group123"
  - "TEMP.Reaper"
  - "Ricochet Chollima"
  - "RedEyes"
  - "TA-RedAnt"
affiliation: "North Korea (assessed)"
motivation: "Espionage"
status: active
country: "North Korea"
firstSeen: "2012"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense"
  - "Chemicals"
  - "Electronics"
  - "Manufacturing"
  - "Aerospace"
  - "Automotive"
  - "Healthcare"
  - "Media"
  - "Civil Society"
targetGeographies:
  - "South Korea"
  - "Japan"
  - "Vietnam"
  - "Russia"
  - "Nepal"
  - "China"
  - "India"
  - "Romania"
  - "Kuwait"
  - "Middle East"
tools:
  - "ROKRAT"
  - "BLUELIGHT"
  - "DOGCALL"
  - "SHUTTERSPEED"
  - "DOLPHIN"
  - "BirdCall"
  - "NarwhalRAT"
  - "RESTLEAF"
  - "THUMBSBD"
  - "VIRUSTASK"
  - "FOOTWINE"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records emails with malicious HWP attachments. Genians describes a ZIP attachment holding a malicious shortcut file in 2026."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records attacks through hacked websites, especially South Korean ones, and torrent sites."
  - techniqueId: "T1195.002"
    techniqueName: "Compromise Software Supply Chain"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET describes a malicious update for a gaming platform's Windows client and altered Android games on its website."
  - techniqueId: "T1091"
    techniqueName: "Replication Through Removable Media"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Zscaler describes VIRUSTASK replacing files on removable drives with malicious shortcuts to reach air-gapped computers."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Google attributes exploitation of the Internet Explorer flaw CVE-2022-41128 to APT37."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Zscaler describes victims opening Windows shortcut files that start the infection."
  - techniqueId: "T1053.005"
    techniqueName: "Scheduled Task"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Genians describes a scheduled task that runs NarwhalRAT every minute."
  - techniqueId: "T1123"
    techniqueName: "Audio Capture"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records the SOUNDWAVE tool capturing microphone input."
  - techniqueId: "T1005"
    techniqueName: "Data from Local System"
    tactic: "Collection"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records data collected from victims' local systems."
  - techniqueId: "T1120"
    techniqueName: "Peripheral Device Discovery"
    tactic: "Discovery"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "Kaspersky describes malware that lists Bluetooth devices connected to an infected computer."
  - techniqueId: "T1102.002"
    techniqueName: "Bidirectional Communication"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "ESET and Zscaler describe backdoors that use Zoho WorkDrive and other cloud storage for commands and stolen data."
  - techniqueId: "T1561.002"
    techniqueName: "Disk Structure Wipe"
    tactic: "Impact"
    attack-version: "v19"
    confidence: "confirmed"
    evidence: "MITRE ATT&CK records access to malware that overwrites the Master Boot Record."
attributionConfidence: A2
attributionRationale: "Google's Threat Analysis Group calls APT37 a group of North Korean government-backed actors. FireEye, now part of Google Cloud, assessed with high confidence in 2018 that it works on behalf of the North Korean government. ESET says it is suspected of being a North Korean espionage group."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "north-korea"
  - "espionage"
  - "apt37"
  - "reaper"
  - "scarcruft"
  - "inky-squid"
  - "government"
  - "south-korea"
  - "zero-day"
sources:
  - url: "https://attack.mitre.org/groups/G0067/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt37-overlooked-north-korean-actor/"
    publisher: "Google Cloud"
    publisherType: vendor
    reliability: R1
    publicationDate: "2018-02-20"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://securelist.com/scarcruft-continues-to-evolve-introduces-bluetooth-harvester/90729/"
    publisher: "Kaspersky"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-05-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.google/threat-analysis-group/internet-explorer-0-day-exploited-by-north-korean-actor-apt37/"
    publisher: "Google Threat Analysis Group"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-12-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://sentinelone.com/labs/comrades-in-arms-north-korea-compromises-sanctioned-russian-missile-engineering-company/"
    publisher: "SentinelOne"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-08-07"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://asec.ahnlab.com/en/83877/"
    publisher: "AhnLab"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zscaler.com/blogs/security-research/apt37-adds-new-capabilities-air-gapped-networks"
    publisher: "Zscaler"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-02-26"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/rigged-game-scarcruft-compromises-gaming-platform-supply-chain-attack/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-05-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.genians.co.kr/en/blog/threat_intelligence/narwhalrat"
    publisher: "Genians"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-06-15"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT37, also known as Reaper or ScarCruft, is a North Korean cyber-espionage group active since at least 2012. It mainly targets South Korea. MITRE ATT&CK also lists victims in Japan, Vietnam, Russia, Nepal, China, India, Romania, Kuwait, and other parts of the Middle East.

The group goes after governments, militaries, and companies in industries that interest North Korea. It also spies on individuals, including North Korean defectors, journalists, and human rights activists.

APT37 was active in 2026. Zscaler described tools that carry data to and from computers with no internet connection. ESET described a hacked gaming platform used by ethnic Koreans in China. Genians described fake Microsoft security emails sent to Korean users.

## Notable Campaigns

### 2018 — Adobe Flash Zero-Day

In February 2018, FireEye, now part of Google Cloud, linked the group to attacks on a then-unknown Adobe Flash flaw, CVE-2018-4878. It reported targets in South Korea, Japan, Vietnam, and the Middle East, in chemicals, electronics, manufacturing, aerospace, automotive, and healthcare.

### 2019 — Bluetooth Device Collection

Kaspersky found ScarCruft malware that lists the Bluetooth devices connected to an infected computer. It saw victims at investment and trading companies in Vietnam and Russia, and at diplomatic agencies in Hong Kong and North Korea.

### 2022 — Russian Missile Company

SentinelOne attributed a compromise of an email server at NPO Mashinostroyeniya, a sanctioned Russian missile engineering company, to ScarCruft. A backdoor linked to [Lazarus Group](/threat-actors/lazarus-group/) was also found in the company's network. SentinelOne could not tell how the two groups' activity was related.

### 2022 — Internet Explorer Zero-Day

In late October 2022, Google found the group using a then-unknown Internet Explorer flaw, CVE-2022-41128, in documents aimed at users in South Korea. Microsoft patched it on November 8, 2022.

### 2024 — Zero-Day in Pop-Up Ads

AhnLab and South Korea's National Cyber Security Center said the group hacked a Korean online advertising agency and used it to attack a program that shows pop-up "toast" ads. The program relied on Internet Explorer code with an unknown flaw, CVE-2024-38178. Victims did not have to click anything. Microsoft released a patch on August 13, 2024.

### 2024-2026 — Yanbian Gaming Platform

ESET says the group compromised a gaming website used by ethnic Koreans in China's Yanbian region, probably from late 2024. A malicious update for the Windows client installed RokRAT, which then installed a second backdoor, BirdCall. Two Android games on the site carried an Android version of BirdCall. ESET thinks the aim was to collect information on people of interest to North Korea, most likely refugees or defectors. When ESET published its findings on May 5, 2026, the Android files were still on the site, and the operator had not answered its warning.

### 2025-2026 — Ruby Jumper

In December 2025, Zscaler found a campaign that begins with a Windows shortcut file and ends with malware for air-gapped networks. VIRUSTASK infects USB drives. THUMBSBD uses the drives to pass commands and stolen data between connected and isolated computers. Zscaler attributes the campaign to APT37 with high confidence.

### 2026 — NarwhalRAT

On June 15, 2026, Genians described emails that posed as Microsoft account alerts and carried a ZIP file with a malicious shortcut. The shortcut installed NarwhalRAT, a Python tool that records keystrokes, screens, and microphone audio, and copies data from USB devices. Genians links it to APT37 because it resembles an earlier case, and gives no confidence level.

## Technical Capabilities

**Getting in.** The group sends tailored emails, hacks websites that its targets visit, and has spread malware on torrent sites. It often used flaws in Hangul Word Processor, a Korean document program. Recent campaigns favor Windows shortcut (LNK) files.

**Cloud services for control.** Its backdoors take commands and send stolen files through ordinary cloud storage. Kaspersky saw Box, Dropbox, pCloud, and Yandex. The 2026 campaigns used Zoho WorkDrive and pCloud. This traffic can look like normal business use.

**Collection.** Its tools take documents, screenshots, keystrokes, and audio.

**Destruction.** FireEye said the group has access to malware that wipes disks.

**Defense.** These steps answer the methods described above:

- Block or quarantine shortcut files that arrive by email or inside archives.
- Keep Windows and Office patched. Internet Explorer code still runs inside other programs.
- Review connections to cloud storage services that the organization does not use.
- Limit and scan removable drives, above all near isolated networks.
- Install Android apps only from official stores.

## Attribution

FireEye assessed with high confidence in 2018 that the group works on behalf of the North Korean government. It based this on traces left in the malware and on targets that match North Korean interests. Google's Threat Analysis Group also describes APT37 as backed by the North Korean government.

FireEye said its APT37 was aligned with the activity known as ScarCruft and Group123. MITRE ATT&CK lists InkySquid, a Volexity name, and Ricochet Chollima, a CrowdStrike name, for the same group. AhnLab uses TA-RedAnt and RedEyes. Vendors do not always draw the same boundaries. Zscaler, for example, gives Velvet Chollima as an APT37 name, while MITRE ATT&CK lists it under [Kimsuky](/threat-actors/kimsuky-apt43/).

MITRE ATT&CK tracks APT37 separately from Lazarus Group and [APT38](/threat-actors/apt38/). It notes that some researchers put all North Korean state hacking under the Lazarus name.

## MITRE ATT&CK Profile

**Initial Access**: Phishing attachments (T1566.001), hacked websites (T1189), and tampered software (T1195.002).

**Execution**: Exploits for documents and browsers (T1203), and malicious files that victims open (T1204.002).

**Persistence**: Scheduled tasks (T1053.005).

**Lateral Movement**: Infected removable drives (T1091).

**Discovery**: Lists of Bluetooth devices (T1120).

**Collection**: Local files (T1005) and microphone audio (T1123).

**Command and Control**: Cloud services that carry commands and data both ways (T1102.002).

**Impact**: Disk structure wipe (T1561.002).

## Sources & References

- [MITRE ATT&CK: APT37 (G0067)](https://attack.mitre.org/groups/G0067/) — MITRE ATT&CK, 2026-07-31
- [Google Cloud: APT37 (Reaper): The Overlooked North Korean Actor](https://cloud.google.com/blog/topics/threat-intelligence/apt37-overlooked-north-korean-actor/) — Google Cloud, 2018-02-20
- [Kaspersky: ScarCruft continues to evolve, introduces Bluetooth harvester](https://securelist.com/scarcruft-continues-to-evolve-introduces-bluetooth-harvester/90729/) — Kaspersky, 2019-05-13
- [Google Threat Analysis Group: Internet Explorer 0-day exploited by North Korean actor APT37](https://blog.google/threat-analysis-group/internet-explorer-0-day-exploited-by-north-korean-actor-apt37/) — Google Threat Analysis Group, 2022-12-07
- [SentinelOne: Comrades in Arms? | North Korea Compromises Sanctioned Russian Missile Engineering Company](https://sentinelone.com/labs/comrades-in-arms-north-korea-compromises-sanctioned-russian-missile-engineering-company/) — SentinelOne, 2023-08-07
- [AhnLab: AhnLab and NCSC Release Joint Report on Microsoft Zero-Day Browser Vulnerability (CVE-2024-38178)](https://asec.ahnlab.com/en/83877/) — AhnLab, 2024-10-16
- [Zscaler: APT37 Adds New Capabilities for Air-Gapped Networks](https://www.zscaler.com/blogs/security-research/apt37-adds-new-capabilities-air-gapped-networks) — Zscaler, 2026-02-26
- [ESET: A rigged game: ScarCruft compromises gaming platform in a supply-chain attack](https://www.eset.com/blog/en/research/rigged-game-scarcruft-compromises-gaming-platform-supply-chain-attack/) — ESET, 2026-05-05
- [Genians: Analysis of APT37 NarwhalRAT Leveraging MS-Themed Phishing and Dead-drop C2](https://www.genians.co.kr/en/blog/threat_intelligence/narwhalrat) — Genians, 2026-06-15

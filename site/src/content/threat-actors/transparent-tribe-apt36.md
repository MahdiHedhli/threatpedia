---
name: "Transparent Tribe / APT36"
aliases:
  - "Transparent Tribe"
  - "APT36"
  - "COPPER FIELDSTONE"
  - "Mythic Leopard"
  - "ProjectM"
  - "Viridian Vortex"
affiliation: "Pakistan (suspected)"
motivation: "Espionage"
status: active
country: "Pakistan"
firstSeen: "2013"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Defense"
  - "Diplomatic"
  - "Education"
  - "Research"
targetGeographies:
  - "India"
  - "Afghanistan"
tools:
  - "Crimson"
  - "ObliqueRAT"
  - "Peppy"
  - "ElizaRAT"
  - "ApoloStealer"
  - "CapraSpy"
  - "LazaSpy"
  - "RUSTYSHADE"
  - "RUSTYMOVE"
  - "PSNATCH"
  - "BASHNATCH"
  - "DarkComet"
  - "njRAT"
mitreMappings:
  - techniqueId: "T1583.001"
    techniqueName: "Domains"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK and Cisco Talos describe registered domains that imitate government, defense, and student sites."
  - techniqueId: "T1608.001"
    techniqueName: "Upload Malware"
    tactic: "Resource Development"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Zscaler described scripts and payloads hosted on domains that imitate Indian news outlets."
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos described malicious documents emailed to students in India."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Seqrite described PDF files with links to fake login pages in 2025."
  - techniqueId: "T1189"
    techniqueName: "Drive-by Compromise"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records websites with malicious links and frames used to infect visitors."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos described fake installers for an Indian government sign-in application."
  - techniqueId: "T1059.005"
    techniqueName: "Visual Basic"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Cisco Talos described document macros that unpacked and ran Crimson."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Zscaler described PSNATCH, a PowerShell script that steals files."
  - techniqueId: "T1102"
    techniqueName: "Web Service"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Zscaler described private GitHub repositories used to pass commands and receive stolen files."
attributionConfidence: A2
attributionRationale: "Several vendors independently link the group to Pakistan, including Cisco Talos, Seqrite, Zscaler, and Microsoft. MITRE ATT&CK calls it a suspected Pakistan-based group. The sources used here do not include a government statement naming a Pakistani agency."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "pakistan"
  - "espionage"
  - "apt36"
  - "transparent-tribe"
  - "south-asia"
  - "india"
  - "afghanistan"
  - "government"
  - "education"
sources:
  - url: "https://attack.mitre.org/groups/G0134/"
    publisher: "MITRE ATT&CK"
    publisherType: research
    reliability: R1
    publicationDate: "2026-07-31"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-11-12"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.zscaler.com/blogs/security-research/operation-rapidrust-apt36-deploys-rustyshade-rustymove-psnatch-and"
    publisher: "Zscaler ThreatLabz"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-09-16"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.acronis.com/en/tru/posts/patchcord-new-malware-cluster-targets-afghan-telecom-and-south-asian-critical-infrastructure/"
    publisher: "Acronis"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-08-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.seqrite.com/blog/advisory-pahalgam-attack-themed-decoys-used-by-apt36-to-target-the-indian-government/"
    publisher: "Seqrite"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-04-30"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.thaicert.or.th/en/2024/11/06/apt36-enhances-tools-for-attacking-indian-government-agencies/"
    publisher: "ThaiCERT"
    publisherType: government
    reliability: R1
    publicationDate: "2024-11-06"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.securityweek.com/meta-disrupted-two-cyberespionage-operations-south-asia/"
    publisher: "SecurityWeek"
    publisherType: media
    reliability: R2
    publicationDate: "2022-08-08"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/transparent-tribe-targets-education/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-07-13"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/transparent-tribe-new-campaign/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2022-03-29"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://blog.talosintelligence.com/sidecopy/"
    publisher: "Cisco Talos"
    publisherType: vendor
    reliability: R1
    publicationDate: "2021-07-07"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

Transparent Tribe, also called APT36, is an espionage group that several security companies link to Pakistan. It has been active since at least 2013. Its main targets are government, military, diplomatic, and research organizations in India and Afghanistan. Since late 2021 it has also gone after Indian students.

The group usually relies on convincing lures, not on advanced exploits: fake government websites, documents about current events, and fake installers. Its best-known malware is a remote access tool called Crimson.

It is active. Zscaler described an operation against Indian and Afghan government and defense organizations in August and September 2026, with four new tools.

## Notable Campaigns

### 2021-2022 — Indian Government Officials

Cisco Talos described a campaign, active since at least June 2021, against Indian government and military personnel. The group cloned a website for defense officers and offered fake installers for Kavach, a sign-in application that Indian officials must use. Victims received Crimson, a new Python-based installer program, or a small custom implant.

### December 2021-July 2022 — Students in India

Talos also saw the group turn to university and college students. Emailed documents carried macros that unpacked and ran Crimson.

### 2022 — Android Spyware on Meta's Platforms

Meta acted against the group in 2022. SecurityWeek reported targets in Afghanistan, India, Pakistan, Saudi Arabia, and the United Arab Emirates, among them government officials, soldiers, students, and rights advocates. The malware included LazaSpy and altered copies of WhatsApp, WeChat, and YouTube.

### 2023-2024 — ElizaRAT

ThaiCERT summarized Check Point research on newer versions of a Windows tool called ElizaRAT. It used Google Drive and Slack to receive commands. Add-ons stole files and collected data from USB drives.

### April 2025 — Pahalgam Attack Lures

Within days of the April 22 attack in Pahalgam, Kashmir, the group used documents about it to approach Indian government and defense personnel. Seqrite found PDF files that led to a fake login page for the Jammu and Kashmir Police, lookalike domains for the Indian Air Force, and a PowerPoint add-in that installed Crimson. Seqrite attributed the activity to APT36 with high confidence.

### August-September 2026 — Operation RapidRust

Zscaler observed new tools used against government and defense organizations in India and Afghanistan, mostly between August 20 and September 1, 2026. The operators sent commands only on weekdays, between 4:00 a.m. and 11:00 a.m. UTC. How victims were first reached is not described.

### Possible Link — PATCHCORD

In August 2026 Acronis reported attacks on Afghan telecommunications companies and on government, defense, and energy organizations in South Asia. It assesses with moderate confidence that this activity overlaps with APT36, but says a closely related group could be responsible.

## Technical Capabilities

**Crimson** is a Windows remote access tool. MITRE ATT&CK records keylogging, screen capture, and changes to the Windows registry. The version Seqrite analyzed accepted 22 commands.

**The 2026 tools.** RUSTYSHADE is a Windows backdoor that receives its commands through private GitHub repositories. It can take screenshots and webcam pictures. PSNATCH and BASHNATCH steal files from Windows and Linux computers and also send them to GitHub. RUSTYMOVE copies files to USB drives. Zscaler thinks it is still being developed.

**Other tools.** MITRE ATT&CK lists ObliqueRAT and Peppy, along with two widely available tools, DarkComet and njRAT.

**Defense.** The reported methods suggest some general steps: block macros in files from the internet, install government applications only from official sites, check addresses closely when a message refers to breaking news, limit USB drives, and review unexpected traffic to GitHub, Google Drive, or Slack from office computers.

## Attribution

Talos calls the group a suspected Pakistan-linked actor. It assessed with high confidence that a hosting provider in Lahore was used to run part of the group's infrastructure. Seqrite and Zscaler also link the group to Pakistan. SecurityWeek wrote in 2022 that it is believed to have ties to the Pakistani government. No source used here names a specific agency.

MITRE ATT&CK lists COPPER FIELDSTONE (Secureworks), Mythic Leopard (CrowdStrike), and ProjectM (Unit 42) as names for the group. Microsoft's name, Viridian Vortex, is broader: it also takes in SideCopy. Cisco Talos wrote about SideCopy in 2021 as an actor of its own, with targeting and themes very similar to Transparent Tribe's.

**Correction, December 24, 2026.** Earlier versions of this page gave the wrong titles for two Cisco Talos reports and included nothing after 2024. Both are fixed.

## MITRE ATT&CK Profile

**Resource Development**: Lookalike domains (T1583.001) used to host malware (T1608.001).

**Initial Access**: Phishing attachments (T1566.001), phishing links (T1566.002), and infected websites (T1189).

**Execution**: Malicious files (T1204.002), document macros (T1059.005), and PowerShell (T1059.001).

**Command and Control**: Public web services such as GitHub (T1102).

## Sources & References

- [MITRE ATT&CK: Transparent Tribe](https://attack.mitre.org/groups/G0134/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Zscaler ThreatLabz: Operation RapidRust: APT36 Deploys RUSTYSHADE, RUSTYMOVE, PSNATCH, and BASHNATCH](https://www.zscaler.com/blogs/security-research/operation-rapidrust-apt36-deploys-rustyshade-rustymove-psnatch-and) — Zscaler ThreatLabz, 2026-09-16
- [Acronis: PATCHCORD: New malware cluster targets Afghan telecom and South Asian critical infrastructure](https://www.acronis.com/en/tru/posts/patchcord-new-malware-cluster-targets-afghan-telecom-and-south-asian-critical-infrastructure/) — Acronis, 2026-08-13
- [Seqrite: Advisory: Pahalgam Attack themed decoys used by APT36 to target the Indian Government](https://www.seqrite.com/blog/advisory-pahalgam-attack-themed-decoys-used-by-apt36-to-target-the-indian-government/) — Seqrite, 2025-04-30
- [ThaiCERT: APT36 Enhances Tools for Attacking Indian Government Agencies](https://www.thaicert.or.th/en/2024/11/06/apt36-enhances-tools-for-attacking-indian-government-agencies/) — ThaiCERT, 2024-11-06
- [SecurityWeek: Meta Disrupted Two Cyberespionage Operations in South Asia](https://www.securityweek.com/meta-disrupted-two-cyberespionage-operations-south-asia/) — SecurityWeek, 2022-08-08
- [Cisco Talos: Transparent Tribe begins targeting education sector in latest campaign](https://blog.talosintelligence.com/transparent-tribe-targets-education/) — Cisco Talos, 2022-07-13
- [Cisco Talos: Transparent Tribe campaign uses new bespoke malware to target Indian government officials](https://blog.talosintelligence.com/transparent-tribe-new-campaign/) — Cisco Talos, 2022-03-29
- [Cisco Talos: InSideCopy: How this APT continues to evolve its arsenal](https://blog.talosintelligence.com/sidecopy/) — Cisco Talos, 2021-07-07

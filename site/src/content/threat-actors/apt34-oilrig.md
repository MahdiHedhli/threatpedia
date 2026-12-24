---
name: "APT34 / OilRig"
aliases:
  - "APT34"
  - "OilRig"
  - "Helix Kitten"
  - "Hazel Sandstorm"
  - "EUROPIUM"
  - "COBALT GYPSY"
  - "ITG13"
  - "Earth Simnavaz"
  - "Crambus"
  - "TA452"
  - "Evasive Serpens"
  - "IRN2"
affiliation: "Iran (assessed state-sponsored)"
motivation: "Espionage"
status: active
country: "Iran"
firstSeen: "2014"
lastSeen: "2026"
targetSectors:
  - "Government"
  - "Financial"
  - "Energy"
  - "Chemical"
  - "Telecommunications"
targetGeographies:
  - "Middle East"
  - "Iraq"
  - "Israel"
  - "Uzbekistan"
  - "Europe"
tools:
  - "POWRUNER"
  - "BONDUPDATER"
  - "POWBAT"
  - "RDAT"
  - "STEALHOOK"
  - "Whisper"
  - "PrimeCache"
  - "Shahmaran"
  - "SharpShareIT"
  - "ngrok"
mitreMappings:
  - techniqueId: "T1566.001"
    techniqueName: "Spearphishing Attachment"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described a malicious .rtf file emailed to a Middle Eastern government organization in 2017."
  - techniqueId: "T1203"
    techniqueName: "Exploitation for Client Execution"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described documents that exploited the Microsoft Office flaws CVE-2017-0199 and CVE-2017-11882."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described POWRUNER as a PowerShell script that exchanges commands with its server."
  - techniqueId: "T1505.003"
    techniqueName: "Web Shell"
    tactic: "Persistence"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro described a web shell on a vulnerable server as the first point of entry in 2024."
  - techniqueId: "T1068"
    techniqueName: "Exploitation for Privilege Escalation"
    tactic: "Privilege Escalation"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro described exploitation of the Windows kernel flaw CVE-2024-30088."
  - techniqueId: "T1556.002"
    techniqueName: "Password Filter DLL"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro described a malicious password filter that captured passwords when users changed them."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records HTTP used for command and control."
  - techniqueId: "T1071.004"
    techniqueName: "DNS"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records DNS used for command and control."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Trend Micro described the ngrok tunneling tool being downloaded with PowerShell."
attributionConfidence: A2
attributionRationale: "Mandiant and MITRE ATT&CK both assess that the group works on behalf of the Iranian government. Mandiant cites infrastructure with references to Iran, use of Iranian infrastructure, and targets that match state interests. ESET describes the group's subgroups as Iran-aligned."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "iran"
  - "espionage"
  - "apt34"
  - "oilrig"
  - "middle-east"
  - "energy"
  - "government"
sources:
  - url: "https://attack.mitre.org/groups/G0049/"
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
  - url: "https://www.eset.com/us/about/newsroom/research/eset-apt-report-iran-belarus-russia-cyber-activity/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2026-10-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.eset.com/blog/en/research/bladedfeline-whispering-dark/"
    publisher: "ESET"
    publisherType: vendor
    reliability: R1
    publicationDate: "2025-06-05"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-simnavaz-cyberattacks"
    publisher: "Trend Micro"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-10-11"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/targeted-attack-in-middle-east-by-apt34/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-12-07"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT34, better known as OilRig, is an Iranian espionage group active since at least 2014. It mainly targets organizations in the Middle East, in government, finance, energy, chemicals, and telecommunications. Mandiant and MITRE ATT&CK assess that it works on behalf of the Iranian government.

The group remains active. ESET reported in October 2026 that two teams it treats as OilRig subgroups, FilthyFeline and BladedFeline, were operating that year. It had last described BladedFeline in detail in June 2025, after finding it in Iraqi and Kurdish government networks.

## Notable Campaigns

### 2016-2017 — Banks and Government in the Middle East

Mandiant tied the group to emails sent to Middle Eastern banks in 2016, which carried macro-enabled attachments that installed malware called POWBAT. In 2017 it saw a malicious .rtf file sent to a government organization in the region. The file used CVE-2017-11882, a Microsoft Office flaw, to install two tools: POWRUNER and BONDUPDATER.

### 2017-2024 — Iraqi and Kurdish Officials

ESET found a team it calls BladedFeline inside the networks of the Kurdistan Regional Government and the government of Iraq, and at a telecommunications provider in Uzbekistan. It said the team had been active since at least 2017. ESET assesses with medium confidence that BladedFeline is a subgroup of OilRig.

### 2024 — Energy Sector and Exchange Servers

Trend Micro reported in October 2024 on attacks in the Middle East by the group, which it calls Earth Simnavaz. Oil and gas organizations were its main interest. The attackers entered through a vulnerable web server, raised their privileges with a Windows kernel flaw (CVE-2024-30088) that Microsoft had fixed in June, and sent stolen data out through the victims' own Exchange servers.

### March-August 2026 — FilthyFeline and BladedFeline

ESET said FilthyFeline, another OilRig subgroup, used an internet domain against European victims from March 19 to July 9, 2026. The team also appears to have taken over the targeting of the Uzbek provider. In August 2026 ESET found a new backdoor, SharpShareIT, which it attributes to BladedFeline.

## Technical Capabilities

**Early tools.** POWRUNER is a PowerShell backdoor that receives commands and returns results. BONDUPDATER is a downloader that generates the subdomains it uses to reach its server.

**Theft through Exchange.** Trend Micro described a backdoor, STEALHOOK, that uses stolen domain credentials to reach on-premises Exchange servers and mail stolen data out. The attackers also installed a malicious password filter, which captured passwords in plain text whenever users changed them.

**BladedFeline's tools.** Whisper logs in to a compromised Exchange webmail account and hides commands in email attachments. PrimeCache is a malicious module for Microsoft's IIS web server and shares code with RDAT, an older OilRig backdoor. Shahmaran is a simpler backdoor, and Laret and Pinar are tunneling tools.

**SharpShareIT** can run PowerShell scripts and move files in both directions. It presents itself as Microsoft Edge in web traffic.

**Defense.** The reported methods point to a few general priorities: patch internet-facing web servers and Windows, review Exchange mailboxes that send unusual attachments, check IIS modules, and audit the password filters registered on domain controllers.

## Attribution

Mandiant based its assessment on infrastructure that contains references to Iran, on the use of Iranian infrastructure, and on targets that match state interests. ESET's 2026 report says FilthyFeline has been linked to Iran's Ministry of Intelligence and Security.

MITRE ATT&CK once tracked APT34 and OilRig separately and merged them after more reports showed the overlap. Microsoft equates its name Hazel Sandstorm with EUROPIUM, Helix Kitten, COBALT GYPSY, Crambus, OilRig, and APT34. Trend Micro does the same for Earth Simnavaz. MITRE lists ITG13 (IBM), TA452 (Proofpoint), Evasive Serpens (Unit 42), and IRN2 (CrowdStrike).

Some related names are not aliases. ESET treats Lyceum (also called HEXANE and Storm-0133), BladedFeline, and FilthyFeline as subgroups. Trend Micro notes an overlap with a different group, Fox Kitten.

**Correction, December 24, 2026.** Earlier versions of this page listed POWERSTATS as an APT34 tool, citing Mandiant. The Mandiant report does not mention it. POWERSTATS belongs to another Iranian group, [MuddyWater](/threat-actors/muddywater/). The second tool in that report is BONDUPDATER.

## MITRE ATT&CK Profile

**Initial Access**: Malicious email attachments (T1566.001).

**Execution**: Office exploits (T1203) and PowerShell (T1059.001).

**Persistence**: Web shells (T1505.003).

**Privilege Escalation**: A Windows kernel exploit (T1068).

**Credential Access**: A malicious password filter (T1556.002).

**Command and Control**: HTTP (T1071.001), DNS (T1071.004), and tool downloads (T1105).

## Sources & References

- [MITRE ATT&CK: OilRig](https://attack.mitre.org/groups/G0049/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [ESET: ESET Research APT Report: Iran-aligned groups targeting expands; Belarus-aligned APT activity converges with Russia's war priorities](https://www.eset.com/us/about/newsroom/research/eset-apt-report-iran-belarus-russia-cyber-activity/) — ESET, 2026-10-28
- [ESET: APT Activity Report, April 2026-September 2026](https://web-assets.esetstatic.com/blog/en/papers/threat-reports/eset-apt-activity-report-q2-2026-q3-2026.pdf) — ESET, 2026-10-28
- [ESET: BladedFeline: Whispering in the dark](https://www.eset.com/blog/en/research/bladedfeline-whispering-dark/) — ESET, 2025-06-05
- [Trend Micro: Earth Simnavaz (aka APT34) Levies Advanced Cyberattacks Against Middle East](https://www.trendaisecurity.com/en-us/resources-insights/trendai-security-blog/earth-simnavaz-cyberattacks) — Trend Micro, 2024-10-11
- [Mandiant: New Targeted Attack in the Middle East by APT34, a Suspected Iranian Threat Group, Using CVE-2017-11882 Exploit](https://cloud.google.com/blog/topics/threat-intelligence/targeted-attack-in-middle-east-by-apt34/) — Mandiant, 2017-12-07

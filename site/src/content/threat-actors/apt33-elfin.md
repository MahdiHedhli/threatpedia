---
name: "APT33 / Elfin"
aliases:
  - "APT33"
  - "Elfin"
  - "HOLMIUM"
  - "Peach Sandstorm"
  - "Refined Kitten"
  - "Curious Serpens"
affiliation: "Iran (Islamic Revolutionary Guard Corps, per Microsoft)"
motivation: "Espionage"
status: active
country: "Iran"
firstSeen: "2013"
lastSeen: "2024"
targetSectors:
  - "Aviation"
  - "Aerospace"
  - "Energy"
  - "Petrochemical"
  - "Defense"
  - "Government"
  - "Satellite and Communications"
  - "Education"
  - "Pharmaceutical"
targetGeographies:
  - "United States"
  - "Saudi Arabia"
  - "South Korea"
  - "United Arab Emirates"
  - "Australia"
tools:
  - "TURNEDUP"
  - "DROPSHOT"
  - "POWERTON"
  - "FalseFont"
  - "Tickler"
  - "ALFA Shell"
  - "NanoCore"
  - "NETWIRE"
  - "LaZagne"
  - "Mimikatz"
mitreMappings:
  - techniqueId: "T1110.003"
    techniqueName: "Password Spraying"
    tactic: "Credential Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft saw the group try common passwords against thousands of organizations from February 2023, and again in April and May 2024."
  - techniqueId: "T1078.004"
    techniqueName: "Cloud Accounts"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records compromised Office 365 accounts used by the group."
  - techniqueId: "T1566.002"
    techniqueName: "Spearphishing Link"
    tactic: "Initial Access"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described recruitment-themed emails with links to malicious HTML application files."
  - techniqueId: "T1204.002"
    techniqueName: "Malicious File"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Unit 42 described FalseFont as a fake job application program that the victim runs."
  - techniqueId: "T1059.001"
    techniqueName: "PowerShell"
    tactic: "Execution"
    attack-version: "v19"
    confidence: confirmed
    evidence: "MITRE ATT&CK records PowerShell used to download files and run scripts."
  - techniqueId: "T1105"
    techniqueName: "Ingress Tool Transfer"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Mandiant described an HTML application file that downloaded a custom backdoor, and Tickler can fetch files from its server."
  - techniqueId: "T1021.002"
    techniqueName: "SMB/Windows Admin Shares"
    tactic: "Lateral Movement"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described movement over SMB after a European defense organization was compromised."
  - techniqueId: "T1071.001"
    techniqueName: "Web Protocols"
    tactic: "Command and Control"
    attack-version: "v19"
    confidence: confirmed
    evidence: "Microsoft described a Tickler sample sending network information to its server in an HTTP POST request."
attributionConfidence: A2
attributionRationale: "Mandiant assessed in 2017 that APT33 works at the behest of the Iranian government. Microsoft assesses that Peach Sandstorm, its name for the group, operates on behalf of the Islamic Revolutionary Guard Corps, based on its victims and operational focus."
reviewStatus: "draft_ai"
generatedBy: "dangermouse-bot"
generatedDate: 2026-05-13
tags:
  - "nation-state"
  - "iran"
  - "irgc"
  - "espionage"
  - "apt33"
  - "elfin"
  - "peach-sandstorm"
sources:
  - url: "https://attack.mitre.org/groups/G0064/"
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
  - url: "https://www.microsoft.com/en-us/security/blog/2024/08/28/peach-sandstorm-deploys-new-custom-tickler-malware-in-long-running-intelligence-gathering-operations/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-08-28"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://unit42.paloaltonetworks.com/curious-serpens-falsefont-backdoor/"
    publisher: "Palo Alto Networks Unit 42"
    publisherType: vendor
    reliability: R1
    publicationDate: "2024-03-21"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.microsoft.com/en-us/security/blog/2023/09/14/peach-sandstorm-password-spray-campaigns-enable-intelligence-collection-at-high-value-targets/"
    publisher: "Microsoft"
    publisherType: vendor
    reliability: R1
    publicationDate: "2023-09-14"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://www.security.com/threat-intelligence/elfin-apt33-espionage"
    publisher: "Symantec"
    publisherType: vendor
    reliability: R1
    publicationDate: "2019-03-27"
    accessDate: "2026-12-24"
    archived: false
  - url: "https://cloud.google.com/blog/topics/threat-intelligence/apt33-insights-into-iranian-cyber-espionage/"
    publisher: "Mandiant"
    publisherType: vendor
    reliability: R1
    publicationDate: "2017-09-20"
    accessDate: "2026-12-24"
    archived: false
---

## Executive Summary

APT33 is an Iranian espionage group that has been active since at least 2013. It is also called Elfin, Refined Kitten, and Peach Sandstorm. Its best-known targets are aviation, aerospace, energy, and petrochemical companies. Later reports add defense, satellite, government, education, and pharmaceutical organizations.

Mandiant assessed in 2017 that the group works for the Iranian government. Microsoft goes further and says it operates on behalf of the Islamic Revolutionary Guard Corps (IRGC).

The newest dated activity found in public vendor reports is from July 2024, when Microsoft was still finding the group's Tickler backdoor in victim networks. No vendor report describing a specific APT33 intrusion in 2025 or 2026 was found as of December 24, 2026. Microsoft and MITRE ATT&CK both still track the group.

## Notable Campaigns

### 2016-2017 — Aviation and Petrochemical Targets

Mandiant said that from mid-2016 through early 2017 the group compromised a U.S. aerospace organization, targeted a Saudi conglomerate with aviation holdings, and targeted a South Korean company in oil refining and petrochemicals. Emails with recruitment themes linked to malicious HTML application (.hta) files. The group also registered domains that imitated aviation companies.

### 2016-2019 — Saudi Arabia and the United States

Symantec, which calls the group Elfin, counted at least 50 attacked organizations in Saudi Arabia, the United States, and other countries. In February 2019 the group tried to exploit a WinRAR flaw (CVE-2018-20250) against a Saudi chemical company. Symantec said it blocked the attempt.

### 2023 — Password Spraying at Scale

Microsoft saw the group try passwords against thousands of organizations between February and July 2023, with satellite, defense, and pharmaceutical organizations among its main interests. In a small number of cases, it took data. The group also tried to exploit flaws in Zoho ManageEngine (CVE-2022-47966) and Confluence (CVE-2022-26134).

### Late 2023 — FalseFont and Fake Job Applications

Unit 42 described FalseFont, a backdoor disguised as job application software for a U.S. aerospace company. Microsoft had reported its use in December 2023.

### April-July 2024 — Tickler

Microsoft found a new backdoor, Tickler, in attacks on satellite, communications equipment, and oil and gas organizations, and on federal and state government bodies in the United States and the United Arab Emirates. In April and May 2024 the group also sprayed passwords at defense, space, education, and government organizations in the United States and Australia.

## Technical Capabilities

**Password attacks.** The group tries a few common passwords against many accounts. Microsoft noted the "go-http-client" user agent in this traffic.

**Social engineering.** Recruitment lures appear from 2016 onward. Microsoft also described fake LinkedIn profiles of students, developers, and recruiters, used from at least November 2021 to mid-2024.

**Custom malware.** TURNEDUP is a backdoor that moves files, opens a reverse shell, and takes screenshots. FalseFont runs commands, handles files, captures the screen, and steals browser credentials. Tickler lists files, runs commands, and moves files in both directions. Its servers ran in Microsoft Azure subscriptions that the attackers controlled.

**Public tools.** Reports name NanoCore, NETWIRE, LaZagne, and Mimikatz. Mandiant said the group used the phishing module of the ALFA Shell kit to send hundreds of emails in 2016.

**After entry.** Microsoft gave three examples from separate intrusions: movement over SMB at a European defense organization, an attempt to install AnyDesk at a pharmaceutical company, and an Active Directory snapshot taken with AD Explorer at a satellite operator in the Middle East. In the last case, a user had received a malicious ZIP file through Microsoft Teams.

**Links to destructive malware.** DROPSHOT is a dropper tied to the SHAPESHIFT wiper. Mandiant said it had not seen APT33 carry out a destructive attack. Symantec likewise found no evidence that Elfin was behind the Shamoon attacks.

**Defense.** Microsoft advises resetting passwords for accounts targeted by spraying, revoking their session cookies, requiring multifactor authentication, blocking legacy authentication, and protecting AD FS servers as top-tier assets.

## Attribution

Mandiant based its 2017 assessment on targets that match Iranian state interests and on other evidence, including a developer handle, "xman_1365_x", found in TURNEDUP samples. Open-source reports tie that handle to the Nasr Institute, which is said to be controlled by the Iranian government.

Microsoft bases its IRGC assessment on the group's victims and operational focus. Its naming guide equates Peach Sandstorm with HOLMIUM, Refined Kitten, APT33, and Elfin. Unit 42 uses the name Curious Serpens for the same group.

**Correction, December 24, 2026.** Earlier versions of this page called ALFA Shell a web shell used to keep access, called DROPSHOT a destructive tool, and presented events from several separate intrusions as one 2024 campaign. The text now follows the Mandiant and Microsoft reports.

## MITRE ATT&CK Profile

**Initial Access**: Phishing links (T1566.002) and compromised cloud accounts (T1078.004).

**Credential Access**: Password spraying (T1110.003).

**Execution**: Malicious files opened by the victim (T1204.002) and PowerShell (T1059.001).

**Lateral Movement**: SMB (T1021.002).

**Command and Control**: HTTP (T1071.001) and tool downloads (T1105).

## Sources & References

- [MITRE ATT&CK: APT33](https://attack.mitre.org/groups/G0064/) — MITRE ATT&CK, 2026-07-31
- [Microsoft: How Microsoft names threat actors](https://learn.microsoft.com/en-us/defender-xdr/microsoft-threat-actor-naming) — Microsoft, 2026-11-12
- [Microsoft: Peach Sandstorm deploys new custom Tickler malware in long-running intelligence gathering operations](https://www.microsoft.com/en-us/security/blog/2024/08/28/peach-sandstorm-deploys-new-custom-tickler-malware-in-long-running-intelligence-gathering-operations/) — Microsoft, 2024-08-28
- [Palo Alto Networks Unit 42: Curious Serpens' FalseFont Backdoor: Technical Analysis, Detection and Prevention](https://unit42.paloaltonetworks.com/curious-serpens-falsefont-backdoor/) — Palo Alto Networks Unit 42, 2024-03-21
- [Microsoft: Peach Sandstorm password spray campaigns enable intelligence collection at high-value targets](https://www.microsoft.com/en-us/security/blog/2023/09/14/peach-sandstorm-password-spray-campaigns-enable-intelligence-collection-at-high-value-targets/) — Microsoft, 2023-09-14
- [Symantec: Elfin: Relentless Espionage Group Targets Multiple Organizations in Saudi Arabia and U.S.](https://www.security.com/threat-intelligence/elfin-apt33-espionage) — Symantec, 2019-03-27
- [Mandiant: Insights into Iranian Cyber Espionage: APT33 Targets Aerospace and Energy Sectors and has Ties to Destructive Malware](https://cloud.google.com/blog/topics/threat-intelligence/apt33-insights-into-iranian-cyber-espionage/) — Mandiant, 2017-09-20
